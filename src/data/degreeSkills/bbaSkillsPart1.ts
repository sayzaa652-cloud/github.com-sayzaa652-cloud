import { buildCompactCourse, DegreeSemesterEntry } from './shared';

export const BBA_SEMESTERS_1_TO_3: DegreeSemesterEntry[] = [
  {
    semesterNumber: 1,
    semesterLabel: 'Semester 1',
    subtitle: 'Business Foundations: Excel, AI Tools, Accounting, Communication, Data & Python',
    modules: [
      buildCompactCourse({
        id: 'deg_bbacom_y1_excel',
        title: 'Excel Fundamentals',
        category: 'Spreadsheets & Data',
        description: 'Master cell referencing, formulas (SUM, IF, COUNTIFS), XLOOKUP/VLOOKUP, Pivot Tables, and business tracking sheets.',
        iconName: 'FileSpreadsheet',
        tools: ['Microsoft Excel', 'Google Sheets'],
        whereUsed: ['Corporate Finance', 'Sales Operations', 'Inventory Tracking', 'HR Attendance'],
        englishChannel: 'Leila Gharani / Kevin Stratvert',
        hindiChannel: 'SkillCourse / The Coding Box',
        searchTopic: 'Excel Fundamentals formulas VLOOKUP Pivot Tables',
        lessonIds: ['deg_bbacom_y1_ex1', 'deg_bbacom_y1_ex2', 'deg_bbacom_y1_ex3'],
        lessonTitles: [
          'Spreadsheet Fundamentals, Cell Referencing & Core Formulas',
          'VLOOKUP, XLOOKUP & Conditional Logic (IF / SUMIFS)',
          'Pivot Tables, Charts & Business Summary Dashboards'
        ],
        summaries: [
          'Build clean business tables using absolute ($A$1) vs relative cell references, SUM, AVERAGE, COUNT, and formatting.',
          'Connect multi-sheet product/employee tables with XLOOKUP/VLOOKUP and automate decisions with IF and SUMIFS.',
          'Summarize 10,000+ sales rows in seconds using Pivot Tables, slicers, and executive bar/line charts.'
        ],
        concepts: [
          'Spreadsheets organize business transactions in rows and columns. Using relative (A2) and locked absolute ($B$1) references lets one formula calculate across thousands of rows cleanly.',
          'Lookup functions act like a digital index: VLOOKUP/XLOOKUP matches an ID (like Product SKU) to pull price or department automatically, while SUMIFS adds values meeting multiple business rules.',
          'Pivot Tables dynamically group, sum, and compare massive datasets without writing manual formulas—allowing managers to slice revenue by region, month, and category.'
        ],
        whyImportant: 'Over 80% of entry-level BBA internships and analyst roles test Excel proficiency on Day 1 for budgets, sales reports, and trackers.',
        codeOrFormula: [
          '=SUM(C2:C25)\n=IF(D2>=50000, D2*$G$1, 0)\n=AVERAGEIF(B2:B25, "North", D2:D25)',
          '=XLOOKUP(A2, PriceList!$A$2:$A$50, PriceList!$C$2:$C$50, "Not Found")\n=SUMIFS(Sales!D:D, Sales!B:B, "West", Sales!C:C, ">2025-01-01")',
          'Pivot Layout:\nRows: Region | Columns: Quarter\nValues: SUM of Net_Revenue | Filter: Category'
        ],
        keyTerms: [
          ['Absolute Reference ($A$1)', 'Locks a row or column so tax rates or targets do not shift when copied down.'],
          ['XLOOKUP / VLOOKUP', 'Searches a key column and returns matching values from another table.'],
          ['SUMIFS', 'Sums numbers only when all specified business conditions are true.'],
          ['Pivot Table', 'Interactive summary grid that aggregates thousands of rows by drag-and-drop.']
        ],
        branches: [
          ['Core Formulas', ['SUM & AVERAGE', 'Relative vs $A$1', 'IF & Nested IF']],
          ['Lookup & Matching', ['VLOOKUP Basics', 'Modern XLOOKUP', 'IFERROR Handling']],
          ['Conditional Math', ['SUMIFS', 'COUNTIFS', 'Conditional Formatting']],
          ['Reporting', ['Pivot Tables', 'Slicers', 'Column & Trend Charts']]
        ],
        realLife: [
          'Calculating monthly salesperson commissions where bonus rates live in a locked header cell ($G$1).',
          'Matching 500 invoice SKU codes against a master price list without manual copy-paste errors.',
          'Building a quarterly regional sales Pivot report for a retail store chain manager.'
        ],
        mistakes: [
          'Forgetting the $ lock sign on tax/bonus cells before dragging formulas downward.',
          'Using VLOOKUP with unsorted data without setting exact match (FALSE / 0).'
        ],
        practicalGoals: [
          'Create a 15-item monthly campus event budget with locked GST % formula and totals.',
          'Join an Orders sheet with a Product Price sheet using XLOOKUP and flag high-value orders via IF.',
          'Summarize a 50-row sample sales dataset into a Pivot Table + Pivot Chart with a Region slicer.'
        ],
        expectedOutputs: [
          'Formatted Excel workbook with zero #REF! or #VALUE! errors and dynamic totals.',
          'Automated order pricing sheet displaying exact product prices and order tier tags.',
          'One-page interactive Pivot summary showing top-selling region and category revenue.'
        ],
        quizzes: [
          {
            q: 'Which symbol locks both the column and row when copying an Excel tax-rate cell across a table?',
            opts: ['%B%2', '$B$2', '#B#2', '@B@2'],
            ans: 'B',
            exp: 'Dollar signs ($) before both column letter and row number create an absolute reference ($B$2).',
            hint: 'Think of currency lock symbols in Excel.'
          },
          {
            q: 'What does setting the 4th argument of VLOOKUP to FALSE (or 0) guarantee?',
            opts: ['Fastest approximate match', 'Exact match lookup only', 'Sorting the column A-Z', 'Deleting duplicate rows'],
            ans: 'B',
            exp: 'FALSE (or 0) enforces an exact match so mismatched IDs return #N/A instead of the wrong row.',
            hint: 'You never want an approximate product price.'
          },
          {
            q: 'Which function adds sales amounts ONLY where Region = "South" AND Month = "March"?',
            opts: ['SUM', 'COUNTIF', 'SUMIFS', 'AVERAGE'],
            ans: 'C',
            exp: 'SUMIFS supports multiple criteria pairs simultaneously.',
            hint: 'Plural form of conditional summing.'
          },
          {
            q: 'What is the main advantage of XLOOKUP over traditional VLOOKUP?',
            opts: ['Only works on Mac', 'Can search left or right and defaults to exact match', 'Replaces all charts', 'Requires macros enabled'],
            ans: 'B',
            exp: 'XLOOKUP searches in any direction, avoids column-index counting bugs, and defaults to exact match.',
            hint: 'Solves VLOOKUP’s left-lookup limitation.'
          },
          {
            q: 'Which Excel tool summarizes 20,000 transaction rows by Category and Quarter without writing manual formulas?',
            opts: ['Goal Seek', 'Pivot Table', 'Data Validation', 'Freeze Panes'],
            ans: 'B',
            exp: 'Pivot Tables aggregate, group, and cross-tabulate large raw tables instantaneously.',
            hint: 'Named after pivoting rows and columns.'
          },
          {
            q: 'What happens when you add a Slicer to a Pivot Table?',
            opts: ['It deletes blank rows', 'It creates visual clickable filter buttons for dashboards', 'It encrypts the sheet', 'It converts Excel to PDF'],
            ans: 'B',
            exp: 'Slicers act as intuitive dashboard filter buttons connected directly to Pivot Tables.',
            hint: 'Used on executive dashboards for instant filtering.'
          },
          {
            q: 'Which formula handles missing lookup matches cleanly instead of showing #N/A?',
            opts: ['=IFERROR(VLOOKUP(...), "Missing")', '=CLEAN(VLOOKUP(...))', '=TRIM(...)', '=LEN(...)'],
            ans: 'A',
            exp: 'IFERROR catches #N/A or formula errors and substitutes a clean fallback label or 0.',
            hint: 'Starts with IF...'
          },
          {
            q: 'When dragging =A2*B2 down to row 3, what does Excel automatically update it to?',
            opts: ['=A2*B2', '=A3*B3', '=$A$2*$B$2', '=B2*C2'],
            ans: 'B',
            exp: 'Relative references increment their row index automatically when filled downward.',
            hint: 'Relative referencing shifts by row.'
          },
          {
            q: 'Before inserting a Pivot Table, what must every column in your raw table have?',
            opts: ['A unique, non-empty column header', 'Merged title cells across columns', 'Currency formatting', 'Red background color'],
            ans: 'A',
            exp: 'Every column needs a clean single-row header and no merged cells inside the data range.',
            hint: 'Pivot fields read their names from row 1.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bbacom_y1_ai',
        title: 'AI Fundamentals & AI Tools',
        category: 'AI Literacy',
        description: 'Understand Generative AI mechanics, structured prompting frameworks, business workflows, and verification/hallucination audits.',
        iconName: 'Cpu',
        tools: ['ChatGPT / Gemini / Claude', 'Perplexity / Notion AI'],
        whereUsed: ['Market Research', 'Customer Support', 'Content Drafting', 'Policy Summaries'],
        englishChannel: 'Jeff Su / Liam Ottley',
        hindiChannel: 'CodeWithHarry / WsCube Tech',
        searchTopic: 'Generative AI Prompt Engineering for Business Students',
        lessonIds: ['deg_bbacom_y1_ai1', 'deg_bbacom_y1_ai2', 'deg_bbacom_y1_ai3'],
        lessonTitles: [
          'Generative AI & LLM Mechanics for Business',
          'Effective Prompting Frameworks & Hallucination Audits',
          'Building Practical Business AI Workflows & Ethics'
        ],
        summaries: [
          'Learn how Large Language Models predict tokens, what context windows mean, and where AI excels vs fails.',
          'Apply Role-Context-Task-Format prompting and verify numbers, citations, and claims systematically.',
          'Automate meeting notes, competitor SWOT analysis, and client emails while protecting confidential company data.'
        ],
        concepts: [
          'Large Language Models (LLMs) generate text by predicting the next probable token based on training patterns—they do not verify live facts unless grounded with search or source documents.',
          'Structured prompts (Role + Context + Constraints + Output Format) dramatically raise output quality compared to vague one-line questions, while hallucination audits cross-check numbers and sources.',
          'Safe enterprise AI usage follows strict privacy rules: never paste customer PAN/Aadhaar, salaries, or private contracts into public consumer chatbots.'
        ],
        whyImportant: 'Modern management graduates are expected to act as AI-augmented analysts—drafting faster while catching factual mistakes AI models make.',
        codeOrFormula: [
          'Prompt Blueprint:\nRole: Junior Business Analyst\nTask: Draft a 5-point competitor SWOT for an Indian EV 2-wheeler brand\nFormat: Markdown table + 3 cited risks',
          'Verification Checklist:\n1. Check numerical math independently in Excel\n2. Verify every legal/GST rule against official CBIC/MCA portals\n3. Replace invented citations',
          'Workflow SOP:\nRaw Meeting Transcript -> AI Action-Item Extraction -> Human Manager Review -> Email Dispatch'
        ],
        keyTerms: [
          ['Token & Context Window', 'Text chunks processed by an LLM and the total memory limit per conversation.'],
          ['Hallucination', 'Confident-sounding false information, fake statistics, or nonexistent citations generated by AI.'],
          ['Few-Shot Prompting', 'Providing 2-3 sample input/output examples inside the prompt so AI matches your exact style.'],
          ['Data Privacy Hygiene', 'Redacting PII and proprietary company financials before using external AI tools.']
        ],
        branches: [
          ['LLM Foundations', ['Next-Token Prediction', 'Context Window', 'Temperature & Tone']],
          ['Prompt Engineering', ['Role + Context + Format', 'Few-Shot Examples', 'Iterative Refinement']],
          ['Fact & Risk Audits', ['Spotting Hallucinations', 'Source Grounding', 'Math Double-Check']],
          ['Business Workflows', ['SWOT & Market Briefs', 'SOP Drafting', 'Privacy & Ethics']]
        ],
        realLife: [
          'Summarizing a 40-minute client discovery call into structured action items with owners and deadlines.',
          'Auditing an AI-drafted marketing brief to replace guessed market statistics with verified industry reports.',
          'Creating an anonymized customer-complaint categorization workflow without exposing customer phone numbers.'
        ],
        mistakes: [
          'Copy-pasting AI-invented percentages or legal citations straight into a college or client presentation.',
          'Pasting sensitive HR salary spreadsheets or bank statements into public AI prompts.'
        ],
        practicalGoals: [
          'Test a vague prompt vs a structured Role-Context-Format prompt for a campus startup pitch.',
          'Fact-check 5 claims generated by an AI assistant against primary sources and log corrections.',
          'Design a safe 3-step AI SOP for drafting weekly retail store performance summaries.'
        ],
        expectedOutputs: [
          'Prompt comparison sheet demonstrating clear structure and formatting gains.',
          'Signed-off Fact-Verification Log flagging accurate vs hallucinated claims.',
          'Reusable prompt template + privacy redaction checklist for a business team.'
        ],
        quizzes: [
          {
            q: 'Why can an LLM sound confident while giving an incorrect financial statistic?',
            opts: ['It searches live bank databases first', 'It predicts probable word sequences rather than verifying truth from a ledger', 'It only reads Excel files', 'It runs Python internally on every word'],
            ans: 'B',
            exp: 'LLMs are probabilistic next-token predictors; without grounding tools they can hallucinate plausible numbers.',
            hint: 'Remember how LLMs generate text.'
          },
          {
            q: 'Which prompting technique gives the model 2 example outputs so it copies your desired format?',
            opts: ['Zero-shot prompting', 'Few-shot prompting', 'Random seeding', 'Token truncation'],
            ans: 'B',
            exp: 'Few-shot prompting supplies examples inside the prompt to guide format and tone.',
            hint: 'Involves giving a few examples.'
          },
          {
            q: 'Before pasting an Excel customer export into a public AI tool, what MUST you remove?',
            opts: ['Product categories', 'Personally Identifiable Information (names, phones, PAN, emails)', 'Column headers', 'Date formats'],
            ans: 'B',
            exp: 'Removing PII protects customer privacy and prevents data-leakage policy violations.',
            hint: 'Think about data confidentiality.'
          },
          {
            q: 'What should you always do after asking an AI chatbot to calculate compound growth or profit margins?',
            opts: ['Trust it blindly', 'Verify the arithmetic independently in Excel or a calculator', 'Delete the formulas', 'Increase temperature'],
            ans: 'B',
            exp: 'Text-only LLMs can slip on multi-step arithmetic; spreadsheets or calculators verify exact figures.',
            hint: 'Never skip numerical validation.'
          },
          {
            q: 'Which four elements form a reliable business prompt?',
            opts: ['Color, Font, Size, Page', 'Role, Context, Constraints, Output Format', 'Password, URL, Port, IP', 'Debit, Credit, Ledger, Cash'],
            ans: 'B',
            exp: 'Role, Context, Constraints, and Format eliminate ambiguity and guide actionable output.',
            hint: 'Think of the structured briefing framework.'
          },
          {
            q: 'What is "AI Hallucination"?',
            opts: ['Faster GPU rendering', 'Fabricated facts, citations, or numbers presented confidently', 'Automatic spreadsheet backup', 'Spellcheck underlining'],
            ans: 'B',
            exp: 'Hallucinations are plausible-looking falsehoods generated when model priors fill knowledge gaps.',
            hint: 'Confident but false output.'
          },
          {
            q: 'When drafting a formal vendor apology email with AI, what human check is essential before sending?',
            opts: ['Adding random emojis', 'Verifying commitments, refund amounts, and tone accuracy', 'Removing the subject line', 'Translating to binary'],
            ans: 'B',
            exp: 'Humans remain accountable for financial promises, tone, and factual details.',
            hint: 'Human-in-the-loop accountability.'
          },
          {
            q: 'What does a larger "context window" allow an AI assistant to do?',
            opts: ['Print larger fonts', 'Process longer documents or conversations in a single prompt', 'Access private bank accounts', 'Run offline without electricity'],
            ans: 'B',
            exp: 'Context window measures how many tokens the model can hold and reason over at once.',
            hint: 'Working memory of the prompt.'
          },
          {
            q: 'Which task is best suited for Generative AI rather than unverified legal advice?',
            opts: ['Signing statutory audit reports', 'Brainstorming marketing angles and structuring meeting notes', 'Filing income tax without review', 'Calculating payroll taxes blindly'],
            ans: 'B',
            exp: 'Drafting, summarizing, and ideation are AI strengths when paired with human review.',
            hint: 'Creative structuring vs statutory liability.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bbacom_y1_acct',
        title: 'Accounting Fundamentals',
        category: 'Finance & Accounting',
        description: 'Accounting Masterclass foundations: Golden Rules, Double-Entry Bookkeeping, Journal Entries, Ledgers & Trial Balance.',
        iconName: 'BookOpen',
        tools: ['Excel / Spreadsheet Ledger', 'Notebook / Accounting Sheet'],
        whereUsed: ['Corporate Accounts', 'CA & Audit Firms', 'Retail & Startup Bookkeeping'],
        englishChannel: 'Accounting Stuff / Farhat Accounting',
        hindiChannel: 'Accounting Masterclass / Accounting Expert',
        searchTopic: 'Double Entry Bookkeeping Journal Ledger Trial Balance Accounting Masterclass',
        lessonIds: ['deg_bbacom_y1_acc1', 'deg_bbacom_y1_acc2', 'deg_bbacom_y1_acc3'],
        lessonTitles: [
          'Double-Entry Bookkeeping, Golden Rules & Journal Entries',
          'Posting to General Ledgers & Balancing Accounts',
          'Preparing the Trial Balance & Spotting Bookkeeping Errors'
        ],
        summaries: [
          'Master Assets = Liabilities + Equity, modern/traditional Debit-Credit rules, and recording daily business vouchers.',
          'Post journal entries cleanly into T-accounts / General Ledgers and compute closing Debit or Credit balances.',
          'Compile a balanced Trial Balance and diagnose one-sided vs compensating posting errors.'
        ],
        concepts: [
          'Every financial event affects at least two accounts equally so the Accounting Equation (Assets = Liabilities + Capital) always stays balanced.',
          'A Journal records transactions chronologically, whereas the Ledger groups all entries for a single account (like Cash, Rent, or Sales) to reveal its net balance.',
          'A Trial Balance lists every ledger’s closing balance in Debit and Credit columns to verify arithmetic accuracy before preparing Trading, P&L, and Balance Sheet.'
        ],
        whyImportant: 'Whether managing a business in BBA or analyzing company profits later, double-entry logic prevents cash blind spots and audit errors.',
        codeOrFormula: [
          'Assets = Liabilities + Equity\nCash Purchases ₹10,000:\n  Purchases A/c  Dr. 10,000\n    To Cash A/c       10,000',
          'Ledger Balance Rule:\nAssets & Expenses -> Normal Debit Balance\nLiabilities, Equity & Revenue -> Normal Credit Balance',
          'Trial Balance Check:\nTotal Debit Balances == Total Credit Balances'
        ],
        keyTerms: [
          ['Debit (Dr.) & Credit (Cr.)', 'Left and right entries following account-type rules (not "good vs bad").'],
          ['Journal Entry', 'First chronological record showing which account is debited and credited with narration.'],
          ['General Ledger', 'Master summary book containing individual T-accounts for Cash, Debtors, Sales, etc.'],
          ['Trial Balance', 'Two-column verification statement checking Total Debits equal Total Credits.']
        ],
        branches: [
          ['Accounting Equation', ['Assets = L + E', 'Modern Rules (DEALER)', 'Traditional 3 Golden Rules']],
          ['Journalizing', ['Cash vs Credit Deals', 'Compound Entries', 'Clear Narrations']],
          ['Ledger Posting', ['T-Account Layout', 'Brought Down (b/d)', 'Carried Down (c/d)']],
          ['Trial Balance', ['Debit vs Credit Columns', 'Error Detection', 'Pre-Final Accounts']]
        ],
        realLife: [
          'Recording startup founder capital injection, laptop purchase, and first customer invoice in a clean journal.',
          'Checking why Cash Ledger shows ₹42,000 while physical petty cash box has ₹40,500.',
          'Preparing a month-end Trial Balance for a small café before calculating net profit.'
        ],
        mistakes: [
          'Confusing "Credit" in bank SMS alerts with revenue—remember customer deposits are liabilities to the bank.',
          'Recording credit sales under Cash A/c instead of the Customer (Debtors) A/c.'
        ],
        practicalGoals: [
          'Pass 10 chronological Journal Entries for a newly opened stationery business.',
          'Post those 10 entries into Cash, Capital, Purchases, Sales, and Rent Ledger accounts.',
          'Build a balanced Trial Balance sheet in Excel confirming Total Debits = Total Credits.'
        ],
        expectedOutputs: [
          '10 properly narrated Journal Entries with balanced Dr/Cr totals.',
          '5 closed Ledger T-accounts with accurate c/d and b/d balances.',
          'Balanced Trial Balance table in Excel verified with =SUM() checks.'
        ],
        quizzes: [
          {
            q: 'A business buys office furniture for ₹25,000 by bank transfer. Which accounts are debited and credited?',
            opts: ['Dr. Bank / Cr. Furniture', 'Dr. Furniture / Cr. Bank', 'Dr. Purchases / Cr. Capital', 'Dr. Cash / Cr. Sales'],
            ans: 'B',
            exp: 'Furniture (Asset) increases -> Debit; Bank balance (Asset) decreases -> Credit.',
            hint: 'Asset increase = Debit, Asset decrease = Credit.'
          },
          {
            q: 'Which side normally increases Liabilities, Equity, and Revenue?',
            opts: ['Debit', 'Credit', 'Suspense', 'Petty Cash'],
            ans: 'B',
            exp: 'Under modern accounting rules, Assets & Expenses increase on Debit; Liabilities, Equity & Revenue increase on Credit.',
            hint: 'Right-hand side of the accounting equation.'
          },
          {
            q: 'What is the immediate purpose of preparing a Trial Balance?',
            opts: ['Calculate income tax', 'Verify arithmetical equality of all ledger Debit and Credit balances', 'Replace customer invoices', 'Apply for a bank loan'],
            ans: 'B',
            exp: 'A Trial Balance confirms double-entry posting balance before drafting financial statements.',
            hint: 'Checks whether Total Dr = Total Cr.'
          },
          {
            q: 'If goods worth ₹12,000 are sold on credit to Ananya Traders, which account is debited?',
            opts: ['Sales A/c', 'Cash A/c', 'Ananya Traders A/c (Debtor)', 'Capital A/c'],
            ans: 'C',
            exp: 'No cash was received yet; the receivable (Asset) from Ananya Traders increases, so Ananya Traders A/c is debited.',
            hint: 'Who owes the business money?'
          },
          {
            q: 'Rent Paid ₹8,000 appears in which column of the Trial Balance?',
            opts: ['Credit column', 'Debit column', 'Neither column', 'Capital reserve'],
            ans: 'B',
            exp: 'Rent is an Expense, and expenses carry a normal Debit balance.',
            hint: 'Expenses increase on the Debit side.'
          },
          {
            q: 'Which error will STILL allow the Trial Balance totals to match?',
            opts: ['Posting ₹500 on Debit and ₹5,000 on Credit', 'Completely omitting a transaction from both Journal and Ledger', 'Adding only one column wrong', 'Posting twice to Debit only'],
            ans: 'B',
            exp: 'An error of complete omission leaves both sides short by the same amount, so Trial Balance still agrees.',
            hint: 'Think of errors affecting both Dr and Cr equally.'
          },
          {
            q: 'What does "b/d" mean at the start of next month’s Cash Ledger?',
            opts: ['Bank Draft', 'Brought Down opening balance from prior period', 'Bad Debt', 'Business Discount'],
            ans: 'B',
            exp: 'Closing balance carried down (c/d) becomes opening balance brought down (b/d) in the next period.',
            hint: 'Opening balance brought from last month.'
          },
          {
            q: 'Owner withdraws ₹5,000 cash for personal use. Which account is debited?',
            opts: ['Salary Expense', 'Drawings A/c', 'Sales A/c', 'Creditors A/c'],
            ans: 'B',
            exp: 'Owner withdrawals reduce equity via Drawings A/c (Debited), while Cash decreases (Credited).',
            hint: 'Personal use by proprietor.'
          },
          {
            q: 'In the equation Assets = Liabilities + Equity, if Assets = ₹4,50,000 and Liabilities = ₹1,80,000, what is Equity?',
            opts: ['₹6,30,000', '₹2,70,000', '₹1,80,000', '₹4,50,000'],
            ans: 'B',
            exp: 'Equity = Assets - Liabilities = 4,50,000 - 1,80,000 = ₹2,70,000.',
            hint: 'Subtract Liabilities from Assets.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bbacom_y1_comm',
        title: 'Business Communication',
        category: 'Communication',
        description: 'Write crisp corporate emails, executive summaries, structured proposals, and confident meeting updates.',
        iconName: 'FileText',
        tools: ['Google Docs / Word', 'Email Client'],
        whereUsed: ['Client Relations', 'Team Coordination', 'Internship Applications', 'Management Briefs'],
        englishChannel: 'Kara Ronin / Harvard Business Review',
        hindiChannel: 'Skillopedia / Awal',
        searchTopic: 'Business Communication Email Writing Executive Summary',
        lessonIds: ['deg_bbacom_y1_com1', 'deg_bbacom_y1_com2', 'deg_bbacom_y1_com3'],
        lessonTitles: [
          'Professional Correspondence, Email Etiquette & Clarity',
          'Executive Summaries, Agendas & Actionable Minutes',
          'Persuasive Business Proposals & Client Follow-Ups'
        ],
        summaries: [
          'Structure subject lines, BLUF (Bottom Line Up Front) paragraphs, and polite, firm action requests.',
          'Distill 5-page reports into 150-word executive summaries and write meeting minutes with owners & deadlines.',
          'Frame client proposals around business pain points, deliverables, timelines, and clear next steps.'
        ],
        concepts: [
          'Busy managers scan emails in 15 seconds. Putting the core ask or update in the first two sentences (BLUF) dramatically increases response speed.',
          'Effective meeting documentation separates Discussion Notes from Decisions Made and Action Items (Who + What + By When).',
          'Persuasive proposals lead with the client’s goal and measurable outcome before listing scope, schedule, and pricing.'
        ],
        whyImportant: 'Strong communication differentiates high-potential management interns from peers who have technical skills but cannot explain insights clearly.',
        codeOrFormula: [
          'Email Template:\nSubject: [Action Needed] Q2 Vendor Quote Approval by Thu 4 PM\nLine 1 (BLUF): Please approve Quote #B for ₹48,000...\nBullets: Key savings | Timeline',
          'MOM Structure:\nDate & Attendees -> Decisions Agreed -> Action Table [Owner | Task | Due Date]',
          'Proposal Flow:\n1. Problem Statement -> 2. Proposed Solution -> 3. Deliverables & Milestones -> 4. Investment & Next Step'
        ],
        keyTerms: [
          ['BLUF (Bottom Line Up Front)', 'Stating the core conclusion or request in sentence one before supporting details.'],
          ['CC vs BCC', 'CC shares visibility transparently; BCC hides recipient emails for bulk privacy.'],
          ['Action Items (MOM)', 'Specific post-meeting tasks tied to one owner and a due date.'],
          ['Tone Calibration', 'Balancing warmth and firmness without slang or passive-aggressive phrasing.']
        ],
        branches: [
          ['Corporate Emails', ['Clear Subject Lines', 'BLUF Method', 'CC / BCC Etiquette']],
          ['Meetings & Notes', ['Pre-Meeting Agenda', 'Decision Log', 'Owner + Deadline MOM']],
          ['Executive Writing', ['1-Page Summaries', 'Bullet Scannability', 'Data-Backed Claims']],
          ['Proposals', ['Problem Framing', 'Deliverables Scope', 'Polite Follow-Up']]
        ],
        realLife: [
          'Writing an internship follow-up email that references your portfolio project clearly without sounding pushy.',
          'Sending crisp Minutes of Meeting (MOM) within 2 hours of a college fest sponsorship discussion.',
          'Drafting a 1-page vendor comparison brief for a store manager deciding between two logistics partners.'
        ],
        mistakes: [
          'Using vague subjects like "Hi" or "Important" with walls of unformatted text.',
          'Hitting Reply All on a company-wide announcement when replying only to the sender.'
        ],
        practicalGoals: [
          'Rewrite a 180-word rambling email into a crisp 70-word BLUF corporate email.',
          'Draft an Agenda + Minutes of Meeting template for a 30-minute project review.',
          'Create a 1-page persuasive proposal pitching a college digital marketing audit to a local business.'
        ],
        expectedOutputs: [
          'Clean action-oriented email with specific subject line and scannable bullets.',
          'Structured MOM table assigning Owner, Deliverable, and Deadline.',
          'One-page PDF-ready client proposal with clear scope and call to action.'
        ],
        quizzes: [
          {
            q: 'What does BLUF stand for in modern business writing?',
            opts: ['Brief Legal User Form', 'Bottom Line Up Front', 'Basic Letter Update Format', 'Business Logic User Flow'],
            ans: 'B',
            exp: 'BLUF places the key decision or request at the very top so busy readers grasp the point immediately.',
            hint: 'Put the conclusion first.'
          },
          {
            q: 'Which email subject line is most effective for a manager?',
            opts: ['Hi sir', 'Urgent!!!', '[Decision Needed by Fri 3 PM] Approve Q3 Campus Event Budget', 'Document attached'],
            ans: 'C',
            exp: 'Specific subjects state action required, topic, and deadline.',
            hint: 'Includes tag, topic, and deadline.'
          },
          {
            q: 'When emailing 40 external clients simultaneously, where should their email addresses go?',
            opts: ['To', 'CC', 'BCC', 'Subject line'],
            ans: 'C',
            exp: 'BCC protects recipient email privacy and prevents accidental Reply-All storms.',
            hint: 'Blind copy hides addresses.'
          },
          {
            q: 'What makes Minutes of Meeting (MOM) actionable rather than passive notes?',
            opts: ['Recording every joke told', 'Listing Decisions + Owner + Deadline for each task', 'Using 10-page paragraphs', 'Writing without dates'],
            ans: 'B',
            exp: 'Accountability requires assigning one owner and a clear due date per action item.',
            hint: 'Who does what by when.'
          },
          {
            q: 'How should a 150-word Executive Summary be positioned in a business report?',
            opts: ['At the very end appendix', 'At the front so leadership gets key findings before reading details', 'Inside footnotes', 'Hidden in speaker notes'],
            ans: 'B',
            exp: 'Executive summaries sit up front to brief decision-makers rapidly.',
            hint: 'Read first by executives.'
          },
          {
            q: 'Which phrase sounds most professional when following up on a delayed invoice?',
            opts: ['Pay now or else!', 'Just checking in again...', 'Could you share the expected payment date for Invoice #104 (due 12 Oct)?', 'Why haven’t you replied?'],
            ans: 'C',
            exp: 'Polite specificity (referencing invoice # and date) prompts faster action without friction.',
            hint: 'Polite, factual, and specific.'
          },
          {
            q: 'In a client proposal, what should appear BEFORE pricing?',
            opts: ['Client problem & measurable value/deliverables', 'Bank IFSC code only', 'Personal hobbies', 'Font credits'],
            ans: 'A',
            exp: 'Establish value and outcomes before presenting cost.',
            hint: 'Value before price.'
          },
          {
            q: 'Why are bullet points preferred over 12-line paragraphs in business updates?',
            opts: ['Bullets hide missing logic', 'Readers scan key metrics and requests faster', 'Bullets use less ink only', 'Grammar rules forbid paragraphs'],
            ans: 'B',
            exp: 'Visual hierarchy speeds comprehension and prevents buried action items.',
            hint: 'Scannability.'
          },
          {
            q: 'When should you avoid using "Reply All"?',
            opts: ['When your answer is needed by only the original sender', 'When the whole project team needs your updated file', 'During team-wide status confirmation requested by lead', 'Never'],
            ans: 'A',
            exp: 'Sending 1-to-1 replies to an entire mailing list creates inbox clutter.',
            hint: 'Respect colleagues’ inboxes.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bbacom_y1_data',
        title: 'Business Data Basics',
        category: 'Data Analytics',
        description: 'Understand data types, hygiene & cleaning, descriptive statistics (mean/median/std dev), and spotting outliers.',
        iconName: 'BarChart3',
        tools: ['Excel / Google Sheets', 'Calculator'],
        whereUsed: ['Market Research', 'Sales Ops', 'Pricing Analysis', 'Quality Control'],
        englishChannel: 'StatQuest / Alex The Analyst',
        hindiChannel: 'Codebasics / WsCube Tech',
        searchTopic: 'Business Statistics Mean Median Outlier Data Cleaning Excel',
        lessonIds: ['deg_bbacom_y1_dat1', 'deg_bbacom_y1_dat2', 'deg_bbacom_y1_dat3'],
        lessonTitles: [
          'Data Types, Data Hygiene & Cleaning Raw Business Tables',
          'Descriptive Statistics: Mean, Median, Mode & Dispersion',
          'Outliers, Percentages, Growth Rates & Visual Integrity'
        ],
        summaries: [
          'Distinguish categorical vs numerical data and remove duplicates, trailing spaces, and inconsistent date formats.',
          'Choose between Mean and Median on skewed salary/sales data and measure spread with Range and Standard Deviation.',
          'Compute MoM/YoY % growth, spot data-entry outliers, and avoid misleading truncated-axis charts.'
        ],
        concepts: [
          'Garbage-in leads to garbage-out: inconsistent city names ("Hyd", "Hyderabad ", "hyderabad") break Pivot summaries until cleaned with TRIM, PROPER, and deduplication.',
          'Mean is pulled upward by extreme billionaire or mega-order values; Median represents the true typical customer or employee salary in skewed datasets.',
          'Year-over-Year (YoY) growth compares the same season last year—essential in retail where Diwali or summer spikes distort month-to-month comparisons.'
        ],
        whyImportant: 'Every BBA analytics, marketing, or finance role demands turning messy operational spreadsheets into trustworthy KPIs.',
        codeOrFormula: [
          '=TRIM(PROPER(A2))\n=COUNTBLANK(B2:B100)',
          '=AVERAGE(C2:C50)\n=MEDIAN(C2:C50)\n=STDEV.S(C2:C50)',
          'YoY Growth % = (Current_Year - Prior_Year) / Prior_Year'
        ],
        keyTerms: [
          ['Data Hygiene', 'Cleaning duplicates, stray spaces, nulls, and mismatched formats before analysis.'],
          ['Median vs Mean', 'Middle value (robust to extremes) vs arithmetic average (sensitive to outliers).'],
          ['Standard Deviation', 'Measures how widely values scatter around the average.'],
          ['YoY Growth', 'Comparing a period against the identical period a year ago to neutralize seasonality.']
        ],
        branches: [
          ['Data Classification', ['Nominal & Ordinal', 'Discrete & Continuous', 'Structured Tables']],
          ['Data Cleaning', ['TRIM & PROPER', 'Remove Duplicates', 'Missing Value Rules']],
          ['Summary Stats', ['Mean vs Median', 'Standard Deviation', 'Percentiles & IQR']],
          ['Business KPIs', ['MoM & YoY Growth', 'Outlier Audits', 'Honest Chart Scales']]
        ],
        realLife: [
          'Cleaning 300 customer survey responses with mixed capitalization before charting city totals.',
          'Explaining why Median Order Value (₹650) reflects normal shoppers better than Mean (₹1,840) skewed by 2 bulk B2B orders.',
          'Comparing November retail sales against last November (YoY) instead of October to evaluate true festive growth.'
        ],
        mistakes: [
          'Deleting all rows with one missing cell before checking whether that column is even needed.',
          'Averaging averages (taking the mean of percentages from unequal store sizes).'
        ],
        practicalGoals: [
          'Clean a messy 25-row customer leads CSV using TRIM, PROPER, and duplicate removal.',
          'Compute Mean, Median, Min, Max, and STDEV.S on sample store order values and explain the gap.',
          'Calculate MoM and YoY revenue growth % and flag 2 suspicious outlier entries.'
        ],
        expectedOutputs: [
          'Standardized clean table with zero duplicate IDs or leading spaces.',
          'KPI summary box comparing Mean vs Median with a plain-English interpretation.',
          'Growth & Outlier report highlighting seasonal vs anomalous spikes.'
        ],
        quizzes: [
          {
            q: 'Which metric best represents a "typical" employee salary when 1 CEO earns 50x more than 20 staff?',
            opts: ['Mean', 'Median', 'Range', 'Sum'],
            ans: 'B',
            exp: 'The Median (middle value) resists extreme high or low outliers unlike the Mean.',
            hint: 'Think of skewed income distributions.'
          },
          {
            q: 'Which Excel function removes accidental extra spaces from customer names?',
            opts: ['=TRIM()', '=ROUND()', '=MEDIAN()', '=STDEV()'],
            ans: 'A',
            exp: 'TRIM strips leading, trailing, and repeated internal spaces.',
            hint: 'Trims stray whitespace.'
          },
          {
            q: 'If Q1 revenue rose from ₹2,00,000 to ₹2,50,000, what is the growth percentage?',
            opts: ['20%', '25%', '50%', '125%'],
            ans: 'B',
            exp: '(2,50,000 - 2,00,000) / 2,00,000 = 50,000 / 2,00,000 = 25%.',
            hint: 'Divide the increase by the starting value.'
          },
          {
            q: 'Why is Year-over-Year (YoY) comparison preferred over Month-over-Month for festive retail sales?',
            opts: ['It ignores revenue', 'It compares the same festive season across years, removing seasonal bias', 'It uses fewer numbers', 'It removes GST'],
            ans: 'B',
            exp: 'YoY compares Diwali to last Diwali, isolating genuine business growth from seasonal surges.',
            hint: 'Accounts for annual seasonality.'
          },
          {
            q: 'What does a very high Standard Deviation indicate about daily store sales?',
            opts: ['Sales are identical every day', 'Daily sales fluctuate widely around the mean', 'There are no outliers', 'Every row is text'],
            ans: 'B',
            exp: 'Higher standard deviation means wider dispersion/volatility around the average.',
            hint: 'Measures spread.'
          },
          {
            q: 'What kind of data is "Customer Satisfaction: Poor / Fair / Good / Excellent"?',
            opts: ['Continuous numerical', 'Ordinal categorical', 'Currency', 'Boolean'],
            ans: 'B',
            exp: 'Ordered categories with meaningful rank order are Ordinal data.',
            hint: 'Categories with a natural order.'
          },
          {
            q: 'Why is starting a bar chart Y-axis at ₹95,000 instead of 0 often misleading?',
            opts: ['It breaks Excel', 'It exaggerates small differences visually', 'It hides labels', 'It converts bars to lines'],
            ans: 'B',
            exp: 'Truncating bar-chart baselines makes minor 2% changes look like 300% jumps.',
            hint: 'Visual distortion of bar heights.'
          },
          {
            q: 'Before averaging percentages from Store A (10 orders) and Store B (1,000 orders), what should you use?',
            opts: ['Simple average of both %', 'Weighted totals (sum numerators / sum denominators)', 'Mode', 'Standard deviation'],
            ans: 'B',
            exp: 'Always weight by volume (total conversions / total visitors) rather than averaging unequal percentages.',
            hint: '1,000 orders carry more weight than 10.'
          },
          {
            q: 'Which entry in daily café order values [₹180, ₹240, ₹210, ₹21000, ₹195] is most likely a data-entry typo outlier?',
            opts: ['₹180', '₹240', '₹21000', '₹195'],
            ans: 'C',
            exp: '₹21,000 is ~100x typical order size (likely a missed decimal or extra zero).',
            hint: 'Spot the value orders of magnitude larger.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bbacom_y1_py',
        title: 'Python Fundamentals for Business',
        category: 'Programming',
        description: 'Learn Python variables, lists, dictionaries, loops, functions, and automating repetitive CSV/business calculations.',
        iconName: 'Terminal',
        tools: ['Python 3', 'VS Code / Google Colab'],
        whereUsed: ['Data Automation', 'Finance Scripts', 'Marketing Ops', 'Report Generation'],
        englishChannel: 'Programming with Mosh / freeCodeCamp',
        hindiChannel: 'CodeWithHarry / Apna College',
        searchTopic: 'Python for Beginners Business Automation Tutorial',
        lessonIds: ['deg_bbacom_y1_py1', 'deg_bbacom_y1_py2', 'deg_bbacom_y1_py3'],
        lessonTitles: [
          'Python Syntax, Variables, Lists & Conditionals',
          'Loops, Dictionaries & Reusable Business Functions',
          'Reading CSV Sales Files & Automating Business Reports'
        ],
        summaries: [
          'Write readable Python scripts using strings, floats, lists, and if/elif/else discount logic.',
          'Store structured product records in dictionaries, loop over orders, and wrap rules inside clean functions.',
          'Use Python’s built-in csv module to aggregate regional sales and export clean summary totals automatically.'
        ],
        concepts: [
          'Python reads almost like plain English, making it ideal for BBA students automating pricing rules, tax calculations, and repetitive monthly file checks.',
          'Dictionaries map keys to values (like {"SKU": "A101", "price": 499}), while for-loops apply your business function across thousands of orders in milliseconds.',
          'Automating CSV aggregation with Python eliminates copy-paste fatigue and leaves a repeatable script colleagues can re-run every Monday.'
        ],
        whyImportant: 'Knowing even foundational Python lets business graduates bridge management and tech teams and automate workflows Excel struggles to scale.',
        codeOrFormula: [
          'order_total = 12500\ndiscount = 0.10 if order_total >= 10000 else 0.0\nnet_payable = order_total * (1 - discount)',
          'def calc_gst(amount, rate=0.18):\n    return round(amount * rate, 2)\norders = [{"city": "Pune", "amt": 4200}, {"city": "Delhi", "amt": 6800}]',
          'import csv\nwith open("sales.csv") as f:\n    total = sum(float(r["revenue"]) for r in csv.DictReader(f))'
        ],
        keyTerms: [
          ['Dictionary (dict)', 'Key-value structure representing a record like {"product": "Pen", "qty": 50}.'],
          ['For Loop', 'Repeats a calculation automatically across every item in a list or CSV file.'],
          ['Function (def)', 'Reusable named logic block taking inputs and returning a clean result.'],
          ['csv.DictReader', 'Reads CSV rows by column header name instead of fragile column numbers.']
        ],
        branches: [
          ['Python Basics', ['Variables & Types', 'Lists & Slicing', 'If / Elif / Else']],
          ['Data Structures', ['Dictionaries', 'Loops & Accumulation', 'List Comprehensions']],
          ['Clean Functions', ['def & Parameters', 'Return Values', 'Rounding Currency']],
          ['File Automation', ['Reading CSVs', 'Filtering Rows', 'Writing Summary Files']]
        ],
        realLife: [
          'Computing tiered wholesale discounts automatically across 500 distributor orders.',
          'Aggregating monthly expenses from exported bank CSV files by vendor category.',
          'Generating an automated alert list of products whose stock quantity dropped below reorder level.'
        ],
        mistakes: [
          'Using = (assignment) instead of == (comparison) inside an if condition.',
          'Multiplying raw string values read from CSV without converting via float() or int().'
        ],
        practicalGoals: [
          'Write a Python script calculating tiered invoice discounts + 18% GST.',
          'Loop over a list of 6 regional store dictionaries to compute total revenue and top region.',
          'Use csv.DictReader in Google Colab/VS Code to summarize revenue from a sample CSV.'
        ],
        expectedOutputs: [
          'Clean script printing itemized discount, GST, and final invoice payable.',
          'Dictionary summary reporting total revenue and highest-performing store.',
          'Automated CSV summary output running cleanly with zero TypeError.'
        ],
        quizzes: [
          {
            q: 'Which Python data structure stores key-value pairs like {"sku": "P01", "price": 250}?',
            opts: ['Tuple', 'Dictionary', 'Set', 'Boolean'],
            ans: 'B',
            exp: 'Dictionaries map unique keys to values using curly braces {}.',
            hint: 'Uses key: value pairs.'
          },
          {
            q: 'Why must you wrap CSV numeric strings in float() before summing them in Python?',
            opts: ['csv reads every field as text (str)', 'float() sorts columns A-Z', 'Python has no numbers', 'It saves RAM only'],
            ans: 'A',
            exp: 'Text files store values as strings; summing strings concatenates or raises TypeError.',
            hint: 'Data types in CSV files.'
          },
          {
            q: 'What keyword defines a reusable function in Python?',
            opts: ['func', 'def', 'create', 'macro'],
            ans: 'B',
            exp: 'Python functions begin with the def keyword.',
            hint: 'Short for define.'
          },
          {
            q: 'What does [x * 1.18 for x in prices] do in Python?',
            opts: ['Deletes prices', 'Applies an 18% markup/GST to every item in prices cleanly', 'Sorts descending', 'Imports Excel'],
            ans: 'B',
            exp: 'List comprehension transforms every element cleanly in one readable line.',
            hint: 'Multiplies each price by 1.18.'
          },
          {
            q: 'Which operator tests equality inside an if statement?',
            opts: ['=', '==', ':=', '=>'],
            ans: 'B',
            exp: '== checks equality while = assigns a variable.',
            hint: 'Double equals.'
          },
          {
            q: 'What happens if you forget indentation inside a Python for-loop?',
            opts: ['Code runs faster', 'IndentationError stops execution', 'Excel opens', 'Loop runs infinitely'],
            ans: 'B',
            exp: 'Python uses indentation to define code blocks.',
            hint: 'Whitespace defines blocks in Python.'
          },
          {
            q: 'Why is csv.DictReader safer than indexing row[2]?',
            opts: ['Reads by column header name even if column positions shift', 'Encrypts passwords', 'Only reads PDFs', 'Skips loops'],
            ans: 'A',
            exp: 'Accessing row["revenue"] remains resilient if new columns are inserted.',
            hint: 'Header names vs fragile index numbers.'
          },
          {
            q: 'What does round(124.567, 2) return?',
            opts: ['124', '124.57', '124.56', '125'],
            ans: 'B',
            exp: 'round(val, 2) rounds to two decimal places.',
            hint: '2 decimal places for currency.'
          },
          {
            q: 'What is the value of len([10, 20, 30, 40])?',
            opts: ['3', '4', '40', '100'],
            ans: 'B',
            exp: 'len() returns the count of elements in a list (4).',
            hint: 'Count the elements.'
          }
        ]
      })
    ]
  },
  {
    semesterNumber: 2,
    semesterLabel: 'Semester 2',
    subtitle: 'Restored Core Analytics (Adv. Excel, SQL) + Accounting Masterclass & Business Workflows',
    modules: [
      buildCompactCourse({
        id: 'deg_bbacom_y2_adv',
        title: 'Advanced Excel',
        category: 'Spreadsheets & Data',
        description: 'Restored Year 2 course expanded: INDEX-MATCH, dynamic ranges, Data Validation, What-If analysis & dashboard controls.',
        iconName: 'FileSpreadsheet',
        tools: ['Microsoft Excel', 'Google Sheets'],
        whereUsed: ['Financial Planning', 'Pricing Models', 'Operations Dashboards'],
        englishChannel: 'Leila Gharani / Chandoo',
        hindiChannel: 'SkillCourse / The Coding Box',
        searchTopic: 'Advanced Excel INDEX MATCH Data Validation What If Analysis',
        lessonIds: ['deg_bbacom_y2_adv1', 'deg_bbacom_y2_adv2', 'deg_bbacom_y2_adv3'],
        lessonTitles: [
          'INDEX-MATCH & Two-Way Dynamic Lookups',
          'Data Validation, Dynamic Dropdowns & Error-Proof Templates',
          'What-If Analysis (Goal Seek, Data Tables) & Macro Basics'
        ],
        summaries: [
          'Replace brittle lookups with INDEX-MATCH and perform 2D row+column matrix lookups dynamically.',
          'Build dropdown-driven order forms using Data Validation, INDIRECT dependent lists, and locked input cells.',
          'Run Goal Seek break-even targets, 2-variable sensitivity tables, and automate repetitive formatting safely.'
        ],
        concepts: [
          'INDEX returns a cell at a position while MATCH finds that position. Combined, they allow left-lookups, 2D lookups, and zero breakage when columns are inserted.',
          'Data Validation restricts user inputs to valid lists or ranges before bad data ever reaches your financial model.',
          'What-If Analysis lets managers test "What unit price hits ₹5,00,000 profit?" automatically using Goal Seek and Data Tables.'
        ],
        whyImportant: 'Separates basic spreadsheet users from analysts trusted to build corporate pricing, HR, and financial templates.',
        codeOrFormula: [
          '=INDEX($C$2:$C$50, MATCH(E2, $A$2:$A$50, 0))\n=INDEX(Rates, MATCH(City, Cities, 0), MATCH(Tier, Tiers, 0))',
          'Data -> Data Validation -> Allow: List\nSource: =INDIRECT(B2)',
          'Goal Seek:\nSet Cell: Net_Profit | To Value: 500000 | By Changing Cell: Unit_Price'
        ],
        keyTerms: [
          ['INDEX-MATCH', 'Flexible two-function lookup unaffected by inserted columns.'],
          ['Data Validation', 'Cell rules enforcing dropdown choices or numeric limits at entry time.'],
          ['Goal Seek', 'Reverse-solves an input value needed to achieve a target formula outcome.'],
          ['Sensitivity Table', 'Grid showing how profit changes across two varying assumptions (Price vs Volume).']
        ],
        branches: [
          ['Dynamic Lookups', ['MATCH Positions', 'INDEX Retrieval', '2D Matrix Lookup']],
          ['Template Controls', ['Dropdown Lists', 'Dependent Validation', 'Sheet Protection']],
          ['What-If Modeling', ['Goal Seek', '2-Way Data Tables', 'Scenario Manager']],
          ['Automation', ['Named Ranges', 'Excel Tables (Ctrl+T)', 'Macro Recorder Concepts']]
        ],
        realLife: [
          'Looking up shipping costs in a 2D City-by-Weight courier tariff matrix.',
          'Locking a regional manager’s expense template with approved category dropdowns.',
          'Using Goal Seek to find exact units required to break even on a product launch.'
        ],
        mistakes: [
          'Using hard-coded values inside formulas instead of linking cleanly to assumption cells.',
          'Leaving Manual Calculation turned on when evaluating What-If Data Tables.'
        ],
        practicalGoals: [
          'Build a 2D Courier Rate Calculator using INDEX + dual MATCH.',
          'Create an error-proof expense intake sheet with Data Validation dropdowns and warning alerts.',
          'Run Goal Seek + a 2-way Price vs Volume profit sensitivity matrix.'
        ],
        expectedOutputs: [
          'Dynamic 2D tariff lookup working cleanly across city and weight tiers.',
          'Protected input template rejecting invalid dates or negative prices.',
          'Sensitivity table highlighting break-even vs target-profit zones.'
        ],
        quizzes: [
          {
            q: 'What does MATCH("Mumbai", $A$2:$A$10, 0) return?',
            opts: ['The text "Mumbai"', 'The relative row position (e.g., 3) of "Mumbai" in that range', 'The sum of sales', 'An error'],
            ans: 'B',
            exp: 'MATCH returns the numeric index position of the searched item.',
            hint: 'Returns a position number.'
          },
          {
            q: 'Which tool finds the exact unit price required to reach ₹2,00,000 net profit?',
            opts: ['Goal Seek', 'Flash Fill', 'Remove Duplicates', 'Text to Columns'],
            ans: 'A',
            exp: 'Goal Seek adjusts one input cell until the target formula cell hits your desired goal.',
            hint: 'Seek a target goal.'
          },
          {
            q: 'Why convert a static data block into an official Excel Table (Ctrl+T)?',
            opts: ['Adds neon fonts', 'Formulas and charts auto-expand as new rows are added', 'Deletes headers', 'Converts to Word'],
            ans: 'B',
            exp: 'Structured Excel Tables dynamically expand ranges for formulas, pivots, and charts.',
            hint: 'Dynamic range expansion.'
          },
          {
            q: 'How do you prevent staff from typing misspelled department names in an intake sheet?',
            opts: ['Data Validation List dropdown', 'Zoom out', 'Merge cells', 'Hide gridlines'],
            ans: 'A',
            exp: 'Data Validation restricts entries to an approved dropdown list.',
            hint: 'Input dropdown rule.'
          },
          {
            q: 'What advantage does INDEX-MATCH have over VLOOKUP when someone inserts a new column in the source table?',
            opts: ['It stops working', 'It stays accurate because the return range updates dynamically without hardcoded column numbers', 'It deletes the new column', 'None'],
            ans: 'B',
            exp: 'VLOOKUP breaks if col_index_num shifts; INDEX references the actual return column directly.',
            hint: 'No brittle column index number.'
          },
          {
            q: 'What does a 2-Variable Data Table let you inspect at once?',
            opts: ['Only one single cell', 'Profit across multiple combinations of two inputs (e.g., Price and Units)', 'Email contacts', 'SQL schemas'],
            ans: 'B',
            exp: 'Two-variable data tables test pairs of row and column inputs simultaneously.',
            hint: 'Two axes of sensitivity.'
          },
          {
            q: 'Which match_type parameter in MATCH forces an exact match?',
            opts: ['1', '-1', '0', '2'],
            ans: 'C',
            exp: '0 specifies exact match regardless of sort order.',
            hint: 'Zero = exact.'
          },
          {
            q: 'Where should model assumptions (like GST % or Growth %) always be stored?',
            opts: ['Typed inside every formula', 'In clearly labeled blue input cells at the top of the model', 'In cell comments only', 'Inside chart titles'],
            ans: 'B',
            exp: 'Centralizing assumptions enables instant sensitivity testing and clear auditing.',
            hint: 'One assumption cell referenced everywhere.'
          },
          {
            q: 'What happens when a workbook has macros (.xlsm)?',
            opts: ['It always deletes formulas', 'It contains VBA automation scripts that must only be enabled from trusted sources', 'It cannot store charts', 'It becomes read-only'],
            ans: 'B',
            exp: '.xlsm files hold VBA macros; security hygiene requires trusting the file origin before enabling.',
            hint: 'Security and automation.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bbacom_y2_sql',
        title: 'SQL Fundamentals',
        category: 'Databases',
        description: 'Restored Year 2 course expanded: relational tables, SELECT/WHERE filters, GROUP BY aggregations, and INNER/LEFT JOINs.',
        iconName: 'Database',
        tools: ['SQLite / PostgreSQL / DB Fiddle'],
        whereUsed: ['Business Analytics', 'CRM Operations', 'E-Commerce Reporting', 'FinTech'],
        englishChannel: 'Alex The Analyst / freeCodeCamp',
        hindiChannel: 'CodeWithHarry / Apna College',
        searchTopic: 'SQL Fundamentals for Business Analysts JOIN GROUP BY',
        lessonIds: ['deg_bbacom_y2_sql1', 'deg_bbacom_y2_sql2', 'deg_bbacom_y2_sql3'],
        lessonTitles: [
          'Queries, Filtering (WHERE) & Sorting Business Records',
          'Aggregations (GROUP BY, HAVING) & KPI Summaries',
          'Relational Table JOINs (INNER, LEFT) & Multi-Table Analysis'
        ],
        summaries: [
          'Query customer and order tables using SELECT, WHERE, LIKE, BETWEEN, and ORDER BY.',
          'Group transactions by category/city with SUM, COUNT, AVG, and filter grouped totals using HAVING.',
          'Combine Orders, Customers, and Products tables cleanly with INNER JOIN and LEFT JOIN.'
        ],
        concepts: [
          'Businesses store millions of orders in relational databases rather than giant Excel tabs. SQL lets analysts extract the exact subset needed cleanly.',
          'WHERE filters individual rows BEFORE grouping, whereas HAVING filters grouped summary buckets AFTER GROUP BY.',
          'INNER JOIN returns matching records across tables, while LEFT JOIN keeps all left-table rows (e.g., finding customers who have ZERO orders yet).'
        ],
        whyImportant: 'Almost every Business Analyst, Operations Analyst, and Product Analyst job description lists SQL alongside Excel.',
        codeOrFormula: [
          'SELECT order_id, city, net_amount\nFROM orders\nWHERE status = \'Completed\' AND net_amount >= 2000\nORDER BY net_amount DESC;',
          'SELECT category, COUNT(*) AS orders, SUM(net_amount) AS revenue\nFROM orders\nGROUP BY category\nHAVING SUM(net_amount) > 50000;',
          'SELECT c.name, SUM(o.net_amount) AS spend\nFROM customers c\nLEFT JOIN orders o ON c.id = o.customer_id\nGROUP BY c.name;'
        ],
        keyTerms: [
          ['Primary & Foreign Key', 'Unique row ID (Primary Key) linked across tables via a matching Foreign Key.'],
          ['GROUP BY & HAVING', 'Buckets rows by category and filters aggregated summary results.'],
          ['INNER vs LEFT JOIN', 'Matches shared rows only vs retaining all rows from the primary left table.'],
          ['DISTINCT', 'Returns unique values (e.g., distinct active cities) without duplicates.']
        ],
        branches: [
          ['Basic Querying', ['SELECT & Aliases', 'WHERE Conditions', 'ORDER BY & LIMIT']],
          ['Aggregations', ['COUNT / SUM / AVG', 'GROUP BY Buckets', 'HAVING Filters']],
          ['Table Joins', ['Primary/Foreign Keys', 'INNER JOIN', 'LEFT JOIN']],
          ['Business Queries', ['Top 10 Customers', 'Inactive Accounts', 'Monthly Revenue']]
        ],
        realLife: [
          'Pulling the top 20 high-value customers from Mumbai who ordered in the last 90 days.',
          'Finding product categories generating > ₹1,00,000 monthly revenue.',
          'Identifying registered app users who have not completed their first purchase using LEFT JOIN + IS NULL.'
        ],
        mistakes: [
          'Putting aggregate conditions like SUM(amount) > 1000 inside WHERE instead of HAVING.',
          'Forgetting the ON join condition, causing an accidental Cartesian explosion of rows.'
        ],
        practicalGoals: [
          'Write 3 SELECT/WHERE queries filtering sample retail orders by status and date.',
          'Write a GROUP BY query calculating total revenue and average order value per city.',
          'Join Customers and Orders with LEFT JOIN to spot customers with zero purchases.'
        ],
        expectedOutputs: [
          'Filtered sorted list of top completed high-value orders.',
          'City-wise KPI summary table sorted highest revenue first.',
          'Retention outreach list of zero-order customers.'
        ],
        quizzes: [
          {
            q: 'Which SQL clause filters aggregated groups like SUM(sales) > 50000?',
            opts: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'],
            ans: 'B',
            exp: 'HAVING runs after GROUP BY so it can filter aggregate totals; WHERE filters rows before grouping.',
            hint: 'Post-grouping filter.'
          },
          {
            q: 'Which join keeps ALL customers even if they have never placed an order?',
            opts: ['INNER JOIN', 'LEFT JOIN (with customers on left)', 'CROSS JOIN', 'SELF JOIN'],
            ans: 'B',
            exp: 'LEFT JOIN preserves every row from the left table and fills unmatched right columns with NULL.',
            hint: 'Preserves the left table.'
          },
          {
            q: 'What does SELECT COUNT(DISTINCT customer_id) FROM orders calculate?',
            opts: ['Total rows', 'Number of unique ordering customers', 'Total revenue', 'Average price'],
            ans: 'B',
            exp: 'COUNT(DISTINCT ...) counts unique non-null customer IDs rather than repeat orders.',
            hint: 'Unique buyers, not total orders.'
          },
          {
            q: 'What happens if you omit the ON clause in a JOIN?',
            opts: ['Query returns 0 rows', 'Creates a massive Cartesian product pairing every row with every row', 'Sorts alphabetically', 'Deletes duplicates'],
            ans: 'B',
            exp: 'Without a join key condition, tables multiply row counts (M × N).',
            hint: 'Cross-multiplication of rows.'
          },
          {
            q: 'Which operator matches patterns like all cities starting with "Hy"?',
            opts: ['LIKE \'Hy%\'', 'EQUAL \'Hy*\'', 'CONTAINS \'Hy\'', 'MATCH \'Hy\''],
            ans: 'A',
            exp: 'LIKE with % wildcard matches any trailing characters.',
            hint: 'Standard SQL wildcard pattern operator.'
          },
          {
            q: 'Which keyword caps results to only the Top 5 products by revenue?',
            opts: ['MAX 5', 'LIMIT 5 (or TOP 5)', 'GROUP 5', 'FILTER 5'],
            ans: 'B',
            exp: 'Paired with ORDER BY revenue DESC, LIMIT 5 returns the top 5 rows.',
            hint: 'Limits result count.'
          },
          {
            q: 'How is a missing/unknown value tested in SQL?',
            opts: ['= NULL', '== ""', 'IS NULL', 'EQUALS EMPTY'],
            ans: 'C',
            exp: 'SQL uses IS NULL or IS NOT NULL because NULL never equals anything with =.',
            hint: 'Use IS...'
          },
          {
            q: 'What is a Foreign Key in an Orders table?',
            opts: ['An external password', 'A column (like customer_id) referencing the Primary Key in Customers', 'An unused column', 'A sorted index only'],
            ans: 'B',
            exp: 'Foreign keys enforce relational links between child records and parent tables.',
            hint: 'Links child row to parent row.'
          },
          {
            q: 'In SQL execution order, which clause runs BEFORE SELECT?',
            opts: ['ORDER BY', 'FROM and WHERE', 'LIMIT', 'OFFSET'],
            ans: 'B',
            exp: 'The engine loads FROM, filters WHERE, groups GROUP BY, and then evaluates SELECT projections.',
            hint: 'You cannot select columns before loading the table.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s2_acct_masterclass',
        title: 'Accounting Masterclass: Final Accounts & Adjustments',
        category: 'Finance & Accounting',
        description: 'Progress from Trial Balance to Trading A/c, Profit & Loss A/c, Balance Sheet, accruals, depreciation & closing stock.',
        iconName: 'BookOpen',
        tools: ['Excel / Accounting Worksheet'],
        whereUsed: ['Corporate Finance', 'Audit Preparation', 'SME Accounting', 'Management Reporting'],
        englishChannel: 'Accounting Stuff / Edspira',
        hindiChannel: 'Accounting Masterclass / Accounting Expert',
        searchTopic: 'Final Accounts with Adjustments Trading Profit Loss Balance Sheet Accounting Masterclass',
        lessonIds: ['bba_s2_am1', 'bba_s2_am2', 'bba_s2_am3'],
        lessonTitles: [
          'Trading A/c, Cost of Goods Sold (COGS) & Gross Profit',
          'Profit & Loss Account, Accruals & Depreciation Adjustments',
          'Classified Balance Sheet & Working Capital Interpretation'
        ],
        summaries: [
          'Separate direct manufacturing/purchase costs from indirect expenses to compute accurate Gross Profit.',
          'Record closing adjustments (outstanding expenses, prepaid rent, depreciation, bad debts) using matching principle.',
          'Assemble Assets, Liabilities, and Owner’s Equity into a balanced Statement of Financial Position.'
        ],
        concepts: [
          'Gross Profit = Net Sales − COGS (Opening Stock + Net Purchases + Direct Expenses − Closing Stock). It reveals core product profitability before office overhead.',
          'Under accrual accounting, adjustments have TWO effects: once on Income Statement (P&L) and once on Balance Sheet (Asset or Liability).',
          'Every asset on the Balance Sheet must be financed by either Liabilities (debt/payables) or Equity (capital + retained profit).'
        ],
        whyImportant: 'Managers cannot read a company P&L or evaluate branch profitability without understanding adjustments like accruals and depreciation.',
        codeOrFormula: [
          'COGS = Opening_Stock + Net_Purchases + Direct_Exp - Closing_Stock\nGross_Profit = Net_Sales - COGS',
          'Adjustment Rule (Dual Effect):\nOutstanding Salary ₹15,000 -> Add to Salary Exp (P&L) + Show as Current Liability (Balance Sheet)',
          'Balance Sheet Identity:\nNon_Current_Assets + Current_Assets == Equity + Non_Current_Liab + Current_Liab'
        ],
        keyTerms: [
          ['COGS', 'Direct cost of inventory sold during the accounting period.'],
          ['Accrual / Outstanding Expense', 'Expense incurred in this period but not yet paid in cash.'],
          ['Prepaid Expense', 'Cash paid in advance for future months (treated as a Current Asset).'],
          ['Depreciation', 'Systematic allocation of a fixed asset’s cost over its useful life.']
        ],
        branches: [
          ['Trading Account', ['Net Sales & Returns', 'COGS Formula', 'Gross Profit Margin']],
          ['Adjustments', ['Outstanding & Prepaid', 'Depreciation (SLM/WDV)', 'Bad Debt Provision']],
          ['Profit & Loss A/c', ['Operating Expenses', 'Non-Operating Items', 'Net Profit']],
          ['Balance Sheet', ['Fixed vs Current Assets', 'Current Liabilities', 'Equity Reconciliation']]
        ],
        realLife: [
          'Adjusting annual software subscription paid in October so only 6 months hit this financial year’s P&L.',
          'Computing Straight-Line Depreciation on a ₹1,20,000 office laptop setup over 3 years.',
          'Reviewing why a fast-growing store has high Gross Profit yet low Net Profit due to bloated rent and ad spend.'
        ],
        mistakes: [
          'Putting Closing Stock inside Trial Balance adjustments only once instead of both Trading Credit and Balance Sheet Current Asset.',
          'Treating Purchase of Machinery as an expense in Trading A/c instead of capitalizing on Balance Sheet.'
        ],
        practicalGoals: [
          'Compute COGS and Gross Profit % from an extract of purchases, freight inward, and closing inventory.',
          'Apply 4 year-end adjustments (Prepaid Insurance, Outstanding Wages, 10% Depreciation, Closing Stock) to a Trial Balance.',
          'Produce a complete Trading, P&L, and balanced Balance Sheet in Excel.'
        ],
        expectedOutputs: [
          'Accurate COGS and Gross Profit schedule.',
          'Adjustment journal table showing dual P&L and Balance Sheet impact.',
          'Balanced Final Accounts workbook with zero Assets − (Liabilities + Equity) difference.'
        ],
        quizzes: [
          {
            q: 'How is Closing Stock (given in adjustments outside Trial Balance) treated in Final Accounts?',
            opts: ['Only in Trading A/c Credit', 'Trading A/c Credit AND Balance Sheet Current Assets', 'P&L Debit only', 'Deducted from Capital'],
            ans: 'B',
            exp: 'Adjustments outside the Trial Balance affect two places: Trading A/c (reduces COGS) and Current Assets.',
            hint: 'Every outside adjustment has two effects.'
          },
          {
            q: 'Which item belongs in Trading A/c rather than Profit & Loss A/c?',
            opts: ['Office stationery', 'Salesman commission', 'Carriage Inward (freight on purchases)', 'Audit fees'],
            ans: 'C',
            exp: 'Carriage Inward brings inventory to the store/factory, so it is a Direct Expense in COGS.',
            hint: 'Direct cost of acquiring inventory.'
          },
          {
            q: 'A ₹90,000 machine has ₹10,000 scrap value and 4-year life under Straight-Line Method. Annual depreciation is:',
            opts: ['₹22,500', '₹20,000', '₹25,000', '₹10,000'],
            ans: 'B',
            exp: '(90,000 − 10,000) / 4 = 80,000 / 4 = ₹20,000 per year.',
            hint: '(Cost − Salvage) ÷ Useful Life.'
          },
          {
            q: 'Insurance paid for 12 months starting 1 Oct (financial year ends 31 Mar). What is the 6-month unused portion?',
            opts: ['Outstanding Expense (Liability)', 'Prepaid Expense (Current Asset)', 'Direct Revenue', 'Capital Loss'],
            ans: 'B',
            exp: 'Payment covering the next financial year is an asset called Prepaid Expense.',
            hint: 'Paid early for future benefit.'
          },
          {
            q: 'If Opening Stock = ₹40k, Purchases = ₹1.6L, Direct Exp = ₹20k, Closing Stock = ₹50k, what is COGS?',
            opts: ['₹2,20,000', '₹1,70,000', '₹2,70,000', '₹1,50,000'],
            ans: 'B',
            exp: '40,000 + 1,60,000 + 20,000 − 50,000 = ₹1,70,000.',
            hint: 'Open + Purchases + Direct − Close.'
          },
          {
            q: 'Where is Net Profit transferred at the close of the Profit & Loss Account?',
            opts: ['Deducted from Cash', 'Added to Owner’s Capital / Retained Earnings on Balance Sheet', 'Added to COGS', 'Credited to Rent'],
            ans: 'B',
            exp: 'Profits belong to owners and increase Equity on the Balance Sheet.',
            hint: 'Increases owner equity.'
          },
          {
            q: 'Electricity bill for March received in April is recorded on 31 March as:',
            opts: ['Prepaid Asset', 'Outstanding / Accrued Expense Liability', 'Drawing', 'Goodwill'],
            ans: 'B',
            exp: 'Expense belongs to March (matching principle) and remains unpaid at 31 March (Current Liability).',
            hint: 'Incurred now, paid later.'
          },
          {
            q: 'Which formula gives Gross Profit Margin %?',
            opts: ['Net Profit / Assets', 'Gross Profit / Net Sales × 100', 'COGS / Liabilities', 'Cash / Sales'],
            ans: 'B',
            exp: 'Gross Margin measures percentage of sales retained after direct product costs.',
            hint: 'Gross Profit relative to Sales.'
          },
          {
            q: 'Why does Depreciation reduce Profit even though no cash leaves the bank that year?',
            opts: ['It is a bank penalty', 'It matches the asset’s gradual wear-and-tear cost to the revenues it helps earn', 'It hides revenue', 'It increases inventory'],
            ans: 'B',
            exp: 'Matching principle allocates capital expenditure fairly across periods of usage.',
            hint: 'Non-cash matching allocation.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s2_digital_mkt',
        title: 'Digital Marketing & Social Media Analytics',
        category: 'Digital Marketing',
        description: 'Learn marketing funnels, SEO/SEM basics, Meta/Google Ads KPIs (CTR, CPC, CAC, ROAS), and content calendars.',
        iconName: 'Globe',
        tools: ['Google Analytics (GA4) Concepts', 'Excel Funnel Sheet', 'Canva / Meta Ads Manager'],
        whereUsed: ['D2C Brands', 'Marketing Agencies', 'Growth Startups', 'Retail Launches'],
        englishChannel: 'Simplilearn / Neil Patel',
        hindiChannel: 'WsCube Tech / Umar Tazkeer',
        searchTopic: 'Digital Marketing Funnel CAC ROAS SEO Tutorial',
        lessonIds: ['bba_s2_dm1', 'bba_s2_dm2', 'bba_s2_dm3'],
        lessonTitles: [
          'Marketing Funnels, Organic Content & On-Page SEO Basics',
          'Paid Campaigns & Performance Metrics (CTR, CPC, CAC, ROAS)',
          'Conversion Optimization & Monthly Marketing KPI Dashboards'
        ],
        summaries: [
          'Map Awareness -> Consideration -> Conversion -> Retention and structure keyword-targeted landing pages.',
          'Calculate Click-Through Rate, Cost Per Click, Customer Acquisition Cost, and Return on Ad Spend cleanly.',
          'Diagnose funnel drop-offs and allocate ad budget toward highest-ROAS channels.'
        ],
        concepts: [
          'Digital marketing succeeds by fixing the leakiest funnel stage: high clicks with zero purchases points to landing page or pricing friction, not weak ads.',
          'ROAS (Revenue / Ad Spend) measures top-line efficiency, while CAC vs LTV tells whether customer growth is truly profitable.',
          'On-page SEO pairs user search intent with clear H1/Title tags, fast mobile loading, and helpful answers—compounding free organic traffic over time.'
        ],
        whyImportant: 'Digital acquisition drives revenue at virtually every modern consumer and B2B company BBA graduates join.',
        codeOrFormula: [
          'CTR % = (Clicks / Impressions) * 100\nCPC = Ad_Spend / Clicks',
          'CAC = Total_Marketing_Spend / New_Customers\nROAS = Campaign_Revenue / Ad_Spend',
          'Funnel Conversion % = (Orders / Landing_Page_Visits) * 100'
        ],
        keyTerms: [
          ['ROAS', 'Revenue generated per ₹1 spent on paid ads (e.g., 4.0x ROAS = ₹4 revenue per ₹1 spend).'],
          ['CAC (Customer Acquisition Cost)', 'Total sales + ad cost divided by new customers acquired.'],
          ['CTR (Click-Through Rate)', 'Percentage of ad viewers who clicked through to the website.'],
          ['Search Intent', 'Whether a searcher wants info ("what is..."), comparison, or immediate purchase ("buy...").']
        ],
        branches: [
          ['Funnels & SEO', ['TOFU / MOFU / BOFU', 'Keyword Intent', 'Title & Meta Tags']],
          ['Paid Media Math', ['CPM & CPC', 'CTR Benchmarks', 'A/B Ad Creatives']],
          ['Unit Economics', ['CAC Calculation', 'ROAS vs Net Margin', 'LTV:CAC Ratio']],
          ['Campaign Analytics', ['UTM Tracking', 'Landing Drop-Offs', 'Budget Reallocation']]
        ],
        realLife: [
          'Comparing two Instagram Reels ads: Ad A gets cheap clicks (₹4 CPC, 0.5% conversion) vs Ad B (₹12 CPC, 4% conversion)—picking the true profit winner.',
          'Adding UTM tags (?utm_source=instagram&utm_campaign=diwali) to track exact sales from influencer posts.',
          'Diagnosing why a D2C skincare store’s ROAS dropped from 3.5x to 1.8x after landing page slowdown.'
        ],
        mistakes: [
          'Celebrating vanity "Likes" and "Impressions" while ignoring CAC and conversion profitability.',
          'Running paid ads without UTM parameters, making channel attribution impossible.'
        ],
        practicalGoals: [
          'Build a 2-week Awareness-to-Conversion content calendar with search keywords for a student brand.',
          'Compute CTR, CPC, Conversion Rate, CAC, and ROAS across 3 mock ad campaigns in Excel.',
          'Recommend which campaign to scale vs pause based on profitable ROAS thresholds.'
        ],
        expectedOutputs: [
          'Structured 14-day content calendar mapped to funnel stages.',
          'Excel Paid Campaign Scorecard comparing 3 channels.',
          'One-paragraph budget reallocation recommendation backed by CAC/ROAS.'
        ],
        quizzes: [
          {
            q: 'An ad receives 50,000 impressions and 1,000 clicks. What is the CTR?',
            opts: ['0.2%', '2.0%', '5.0%', '20%'],
            ans: 'B',
            exp: 'CTR = (1,000 / 50,000) × 100 = 2.0%.',
            hint: 'Clicks divided by Impressions.'
          },
          {
            q: 'If ₹20,000 in Google Ads generates ₹80,000 in revenue, what is ROAS?',
            opts: ['0.25x', '2.0x', '4.0x', '20x'],
            ans: 'C',
            exp: 'ROAS = 80,000 / 20,000 = 4.0x.',
            hint: 'Revenue ÷ Ad Spend.'
          },
          {
            q: 'Why can a 2.5x ROAS lose money for a brand with only 30% gross product margin?',
            opts: ['ROAS only counts net profit', 'Gross profit on ₹2.50 sales is ₹0.75, which is less than ₹1.00 spent on the ad', 'ROAS ignores clicks', 'Google Ads taxes revenue'],
            ans: 'B',
            exp: 'Break-even ROAS = 1 / Gross Margin % = 1 / 0.30 = 3.33x. Below 3.33x, ads burn cash.',
            hint: 'Compare gross margin rupees against ad spend.'
          },
          {
            q: 'What is the purpose of UTM parameters appended to campaign URLs?',
            opts: ['Speed up Wi-Fi', 'Identify exact traffic source, medium, and campaign in analytics', 'Hide website pages from Google', 'Increase image resolution'],
            ans: 'B',
            exp: 'UTM tags cleanly attribute sessions and conversions back to specific campaigns.',
            hint: 'Attribution tracking tags.'
          },
          {
            q: 'Which keyword shows strongest immediate purchase intent?',
            opts: ['History of running shoes', 'Best budget running shoes under 3000 buy online', 'How do shoes work', 'Marathon distance km'],
            ans: 'B',
            exp: 'Price filters + "buy online" signal bottom-of-funnel commercial intent.',
            hint: 'Transactional keywords.'
          },
          {
            q: 'If an ad has high CTR (4%) but almost 0% landing page purchases, where is the likely problem?',
            opts: ['Ad headline isn’t seen', 'Mismatch between ad promise and landing page price, trust, or checkout UX', 'Impressions too high', 'SEO backlinks'],
            ans: 'B',
            exp: 'Users clicked the ad willingly, so post-click landing experience or offer fit is failing.',
            hint: 'Post-click bottleneck.'
          },
          {
            q: 'What does CAC measure?',
            opts: ['Cost per click', 'Average total marketing cost to win one new paying customer', 'Total ad impressions', 'Cart abandonment'],
            ans: 'B',
            exp: 'CAC = Marketing Spend ÷ New Paying Customers.',
            hint: 'Acquisition cost per customer.'
          },
          {
            q: 'Which metric ratio generally indicates healthy sustainable growth in subscription/repeat businesses?',
            opts: ['LTV < CAC', 'LTV ≥ 3 × CAC', 'CTR = 0', 'CPC > LTV'],
            ans: 'B',
            exp: 'Customer Lifetime Value should comfortably exceed acquisition cost (commonly ~3x+).',
            hint: 'Lifetime value relative to acquisition cost.'
          },
          {
            q: 'Why optimize mobile page load speed before scaling paid social ads?',
            opts: ['Slow pages drop mobile shoppers before the pixel even fires', 'Desktop users prefer slow sites', 'Google charges less for slow pages', 'Slowness improves SEO'],
            ans: 'A',
            exp: 'Most social ad clicks occur on mobile data; 3+ second loads cause severe bounce rates.',
            hint: 'Mobile bounce impact.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s2_presentations',
        title: 'Executive Presentations & Data Storytelling',
        category: 'Communication',
        description: 'Design boardroom-ready PowerPoint/Google Slides decks using Pyramid Principle action titles and visual charts.',
        iconName: 'Layers',
        tools: ['PowerPoint / Google Slides', 'Excel Charts'],
        whereUsed: ['Management Consulting', 'Quarterly Business Reviews', 'Startup Pitching'],
        englishChannel: 'Firm Learning / Presentation Process',
        hindiChannel: 'SkillCourse / WsCube Tech',
        searchTopic: 'Executive Presentation Design Action Titles Consulting Slides',
        lessonIds: ['bba_s2_pr1', 'bba_s2_pr2', 'bba_s2_pr3'],
        lessonTitles: [
          'Action Titles & Pyramid Principle Slide Structuring',
          'Turning Spreadsheet Tables into Clear Visual Charts',
          'Executive Delivery, Pacing & Handling Tough Q&A'
        ],
        summaries: [
          'Replace generic titles ("Sales Data") with insight-led action titles ("West Zone drove 64% of Q3 growth").',
          'Remove chart junk, highlight one hero metric in accent color, and use appropriate chart types (Line/Bar/Waterfall).',
          'Deliver concise 5-minute presentations cleanly and handle executive pushback with evidence.'
        ],
        concepts: [
          'Consulting decks tell the entire story through slide headlines alone: if someone reads only the 8 action titles, they get your full recommendation.',
          'Visual hierarchy guides the eye: muted gray for context bars, one bold accent color for the key bar or callout number, zero 3D pie charts.',
          'Great presenters prepare backup Appendix slides with granular data so Q&A challenges are answered calmly with facts.'
        ],
        whyImportant: 'Even brilliant analysis gets ignored if presented on cluttered, text-heavy slides during reviews or placement competitions.',
        codeOrFormula: [
          'Action Title Formula:\n[Subject] + [Key Change/Comparison] + [So What / Business Implication]',
          'Chart Rule:\nTime Trend -> Line Chart | Category Rank -> Horizontal Bar | Bridge -> Waterfall | Share of >4 items -> Bar (not Pie)',
          '10-20-30 Hygiene:\nMax 1 insight per slide | Min 14pt body text | High contrast foreground/background'
        ],
        keyTerms: [
          ['Action Title', 'Full-sentence slide headline stating the main takeaway, not just a topic label.'],
          ['Pyramid Principle', 'Starting with the core recommendation followed by 3 supporting pillars.'],
          ['Chart Junk', 'Unnecessary 3D tilt, heavy gridlines, legends, or repeating axis clutter that distracts from insight.'],
          ['Pre-Attentive Highlighting', 'Using one bold accent color against neutral gray so the key data pops instantly.']
        ],
        branches: [
          ['Storyline Logic', ['SCQA Opening', 'Pyramid Principle', 'Action Headlines']],
          ['Visual Layout', ['1 Message / Slide', 'Grid & Whitespace', 'Callout KPI Cards']],
          ['Data Charts', ['Highlight Color Rule', 'Direct Data Labels', 'No 3D Pie Charts']],
          ['Delivery & Q&A', ['60-Second Hook', 'Appendix Backup', 'Composed Pushback']]
        ],
        realLife: [
          'Turning a 12-row college placement survey table into a clean horizontal bar chart highlighting top hiring sectors.',
          'Structuring a 6-slide internship capstone deck that busy mentors can grasp in 3 minutes.',
          'Presenting a cost-saving recommendation backed by 2 appendix sensitivity tables for CFO-style questions.'
        ],
        mistakes: [
          'Pasting tiny raw Excel screenshots with 10 columns onto a slide nobody can read.',
          'Reading bullet-by-bullet word-for-word off the screen.'
        ],
        practicalGoals: [
          'Rewrite 5 generic slide titles into insight-rich Action Titles.',
          'Redesign a cluttered table into a clean highlighted bar chart with direct data labels.',
          'Assemble a 5-slide structured business recommendation deck with 1 appendix slide.'
        ],
        expectedOutputs: [
          'Before/After list of 5 crisp Action Titles.',
          'Clean decluttered chart exported cleanly at high resolution.',
          '5-slide PDF/Slides deck ready for 4-minute executive delivery.'
        ],
        quizzes: [
          {
            q: 'Which is an effective executive Action Title for a slide?',
            opts: ['Q3 Revenue', 'Chart 2: Regional Numbers', 'West Region drove 62% of Q3 growth, offsetting South supply delays', 'Data Analysis Summary'],
            ans: 'C',
            exp: 'Action titles state the key takeaway and business implication directly.',
            hint: 'Complete insight sentence.'
          },
          {
            q: 'What is the cleanest way to label values on a 5-bar comparison chart?',
            opts: ['Put values directly above bars and remove redundant Y-axis gridlines', 'Use 3D pie slices with tiny legend', 'Add 20 horizontal gridlines', 'Print raw Excel table beside it'],
            ans: 'A',
            exp: 'Direct data labels allow instant reading without eye-bouncing back to an axis.',
            hint: 'Reduce eye travel and chart junk.'
          },
          {
            q: 'Which chart best shows a revenue trend across 12 consecutive months?',
            opts: ['Pie chart', 'Line chart', 'Radar spider chart', 'Stacked Venn'],
            ans: 'B',
            exp: 'Line charts naturally convey continuous time-series trends.',
            hint: 'Time series flow.'
          },
          {
            q: 'Why highlight just ONE bar in maroon/amber while keeping the rest slate gray?',
            opts: ['Runs faster', 'Draws executive attention immediately to the key outlier or winner', 'Saves projector battery', 'Hides negative data'],
            ans: 'B',
            exp: 'Strategic contrast guides attention in under 2 seconds.',
            hint: 'Visual hierarchy.'
          },
          {
            q: 'What is the Pyramid Principle in executive decks?',
            opts: ['Building 3D triangles', 'Leading with the answer/recommendation first, then supporting arguments', 'Putting conclusions on the final slide only', 'Using tiny footnotes'],
            ans: 'B',
            exp: 'Top-down communication respects executive time before diving into supporting proof.',
            hint: 'Answer first.'
          },
          {
            q: 'Where should detailed backup calculations that don’t fit cleanly on main slides go?',
            opts: ['Squeezed in 7pt font on Slide 2', 'Deleted permanently', 'In clearly indexed Appendix slides', 'Read aloud slowly'],
            ans: 'C',
            exp: 'Appendix slides keep main narrative crisp while equipping you for deep Q&A.',
            hint: 'Back of the deck.'
          },
          {
            q: 'What is the minimum readable font size for body text on projected presentation slides?',
            opts: ['8pt', '10pt', '14pt–16pt+', '6pt'],
            ans: 'C',
            exp: '14pt+ ensures back-row visibility and prevents cramming paragraphs onto slides.',
            hint: 'Readable across a room.'
          },
          {
            q: 'If comparing exact market shares across 9 competitors, why is a sorted horizontal bar chart better than a pie chart?',
            opts: ['Humans compare bar lengths far more accurately than thin pie angles', 'Pie charts only hold 2 items', 'Bars don’t need numbers', 'Pie charts are banned in Excel'],
            ans: 'A',
            exp: 'Human perception judges aligned lengths effortlessly compared to subtle slice angles.',
            hint: 'Visual accuracy of length vs angle.'
          },
          {
            q: 'What does SCQA stand for when opening a consulting presentation?',
            opts: ['Sales, Cost, Quality, Audit', 'Situation, Complication, Question, Answer', 'Strategy, Code, Query, App', 'Stock, Cash, Quick, Asset'],
            ans: 'B',
            exp: 'SCQA sets shared context before delivering your core recommendation.',
            hint: 'Narrative opening framework.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s2_ai_workflows',
        title: 'Prompt Engineering & AI Productivity Workflows',
        category: 'AI Literacy',
        description: 'Build chained multi-step AI workflows for competitor research, Excel formula debugging, and SOP generation.',
        iconName: 'Sparkles',
        tools: ['Gemini / ChatGPT', 'Notion / Google Workspace'],
        whereUsed: ['Operations', 'Business Development', 'Product Management', 'Research'],
        englishChannel: 'Liam Ottley / Jeff Su',
        hindiChannel: 'CodeWithHarry / WsCube Tech',
        searchTopic: 'AI Productivity Workflows Business Students Prompt Chaining',
        lessonIds: ['bba_s2_aw1', 'bba_s2_aw2', 'bba_s2_aw3'],
        lessonTitles: [
          'Prompt Chaining & Multi-Step Research Synthesis',
          'AI Co-Pilot for Spreadsheet Formulas & Data Cleaning',
          'Building Custom Business Templates & Standard Operating Procedures'
        ],
        summaries: [
          'Break big projects into chained AI prompts (Outline -> Critique -> Refine -> Format) instead of one bloated prompt.',
          'Describe business logic in plain English to generate, explain, and debug Excel SUMIFS/INDEX-MATCH formulas.',
          'Package repeatable prompts for onboarding guides, RFP responses, and customer FAQ libraries.'
        ],
        concepts: [
          'Prompt chaining splits complex work into verified stages: first extract facts from raw text, second spot contradictions, third format for leadership.',
          'Using AI as a formula debugger saves hours—paste your broken formula plus sample headers (never private values) to locate missing parentheses or logic flaws.',
          'Reusable team prompt libraries standardize output quality across marketing, HR, and operations interns.'
        ],
        whyImportant: 'Moves students from casual chatbot usage to systematic productivity multipliers valued by lean startups and corporate teams.',
        codeOrFormula: [
          'Step 1: "Extract top 5 customer pain points from these anonymized reviews."\nStep 2: "Rank by frequency and map each to product vs delivery."',
          'Formula Prompt:\n"Sheet Orders has Date(A), City(B), Net(D). Write SUMIFS for Pune orders >= 5000 in Q1."',
          'SOP Prompt:\n"Convert these 8 bullet notes into a New-Intern Onboarding Checklist with Verification Steps."'
        ],
        keyTerms: [
          ['Prompt Chaining', 'Feeding verified output of Step 1 cleanly into Step 2 for deeper precision.'],
          ['Structured Output (JSON/Table)', 'Forcing AI responses into columns or bullet schemas ready for Slides/Sheets.'],
          ['Self-Critique Prompt', 'Asking the model to list 3 weaknesses or missing assumptions in its own draft.'],
          ['SOP (Standard Operating Procedure)', 'Repeatable step-by-step playbook ensuring consistent team execution.']
        ],
        branches: [
          ['Chained Workflows', ['Decompose Tasks', 'Extract -> Analyze', 'Critique Loop']],
          ['Spreadsheet Co-Pilot', ['Describe Columns', 'Generate Formulas', 'Debug Errors']],
          ['Document Automation', ['SOP Playbooks', 'FAQ Matrices', 'Drafting Templates']],
          ['Quality Gates', ['Source Citation Rule', 'Anonymized Inputs', 'Human Sign-Off']]
        ],
        realLife: [
          'Analyzing 50 anonymized app store reviews in 5 minutes to brief a product team.',
          'Generating and testing a tricky nested IF/XLOOKUP Excel bonus rule in 30 seconds.',
          'Turning messy Zoom notes into a clean Store Opening Checklist SOP.'
        ],
        mistakes: [
          'Asking AI to complete a 10-part strategy project in a single ambiguous sentence.',
          'Applying an AI-suggested Excel formula without testing edge cases like blank cells or zeros.'
        ],
        practicalGoals: [
          'Execute a 3-step chained prompt turning raw customer feedback into prioritized fixes.',
          'Use AI to write and explain an Excel formula handling multi-tier shipping rates, then test on 5 cases.',
          'Build a reusable 1-page SOP prompt + output for monthly vendor onboarding.'
        ],
        expectedOutputs: [
          '3-stage prompt log showing progressive refinement and critique.',
          'Tested working Excel formula verified against manual hand-calculations.',
          'Polished Intern/Vendor Onboarding SOP ready for team sharing.'
        ],
        quizzes: [
          {
            q: 'Why is Prompt Chaining better than asking for a full 10-section report in one prompt?',
            opts: ['Uses more electricity', 'Each intermediate step stays focused and lets you verify facts before moving on', 'Avoids typing headers', 'Forces shorter fonts'],
            ans: 'B',
            exp: 'Breaking work into focused steps yields sharper reasoning and catches errors early.',
            hint: 'Quality control between stages.'
          },
          {
            q: 'What details should you give an AI assistant when asking it to write an Excel formula?',
            opts: ['File password', 'Exact column letters, sheet names, sample inputs, and desired output', 'Only the file size', 'Your laptop model'],
            ans: 'B',
            exp: 'Column layout and expected behavior enable accurate, copy-ready syntax.',
            hint: 'Give schema and expected example.'
          },
          {
            q: 'What does a "Self-Critique" prompt step accomplish?',
            opts: ['Deletes your work', 'Surfaces logical gaps, missing assumptions, and weak arguments for you to fix', 'Translates to Latin', 'Changes chart colors'],
            ans: 'B',
            exp: 'Prompting for blind spots acts like a first-pass peer review.',
            hint: 'Finds flaws before your boss does.'
          },
          {
            q: 'After AI generates an Excel formula, what must you always run?',
            opts: ['Test edge cases (zeros, blanks, boundary thresholds) manually', 'Publish immediately', 'Disable backups', 'Rename sheet'],
            ans: 'A',
            exp: 'Edge-case testing verifies formula logic doesn’t silently miscalculate.',
            hint: 'Verify boundary behavior.'
          },
          {
            q: 'Which output format constraint makes AI research easiest to paste into Excel?',
            opts: ['Poetic prose', 'Markdown table / CSV columns with exact header names', 'All caps paragraph', 'Voice memo'],
            ans: 'B',
            exp: 'Tabular/CSV output pastes cleanly into columns without manual reformatting.',
            hint: 'Structured rows and columns.'
          },
          {
            q: 'What is the goal of an internal team Prompt Library?',
            opts: ['Replace all employees', 'Ensure consistent, fast, policy-compliant outputs across teammates', 'Store passwords', 'Block internet'],
            ans: 'B',
            exp: 'Standardized, tested prompts help every team member save time safely.',
            hint: 'Repeatable team quality.'
          },
          {
            q: 'When summarizing competitor pricing pages, how do you prevent AI guessing?',
            opts: ['Paste the verified pricing text directly and restrict AI to summarize only provided text', 'Ask from memory only', 'Remove currency symbols', 'Use temperature = 1.0'],
            ans: 'A',
            exp: 'Grounding the prompt with actual source text prevents fabricated prices.',
            hint: 'Ground with primary text.'
          },
          {
            q: 'What is an SOP in business operations?',
            opts: ['Sales Order Price', 'Standard Operating Procedure documenting repeatable step-by-step execution', 'Single Output Prompt', 'Stock Option Plan'],
            ans: 'B',
            exp: 'SOPs keep recurring workflows reliable regardless of who executes them.',
            hint: 'Standardized operational steps.'
          },
          {
            q: 'Which information should NEVER appear in a reusable public prompt example?',
            opts: ['Column structure', 'Tone instructions', 'Real customer phone numbers or proprietary revenue figures', 'Formatting rules'],
            ans: 'C',
            exp: 'Always use synthetic placeholders rather than real confidential data.',
            hint: 'Protect real customer/company data.'
          }
        ]
      })
    ]
  },
  {
    semesterNumber: 3,
    semesterLabel: 'Semester 3',
    subtitle: 'Business Intelligence, Tally Prime & GST Compliance + Accounting Expert (Tally placed exclusively in Sem 3)',
    modules: [
      buildCompactCourse({
        id: 'deg_bbacom_y2_pbi',
        title: 'Power BI',
        category: 'Business Intelligence',
        description: 'Restored Year 2 course expanded: Power Query ETL cleaning, Star Schema modeling, DAX measures & interactive dashboards.',
        iconName: 'BarChart3',
        tools: ['Microsoft Power BI Desktop', 'Power Query'],
        whereUsed: ['Executive BI Reporting', 'Retail Sales Analytics', 'Supply Chain KPIs'],
        englishChannel: 'Chandoo / Guy in a Cube',
        hindiChannel: 'Codebasics / The Coding Box',
        searchTopic: 'Power BI Tutorial Power Query DAX Dashboard',
        lessonIds: ['deg_bbacom_y2_pbi1', 'deg_bbacom_y2_pbi2', 'deg_bbacom_y2_pbi3'],
        lessonTitles: [
          'Power Query ETL Cleaning & Automated Data Prep',
          'Data Modeling (Star Schema) & Core DAX Measures',
          'Executive KPI Dashboards, Slicers & Visual Storytelling'
        ],
        summaries: [
          'Connect CSV/Excel folders, clean messy columns in Power Query, and record repeatable transformation steps.',
          'Link Fact Sales to Dimension Date/Product tables via 1-to-many relationships and write SUM/CALCULATE DAX measures.',
          'Design interactive executive dashboards with KPI cards, trend lines, map visuals, and cross-filtering.'
        ],
        concepts: [
          'Power Query records every cleanup click (remove blanks, split column, change type) as an M-script pipeline—so refreshing next month’s file takes 1 click.',
          'Star Schema separates Fact tables (transactions) from Dimension tables (Customers, Products, Calendar) for fast, accurate filtering.',
          'DAX Measures calculate dynamically based on active dashboard filters rather than bloating table storage like calculated columns.'
        ],
        whyImportant: 'Power BI is the #1 BI visualization tool requested across corporate analyst and finance internships.',
        codeOrFormula: [
          'Total Revenue = SUM(FactSales[NetAmount])\nTotal Orders = DISTINCTCOUNT(FactSales[OrderID])',
          'YoY Revenue = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(DimDate[Date]))\nProfit Margin % = DIVIDE([Total Profit], [Total Revenue], 0)',
          'Star Schema:\nDimProduct (1) ---> (*) FactSales (*) <--- (1) DimDate'
        ],
        keyTerms: [
          ['Power Query (ETL)', 'Extract, Transform, and Load engine that cleans data before it enters the model.'],
          ['Star Schema', 'Central Fact transaction table connected via 1-to-many links to lookup Dimension tables.'],
          ['DAX Measure', 'Dynamic formula evaluated at runtime inside visuals according to active filters/slicers.'],
          ['DIVIDE()', 'Safe DAX division function returning 0 or blank cleanly instead of Infinity on divide-by-zero.']
        ],
        branches: [
          ['Power Query ETL', ['Trim & Split Columns', 'Unpivot Cross-Tabs', 'Applied Steps Log']],
          ['Data Modeling', ['Fact vs Dimension', '1-to-Many Cardinality', 'Dedicated Calendar Table']],
          ['DAX Essentials', ['SUM vs SUMX', 'DIVIDE Safety', 'CALCULATE Filter Context']],
          ['Dashboard UX', ['KPI Header Cards', 'Cross-Filtering', 'Color & Hierarchy']]
        ],
        realLife: [
          'Unpivoting 12 monthly columns (Jan–Dec) into a clean Date + Sales structure in Power Query.',
          'Tracking branch profit margins dynamically as regional managers click city slicers.',
          'Comparing Current Year vs Prior Year revenue cleanly with a linked DimDate table.'
        ],
        mistakes: [
          'Connecting two large Fact tables directly in many-to-many links instead of using Dimension lookup tables.',
          'Using / instead of DIVIDE(), causing visual crashes when a product has zero sales.'
        ],
        practicalGoals: [
          'Clean a sample sales CSV in Power Query (fix data types, split City-State, unpivot monthly columns).',
          'Build a 3-table Star Schema (Sales, Products, Date) and write 3 DAX measures (Revenue, Profit Margin %, Orders).',
          'Assemble a clean 1-page Sales Dashboard with 3 KPI cards, Region bar chart, Monthly trend, and Year slicer.'
        ],
        expectedOutputs: [
          'Clean Power Query Applied Steps log with correct Decimal/Date types.',
          'Model view displaying clean 1-to-many relationships without ambiguous arrows.',
          'Interactive Power BI report responding smoothly to every slicer click.'
        ],
        quizzes: [
          {
            q: 'Which Power BI component records repeatable cleaning steps when importing new monthly CSVs?',
            opts: ['Report Canvas', 'Power Query Editor', 'Bookmark Pane', 'Word Export'],
            ans: 'B',
            exp: 'Power Query logs every transformation step and replays it automatically on Refresh.',
            hint: 'The ETL data-prep window.'
          },
          {
            q: 'In a Star Schema, what kind of table holds individual sales transactions?',
            opts: ['Dimension table', 'Fact table', 'Header table', 'Pivot table'],
            ans: 'B',
            exp: 'Fact tables store measurable transactional events; Dimension tables hold descriptive attributes.',
            hint: 'Events & measurements.'
          },
          {
            q: 'Why is DIVIDE([Profit], [Sales], 0) preferred over [Profit] / [Sales] in DAX?',
            opts: ['Shorter to type', 'Safely returns 0 instead of Infinity/NaN if Sales is zero', 'Changes font color', 'Skips filters'],
            ans: 'B',
            exp: 'DIVIDE gracefully handles zero denominators without breaking visuals.',
            hint: 'Safe zero division.'
          },
          {
            q: 'What does Power Query "Unpivot Columns" solve?',
            opts: ['Deletes totals', 'Converts wide monthly columns (Jan, Feb, Mar...) into clean Attribute/Value rows', 'Merges sheets', 'Applies bold font'],
            ans: 'B',
            exp: 'Unpivoting normalizes cross-tab spreadsheets into analysis-ready tall tables.',
            hint: 'Fixes wide month columns.'
          },
          {
            q: 'Which DAX function modifies filter context—such as computing South-only revenue inside a total card?',
            opts: ['CONCATENATE', 'CALCULATE', 'LEFT', 'TODAY'],
            ans: 'B',
            exp: 'CALCULATE is DAX’s core engine for evaluating an expression under modified filters.',
            hint: 'Most important DAX filter-modifier.'
          },
          {
            q: 'Why create a dedicated DimDate (Calendar) table in Power BI?',
            opts: ['Looks pretty', 'Enables reliable Time Intelligence like SAMEPERIODLASTYEAR and YTD', 'Stores images', 'Replaces Fact tables'],
            ans: 'B',
            exp: 'Power BI Time Intelligence functions require a continuous calendar date table.',
            hint: 'Time intelligence requirement.'
          },
          {
            q: 'Why prefer DAX Measures over Calculated Columns for ratios like Profit Margin %?',
            opts: ['Measures calculate dynamically at the current visual aggregation level and save RAM', 'Calculated columns cannot multiply', 'Measures hide data', 'Measures only work in Excel'],
            ans: 'A',
            exp: 'Ratios must be summed first then divided (SUM(Profit)/SUM(Sales)), not averaged row-by-row.',
            hint: 'Correct ratio aggregation + memory.'
          },
          {
            q: 'What is the ideal cardinality between DimProduct and FactSales?',
            opts: ['Many-to-Many', 'One-to-Many (1 on DimProduct, * on FactSales)', 'Zero-to-Zero', 'Unlinked'],
            ans: 'B',
            exp: 'Each product exists once in DimProduct and appears many times in FactSales.',
            hint: 'Unique product IDs -> multiple orders.'
          },
          {
            q: 'Where should KPI summary cards sit on an executive Power BI report?',
            opts: ['Hidden on page 5', 'Top banner where readers scan headline metrics first', 'Bottom right corner in 6pt font', 'Inside tooltips only'],
            ans: 'B',
            exp: 'Top-left / top banner follows natural F/Z reading flow for immediate insight.',
            hint: 'Top-down visual hierarchy.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bbacom_y2_tally',
        title: 'Tally Prime',
        category: 'Finance & Accounting',
        description: 'Restored Year 2 course placed cleanly in Semester 3: Company creation, Ledgers, Voucher entry, Inventory & GST billing.',
        iconName: 'BookOpen',
        tools: ['Tally Prime (Educational Mode)'],
        whereUsed: ['SME Accounting', 'CA Offices', 'Wholesale & Retail Billing', 'Audit Prep'],
        englishChannel: 'Tally Solutions Official / Accounting Stuff',
        hindiChannel: 'Accounting Masterclass / Tally Prime Tutorial',
        searchTopic: 'Tally Prime Full Course Company Creation Vouchers GST',
        lessonIds: ['deg_bbacom_y2_tal1', 'deg_bbacom_y2_tal2', 'deg_bbacom_y2_tal3'],
        lessonTitles: [
          'Company Creation, Ledger Groups & Voucher Shortcuts (F4–F9)',
          'Inventory Masters (Stock Groups, Units) & GST Invoice Entry',
          'Day Book Verification, Balance Sheet & GSTR Reports in Tally'
        ],
        summaries: [
          'Set up a firm in Tally Prime, map ledgers under primary groups, and enter Contra, Payment, Receipt, Sales & Purchase vouchers.',
          'Configure Stock Items, Units of Measure (Nos/Kg), GST rates, and generate compliant tax invoices.',
          'Review Day Book, Trial Balance, P&L, and spot uncertain GST transactions before exporting.'
        ],
        concepts: [
          'Tally Prime automates ledger posting and Financial Statements immediately as vouchers are saved—provided every ledger sits under the right Tally Group (e.g., Sundry Debtors vs Current Liabilities).',
          'Function keys speed data entry dramatically: F4 Contra, F5 Payment, F6 Receipt, F7 Journal, F8 Sales, F9 Purchase.',
          'Enabling Inventory + GST at Company F11 Features lets one F8 Sales invoice update Stock Quantities, Customer Balance, Output GST, and P&L together.'
        ],
        whyImportant: 'Tally Prime remains India’s most widely used SME accounting ERP; hands-on fluency unlocks immediate accounting and operations internships.',
        codeOrFormula: [
          'Key Tally Voucher Shortcuts:\nF4: Contra (Cash <-> Bank) | F5: Payment | F6: Receipt\nF7: Journal | F8: Sales | F9: Purchase',
          'GST Rule in Tally:\nSame State Customer -> CGST + SGST\nOther State Customer -> IGST',
          'Navigation:\nGateway of Tally -> Display More Reports -> Statutory Reports -> GST Reports -> GSTR-1 / GSTR-3B'
        ],
        keyTerms: [
          ['F11 Features', 'Control panel enabling Inventory, GST, TDS, and Cost Centres per company.'],
          ['Sundry Debtors & Creditors', 'Tally ledger groups tracking Credit Customers (receivables) and Suppliers (payables).'],
          ['Contra Voucher (F4)', 'Cash deposits into bank, bank withdrawals, or transfers between your own bank accounts.'],
          ['Uncertain Transactions', 'Tally GST report flagging invoices missing HSN codes or state mismatch before filing.']
        ],
        branches: [
          ['Company & Ledgers', ['F11 Configuration', '28 Predefined Groups', 'Opening Balances']],
          ['Voucher Entry', ['F4 Contra / F5 Pay / F6 Rec', 'F7 Journal', 'F8 Sales / F9 Purchase']],
          ['Inventory + GST', ['Units & Stock Items', 'HSN & Tax Slabs', 'CGST/SGST vs IGST']],
          ['Reports & Audit', ['Day Book Review', 'Stock Summary', 'P&L & Balance Sheet']]
        ],
        realLife: [
          'Recording cash deposited into HDFC Bank correctly under F4 Contra rather than F5 Payment.',
          'Issuing an intra-state F8 Sales GST invoice with automatic 9% CGST + 9% SGST calculation.',
          'Clearing "Mismatch in Tax Amount" flags inside Tally’s GSTR-1 Uncertain Transactions panel.'
        ],
        mistakes: [
          'Recording bank-to-cash withdrawal under Payment (F5) instead of Contra (F4).',
          'Putting Customer State incorrectly on Ledger Master, causing CGST/SGST instead of IGST.'
        ],
        practicalGoals: [
          'Create a practice company in Tally Educational Mode and set up Capital, Bank, Supplier, Customer, and Sales/Purchase ledgers.',
          'Pass 6 vouchers (Capital Receipt, Bank Deposit Contra, Purchase with GST, Sales with GST, Rent Payment, Adjustment Journal).',
          'Inspect Day Book, Stock Summary, and P&L / Balance Sheet outputs.'
        ],
        expectedOutputs: [
          'Clean Chart of Accounts mapped under accurate Tally Groups.',
          '6 saved vouchers with GST ledger auto-calculation.',
          'Verified Trial Balance, Stock Summary, and GSTR-1 summary with zero uncertain errors.'
        ],
        quizzes: [
          {
            q: 'Which Tally Prime shortcut key records depositing ₹30,000 cash into the business bank account?',
            opts: ['F5 Payment', 'F4 Contra', 'F8 Sales', 'F9 Purchase'],
            ans: 'B',
            exp: 'F4 Contra handles internal Cash-Bank and Bank-Bank fund movements.',
            hint: 'Cash <-> Bank internal transfer.'
          },
          {
            q: 'A supplier ledger from whom you buy goods on credit belongs under which Tally Group?',
            opts: ['Sundry Debtors', 'Sundry Creditors', 'Indirect Incomes', 'Fixed Assets'],
            ans: 'B',
            exp: 'Credit suppliers to whom money is owed are grouped under Sundry Creditors.',
            hint: 'Payables group.'
          },
          {
            q: 'Which shortcut opens Sales Voucher entry in Tally Prime?',
            opts: ['F6', 'F7', 'F8', 'F9'],
            ans: 'C',
            exp: 'F8 is Sales and F9 is Purchase.',
            hint: 'Comes right before F9 Purchase.'
          },
          {
            q: 'Where do you activate GST and Inventory tracking for a newly created Tally company?',
            opts: ['F11 Features', 'Ctrl+P Print', 'F4 Contra', 'Calculator Pane'],
            ans: 'A',
            exp: 'F11 Company Features toggles GST, TDS, and Inventory modules.',
            hint: 'Company Features menu.'
          },
          {
            q: 'If your company is in Telangana and you sell goods to a buyer in Karnataka, Tally applies:',
            opts: ['CGST + SGST', 'IGST only', 'No tax allowed', 'TDS only'],
            ans: 'B',
            exp: 'Inter-state supply attracts Integrated GST (IGST).',
            hint: 'Inter-state = Integrated tax.'
          },
          {
            q: 'What does Tally’s "Uncertain Transactions" bucket in GST Reports alert you to?',
            opts: ['High profits', 'Missing HSN codes, wrong GSTIN format, or state/tax mismatches needing correction', 'Expired passwords', 'Duplicate companies'],
            ans: 'B',
            exp: 'Tally isolates statutory anomalies so you fix them before generating GSTR returns.',
            hint: 'Compliance data quality warnings.'
          },
          {
            q: 'Why does Tally Prime Educational Mode limit voucher dates to the 1st, 2nd, or 31st of months?',
            opts: ['Software bug', 'Intentional licensing restriction for free student practice', 'GST law forbids mid-month', 'Keyboard error'],
            ans: 'B',
            exp: 'Educational Mode is free for students with date entry restricted to 1st, 2nd, and 31st.',
            hint: 'Free practice mode design.'
          },
          {
            q: 'Which report displays all vouchers entered on a specific date for quick daily review?',
            opts: ['Day Book', 'Ratio Analysis', 'Cash Flow Projection', 'Payroll Sheet'],
            ans: 'A',
            exp: 'Day Book lists every chronological voucher for the selected date range.',
            hint: 'Daily transaction log.'
          },
          {
            q: 'What does F7 Journal Voucher handle in Tally when Invoice mode is off?',
            opts: ['Cash sales', 'Non-cash adjustments like Depreciation, Prepaid, or Bad Debts', 'Bank deposits', 'Stock counts'],
            ans: 'B',
            exp: 'F7 Journal handles non-cash adjustment entries.',
            hint: 'Adjustment entries.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bbacom_y2_gst',
        title: 'GST Fundamentals',
        category: 'Taxation & Compliance',
        description: 'Restored Year 2 course placed alongside Tally in Semester 3: CGST/SGST/IGST, Input Tax Credit (ITC) & GSTR filing flow.',
        iconName: 'FileText',
        tools: ['Excel GST Calculator', 'GST Portal Concepts'],
        whereUsed: ['Tax Consulting', 'Finance & Billing', 'Supply Chain Compliance'],
        englishChannel: 'ClearTax / CA Rachana Ranade',
        hindiChannel: 'Accounting Masterclass / CA Final / ClearTax Hindi',
        searchTopic: 'GST Fundamentals Input Tax Credit GSTR1 GSTR3B Calculation',
        lessonIds: ['deg_bbacom_y2_gst1', 'deg_bbacom_y2_gst2', 'deg_bbacom_y2_gst3'],
        lessonTitles: [
          'GST Architecture, Slabs & Intra-State vs Inter-State Supply',
          'Input Tax Credit (ITC) Set-Off Rules & Blocked Credits',
          'GSTR-1, GSTR-2B Reconciliation & Monthly Net Tax Liability'
        ],
        summaries: [
          'Determine Place of Supply, select CGST+SGST vs IGST, and verify HSN/SAC tax slabs (0%, 5%, 12%, 18%, 28%).',
          'Calculate Output GST minus eligible Input Tax Credit (ITC) following statutory set-off order and Section 17(5) blocks.',
          'Understand GSTR-1 sales reporting, GSTR-2B auto-drafted vendor matching, and GSTR-3B net cash payable.'
        ],
        concepts: [
          'GST is a destination-based consumption tax. Crucially, businesses do not pay GST on total sales blindly—they subtract GST already paid on business inputs (Input Tax Credit).',
          'ITC set-off order requires exhausting IGST credit completely first (against IGST, then CGST/SGST) before using CGST and SGST credits.',
          'Matching purchase invoices against GSTR-2B prevents losing ITC when a supplier fails to file their GSTR-1.'
        ],
        whyImportant: 'Every commerce and management graduate entering billing, procurement, or accounts needs fluency in GST invoicing and ITC compliance.',
        codeOrFormula: [
          'Net GST Payable = Output_GST - Eligible_Input_Tax_Credit (ITC)',
          'Example (18% Intra-State):\nPurchase ₹50,000 -> Input CGST ₹4,500 + SGST ₹4,500\nSale ₹80,000 -> Output CGST ₹7,200 + SGST ₹7,200\nNet Cash Paid = ₹2,700 CGST + ₹2,700 SGST',
          'Filing Calendar:\nGSTR-1 (Outward Sales) -> GSTR-2B (Auto ITC Check) -> GSTR-3B (Tax Payment)'
        ],
        keyTerms: [
          ['Input Tax Credit (ITC)', 'Credit claimed for GST already paid on business purchases/inputs.'],
          ['Place of Supply', 'Location rule determining whether CGST+SGST or IGST applies.'],
          ['HSN / SAC Codes', 'Standardized numerical classification codes for Goods (HSN) and Services (SAC).'],
          ['GSTR-2B Reconciliation', 'Matching your purchase register against supplier-uploaded invoices to claim valid ITC.']
        ],
        branches: [
          ['Tax Structure', ['CGST + SGST (Intra)', 'IGST (Inter-State)', 'GST Slabs & HSN/SAC']],
          ['ITC Mechanics', ['Eligibility Conditions', 'Set-Off Priority Order', 'Blocked Credits (17(5))']],
          ['Invoicing Rules', ['Tax Invoice vs Bill of Supply', 'E-Way Bill Threshold', 'Credit/Debit Notes']],
          ['Return Workflow', ['GSTR-1 Sales', 'GSTR-2B Auto ITC', 'GSTR-3B Net Payment']]
        ],
        realLife: [
          'Calculating net cash GST payable for a wholesale electronics dealer buying at ₹1,00,000 and selling at ₹1,40,000.',
          'Flagging why GST paid on personal employee club membership or blocked motor vehicles cannot be claimed as ITC.',
          'Holding payment on a vendor invoice until it reflects cleanly in monthly GSTR-2B.'
        ],
        mistakes: [
          'Using CGST ITC to pay SGST liability (cross-utilization between CGST and SGST is prohibited).',
          'Claiming ITC without verifying valid tax invoice possession and supplier filing in GSTR-2B.'
        ],
        practicalGoals: [
          'Classify 6 sample invoices as Intra-State (CGST+SGST) or Inter-State (IGST) based on supplier & buyer states.',
          'Build an Excel GST ITC Set-Off Calculator handling IGST, CGST, and SGST buckets.',
          'Reconcile a 6-invoice Purchase Register against a mock GSTR-2B table to flag missing vendor filings.'
        ],
        expectedOutputs: [
          'Invoice tax-type classification table with exact tax splits.',
          'Automated Excel ITC Set-Off & Net Cash Payable sheet.',
          'Vendor Reconciliation Exception report listing matched vs unmatched ITC.'
        ],
        quizzes: [
          {
            q: 'A Pune business sells ₹1,00,000 services (18% GST) to a client in Nagpur (both Maharashtra). Which taxes apply?',
            opts: ['18% IGST', '9% CGST + 9% SGST', '18% CGST only', '0% Exempt'],
            ans: 'B',
            exp: 'Both locations are in Maharashtra (intra-state), so GST splits equally into CGST and SGST.',
            hint: 'Same state = Central + State.'
          },
          {
            q: 'Can CGST Input Tax Credit be used to pay SGST Output liability?',
            opts: ['Yes, always', 'No, cross-credit between CGST and SGST is not permitted', 'Only for exports', 'Only in March'],
            ans: 'B',
            exp: 'CGST credit cannot pay SGST and vice versa; only IGST can cross-settle.',
            hint: 'Strict separation between Central and State credit.'
          },
          {
            q: 'Output GST is ₹36,000 and eligible Input Tax Credit is ₹24,000. Net GST payable in cash is:',
            opts: ['₹60,000', '₹36,000', '₹12,000', '₹24,000'],
            ans: 'C',
            exp: 'Net Cash GST = Output GST (36,000) − Eligible ITC (24,000) = ₹12,000.',
            hint: 'Output minus Input Credit.'
          },
          {
            q: 'Which GST return reports monthly outward sales invoices?',
            opts: ['GSTR-1', 'GSTR-2B', 'GSTR-9C', 'ITR-1'],
            ans: 'A',
            exp: 'GSTR-1 captures outward supplies (sales).',
            hint: 'First return in the monthly cycle.'
          },
          {
            q: 'Why check GSTR-2B before filing GSTR-3B?',
            opts: ['It calculates employee PF', 'It confirms which suppliers actually filed your purchase invoices so your ITC is valid', 'It generates e-way bills', 'It prints letterheads'],
            ans: 'B',
            exp: 'GSTR-2B is the static auto-drafted ITC statement reflecting supplier-filed invoices.',
            hint: 'Supplier ITC verification.'
          },
          {
            q: 'Which tax credit MUST be exhausted first against Output taxes under GST set-off rules?',
            opts: ['SGST Credit', 'IGST Credit', 'CGST Credit', 'Cess'],
            ans: 'B',
            exp: 'IGST credit must be fully utilized before applying CGST or SGST credits.',
            hint: 'Integrated credit goes first.'
          },
          {
            q: 'What do HSN codes classify on GST invoices?',
            opts: ['Employee salaries', 'Goods categories worldwide under Harmonized System', 'Bank IFSC branches', 'Share prices'],
            ans: 'B',
            exp: 'HSN (Harmonized System of Nomenclature) classifies goods; SAC classifies services.',
            hint: 'Standard product classification.'
          },
          {
            q: 'When is a Credit Note issued under GST?',
            opts: ['When a customer returns damaged goods or receives a post-sale discount', 'When prices increase after billing', 'To hire new staff', 'To register a company'],
            ans: 'A',
            exp: 'Credit Notes reduce taxable value and output GST when goods are returned or overcharged.',
            hint: 'Reduces invoice value.'
          },
          {
            q: 'What happens if a business collects GST from customers but fails to remit net tax by the due date?',
            opts: ['Bonus reward', 'Statutory interest (typically 18% p.a.) and late fees apply', 'Automatic exemption', 'Free ITC credit'],
            ans: 'B',
            exp: 'Late payment attracts interest and late filing fees under GST law.',
            hint: 'Statutory penalty & interest.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s3_acct_expert',
        title: 'Accounting Expert: Bank Reconciliation & Ratio Analysis',
        category: 'Finance & Accounting',
        description: 'Accounting Expert practical training: BRS (Bank Reconciliation), Inventory valuation (FIFO/Weighted Avg) & Financial Ratios.',
        iconName: 'TrendingUp',
        tools: ['Excel Reconciliation Template'],
        whereUsed: ['Treasury & Banking', 'Credit Analysis', 'Corporate Controlling'],
        englishChannel: 'Accounting Stuff / Corporate Finance Institute',
        hindiChannel: 'Accounting Expert / Accounting Masterclass',
        searchTopic: 'Bank Reconciliation Statement BRS Ratio Analysis Accounting Expert',
        lessonIds: ['bba_s3_ae1', 'bba_s3_ae2', 'bba_s3_ae3'],
        lessonTitles: [
          'Bank Reconciliation Statement (BRS): Resolving Timing & Error Gaps',
          'Inventory Costing (FIFO vs Weighted Average) & Working Capital',
          'Liquidity, Solvency & Profitability Ratios for Management Decisions'
        ],
        summaries: [
          'Reconcile Cash Book bank column vs Bank Passbook/Statement across unpresented cheques, deposits in transit, and bank charges.',
          'Compare how FIFO vs Weighted Average affects COGS and closing stock value during inflation.',
          'Compute Current Ratio, Quick Ratio, Debt-to-Equity, Inventory Turnover, and ROE cleanly.'
        ],
        concepts: [
          'Your Cash Book and Bank Statement rarely match on March 31 because of timing lags (cheques issued not yet cleared) or unrecorded bank fees/interest.',
          'FIFO assumes oldest stock sells first—leaving newer higher-cost inventory on the Balance Sheet during rising prices.',
          'Ratios translate raw rupees into comparable benchmarks: Current Ratio > 1.5 shows healthy short-term liquidity, while Inventory Turnover shows how fast stock converts back into cash.'
        ],
        whyImportant: 'Bank reconciliation and ratio benchmarking are core tasks in finance interviews and day-to-day treasury operations.',
        codeOrFormula: [
          'BRS Starting from Cash Book:\nCash_Book_Balance + Cheques_Issued_Not_Presented - Cheques_Deposited_Not_Cleared - Bank_Charges = Passbook_Balance',
          'Current Ratio = Current_Assets / Current_Liabilities\nQuick Ratio = (Current_Assets - Inventory) / Current_Liabilities',
          'ROE % = (Net_Profit / Shareholders_Equity) * 100\nDebt_to_Equity = Total_Debt / Total_Equity'
        ],
        keyTerms: [
          ['BRS (Bank Reconciliation)', 'Schedule explaining differences between company Cash Book and Bank Statement on a date.'],
          ['FIFO', 'First-In, First-Out inventory costing assigning earliest purchase costs to COGS.'],
          ['Quick Ratio (Acid-Test)', 'Strict liquidity ratio excluding slower-moving inventory.'],
          ['Inventory Turnover', 'COGS ÷ Average Inventory, showing how many times stock sells per year.']
        ],
        branches: [
          ['BRS Reconciliation', ['Cheques Issued Unpresented', 'Deposits in Transit', 'Direct Bank Debits/Credits']],
          ['Inventory Valuation', ['FIFO Method', 'Weighted Average', 'Profit Impact']],
          ['Liquidity & Leverage', ['Current & Quick Ratio', 'Interest Coverage', 'Debt-to-Equity']],
          ['Efficiency & Return', ['Receivable Days (DSO)', 'Inventory Turnover', 'ROE & Net Margin']]
        ],
        realLife: [
          'Reconciling 15 corporate bank transactions at month-end to catch an unrecorded ₹450 SMS/bank fee.',
          'Warning a retail store whose Current Ratio is 2.4 but Quick Ratio is 0.4 because 80% of assets are stuck in unsold winter stock.',
          'Measuring Debtor Days (DSO) rising from 32 to 58 days to tighten credit collection.'
        ],
        mistakes: [
          'Adding bank charges instead of subtracting them when starting BRS from a favorable Cash Book balance.',
          'Judging a single Current Ratio without comparing against industry peers or cash cycle speed.'
        ],
        practicalGoals: [
          'Prepare a complete Bank Reconciliation Statement resolving 6 timing/bank-charge items in Excel.',
          'Calculate closing inventory under FIFO vs Weighted Average for 4 purchase/sale batches.',
          'Compute 5 key financial ratios for two rival retail companies and decide which is financially healthier.'
        ],
        expectedOutputs: [
          'Balanced BRS tying Cash Book balance to exact Bank Statement balance.',
          'FIFO vs Weighted Average comparison table showing COGS difference.',
          '5-ratio Company Financial Health Scorecard with short verdict.'
        ],
        quizzes: [
          {
            q: 'A business issued a ₹12,000 cheque to a vendor on 29 March, but the vendor clears it on 3 April. When starting BRS from Cash Book balance on 31 March, you:',
            opts: ['Subtract ₹12,000', 'Add back ₹12,000', 'Ignore it', 'Double it'],
            ans: 'B',
            exp: 'Cash Book already deducted ₹12,000 while Bank Statement hasn’t yet—so add back ₹12,000 to match Bank.',
            hint: 'Bank balance is still ₹12,000 higher.'
          },
          {
            q: 'Which liquidity ratio excludes Inventory from Current Assets?',
            opts: ['Current Ratio', 'Quick (Acid-Test) Ratio', 'Debt Ratio', 'Gross Margin'],
            ans: 'B',
            exp: 'Quick Ratio tests immediate cash + receivables ability without relying on selling inventory.',
            hint: 'Also called Acid-Test.'
          },
          {
            q: 'During rising prices (inflation), which inventory method generally reports higher Closing Stock value and higher Net Profit?',
            opts: ['FIFO', 'LIFO', 'Specific Zero', 'Scrap Method'],
            ans: 'A',
            exp: 'FIFO charges older cheaper costs to COGS and leaves newer higher costs in Closing Inventory.',
            hint: 'First-In, First-Out.'
          },
          {
            q: 'If Current Assets = ₹3,00,000 (including ₹1,20,000 Inventory) and Current Liabilities = ₹1,50,000, what is Quick Ratio?',
            opts: ['2.0', '1.2', '0.8', '3.0'],
            ans: 'B',
            exp: '(3,00,000 − 1,20,000) / 1,50,000 = 1,80,000 / 1,50,000 = 1.2.',
            hint: 'Subtract Inventory before dividing.'
          },
          {
            q: 'What does an increasing Receivable Days (DSO) from 30 days to 65 days signal?',
            opts: ['Customers are paying faster', 'Collections are slowing down, tying up working capital', 'Cash sales doubled', 'Lower debt'],
            ans: 'B',
            exp: 'Higher DSO means invoices take longer to convert into cash.',
            hint: 'Days Sales Outstanding.'
          },
          {
            q: 'Bank charged ₹350 quarterly maintenance fee directly in Passbook not yet entered in Cash Book. Starting from Cash Book, you:',
            opts: ['Add ₹350', 'Subtract ₹350', 'Multiply by 4', 'Credit Sales'],
            ans: 'B',
            exp: 'Bank already deducted ₹350, so Cash Book must subtract ₹350 to match.',
            hint: 'Bank balance is lower.'
          },
          {
            q: 'Which ratio measures profit generated per rupee of shareholder equity?',
            opts: ['Current Ratio', 'Return on Equity (ROE)', 'Inventory Turnover', 'Debt-to-Assets'],
            ans: 'B',
            exp: 'ROE = Net Profit ÷ Shareholders’ Equity.',
            hint: 'Return on Equity.'
          },
          {
            q: 'Why is a high Debt-to-Equity ratio risky during slow economic quarters?',
            opts: ['Interest payments remain fixed obligations even when profits dip', 'It eliminates GST', 'It increases cash automatically', 'It shrinks assets'],
            ans: 'A',
            exp: 'Mandatory debt interest strains cash flow when revenue drops.',
            hint: 'Fixed debt servicing burden.'
          },
          {
            q: 'Who prepares a Bank Reconciliation Statement?',
            opts: ['The bank for its own fees only', 'The business’s accounting team to verify cash records', 'The tax department', 'The customer'],
            ans: 'B',
            exp: 'BRS is an internal control prepared by the company’s finance/accounting team.',
            hint: 'Internal accounting control.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s3_ecom_ops',
        title: 'Operations & E-Commerce Spreadsheet Tracking',
        category: 'Career & Operations',
        description: 'Track SKU inventory, Reorder Points (ROP), fulfillment SLAs, return rates, and marketplace fee reconciliation.',
        iconName: 'Layers',
        tools: ['Excel / Google Sheets'],
        whereUsed: ['D2C E-Commerce', 'Warehouse Ops', 'Retail Merchandising', 'Quick Commerce'],
        englishChannel: 'Supply Chain Secrets / Chandoo',
        hindiChannel: 'SkillCourse / Business Operations Hindi',
        searchTopic: 'Ecommerce Operations Inventory Reorder Point Excel Tracking',
        lessonIds: ['bba_s3_eo1', 'bba_s3_eo2', 'bba_s3_eo3'],
        lessonTitles: [
          'SKU Inventory Masters, Safety Stock & Reorder Point (ROP)',
          'Order Fulfillment SLAs, Return Rates (RTO) & Marketplace Fees',
          'Operations Bottleneck Dashboard & Weekly Dispatch Tracker'
        ],
        summaries: [
          'Prevent stockouts using Lead Time × Daily Sales + Safety Stock formulas inside an automated Excel inventory tracker.',
          'Track Cash-on-Delivery RTO % (Return to Origin), marketplace commissions, and Net Settlement per SKU.',
          'Visualize on-time dispatch SLA % and top delay causes across courier partners.'
        ],
        concepts: [
          'Stockouts lose revenue immediately, while excess slow inventory locks up cash. Reorder Point (ROP) flags exactly when to reorder based on supplier lead time.',
          'In Indian e-commerce, high COD Return-to-Origin (RTO) silently eats margins via double shipping fees unless tracked by city and SKU.',
          'Operations dashboards track SLA adherence (% orders shipped within 24 hours) so bottlenecks get resolved daily.'
        ],
        whyImportant: 'D2C brands, Blinkit/Zepto ops, and logistics startups hire BBA freshers directly into operations and category management.',
        codeOrFormula: [
          'Reorder_Point = (Avg_Daily_Sales * Supplier_Lead_Days) + Safety_Stock\nStatus = IF(Current_Stock <= ROP, "REORDER NOW", "OK")',
          'Net_Order_Profit = Selling_Price - COGS - Platform_Fee - Shipping - (RTO_Cost * RTO_Rate)',
          'On_Time_SLA % = COUNTIFS(Status, "On-Time") / COUNTA(Order_ID)'
        ],
        keyTerms: [
          ['Reorder Point (ROP)', 'Inventory threshold triggering a new supplier purchase order before running dry.'],
          ['Safety Stock', 'Extra buffer units protecting against sudden demand spikes or courier delays.'],
          ['RTO (Return to Origin)', 'Undelivered COD/prepaid shipments returning to warehouse with forward+reverse shipping loss.'],
          ['SLA (Service Level Agreement)', 'Target turnaround commitment (e.g., 95% dispatch within 24 hours).']
        ],
        branches: [
          ['Inventory Control', ['SKU Master Sheet', 'Lead Time & Safety Stock', 'Automated Reorder Flags']],
          ['E-Com Unit Economics', ['Marketplace Commission', 'Shipping & Packaging', 'COD RTO Drain']],
          ['Logistics & SLAs', ['On-Time Dispatch %', 'Courier Comparison', 'Stockout Rate']],
          ['Ops Dashboards', ['Conditional Red Flags', 'Daily Pick-Pack KPI', 'Action Escalation']]
        ],
        realLife: [
          'Flagging 4 bestselling skincare SKUs hitting Reorder Point 7 days before a festive sale.',
          'Discovering Courier Partner B has 28% RTO in Tier-3 cities vs 11% for Courier Partner A.',
          'Auditing why a ₹799 marketplace product nets only ₹62 profit after commission, ads, and returns.'
        ],
        mistakes: [
          'Forgetting reverse logistics cost when pricing Cash-on-Delivery e-commerce products.',
          'Using zero safety stock on imported goods with unpredictable supplier lead times.'
        ],
        practicalGoals: [
          'Build a 10-SKU Inventory Tracker with automated =IF(Stock<=ROP, "REORDER", "OK") conditional alerts.',
          'Calculate net unit margin after commission, shipping, and 15% RTO cost across 5 products.',
          'Compare two courier partners on On-Time SLA % and RTO % in a summary scorecard.'
        ],
        expectedOutputs: [
          'Dynamic Excel SKU sheet highlighting red REORDER items automatically.',
          'E-commerce unit-economics profitability table.',
          'Courier performance comparison recommending optimal partner split.'
        ],
        quizzes: [
          {
            q: 'A product sells 20 units/day, supplier takes 5 days to deliver, and Safety Stock is 30 units. What is the Reorder Point (ROP)?',
            opts: ['100 units', '130 units', '70 units', '50 units'],
            ans: 'B',
            exp: 'ROP = (20 × 5) + 30 = 130 units.',
            hint: '(Daily Sales × Lead Time) + Safety Stock.'
          },
          {
            q: 'Why does high Cash-on-Delivery RTO % severely damage e-commerce profitability?',
            opts: ['Increases website traffic', 'Brand pays both forward and return shipping while earning zero revenue', 'Lowers GST slab', 'Improves courier rating'],
            ans: 'B',
            exp: 'Returned undelivered orders incur two-way logistics and handling loss without sale realization.',
            hint: 'Double shipping + zero revenue.'
          },
          {
            q: 'What does an "On-Time Dispatch SLA of 94%" mean?',
            opts: ['6% profit margin', '94% of orders left the warehouse within the promised target time window', '94 units in stock', '6% GST rate'],
            ans: 'B',
            exp: 'SLA tracks adherence to operational promise windows.',
            hint: 'Operational delivery commitment.'
          },
          {
            q: 'Which Excel feature turns a cell bright red automatically whenever Stock <= Reorder Point?',
            opts: ['Conditional Formatting', 'Data Consolidation', 'Spell Check', 'Page Break'],
            ans: 'A',
            exp: 'Conditional Formatting highlights threshold breaches visually in real time.',
            hint: 'Format based on cell rules.'
          },
          {
            q: 'What is "Safety Stock" designed to absorb?',
            opts: ['Fixed rent', 'Unexpected demand surges or delayed supplier deliveries', 'Employee salaries', 'Bank fees'],
            ans: 'B',
            exp: 'Buffer stock prevents stockouts when forecasts or transit times vary.',
            hint: 'Buffer against uncertainty.'
          },
          {
            q: 'If 420 out of 450 daily orders shipped within 24 hours, what is the Dispatch SLA %?',
            opts: ['88.5%', '93.3%', '96.0%', '80.0%'],
            ans: 'B',
            exp: '420 / 450 = 93.33%.',
            hint: 'Divide on-time orders by total orders.'
          },
          {
            q: 'Why reconcile marketplace settlement statements weekly?',
            opts: ['To confirm commissions, refunds, and weight penalties match agreed rate cards', 'To change product photos', 'To delete old SKUs', 'To bypass tax'],
            ans: 'A',
            exp: 'Billing overcharges or missing return credits are caught only through settlement audits.',
            hint: 'Catch fee or return discrepancies.'
          },
          {
            q: 'Holding excessive slow-moving inventory harms cash flow because:',
            opts: ['Cash gets tied up in unsold goods and risks obsolescence/damage', 'Customers buy too fast', 'Bank interest drops', 'Excel crashes'],
            ans: 'A',
            exp: 'Overstocking drains working capital and raises warehousing/expiry costs.',
            hint: 'Working capital lock-up.'
          },
          {
            q: 'Which SKU metric identifies items generating 80% of warehouse revenue?',
            opts: ['ABC / Pareto Classification', 'Alphabetical sorting', 'Random sampling', 'Zip code'],
            ans: 'A',
            exp: 'ABC analysis groups high-impact A-class SKUs for tightest control.',
            hint: '80/20 Pareto inventory rule.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s3_corp_comm',
        title: 'Corporate Etiquette & Stakeholder Communication',
        category: 'Communication',
        description: 'Master upward management, cross-team alignment, constructive feedback, and difficult stakeholder conversations.',
        iconName: 'Award',
        tools: ['Meeting Templates', 'Stakeholder Matrix'],
        whereUsed: ['Cross-Functional Teams', 'Client Account Management', 'Corporate Leadership'],
        englishChannel: 'Dananjaya Hettiarachchi / Harvard Business Review',
        hindiChannel: 'Skillopedia / Ankur Warikoo',
        searchTopic: 'Stakeholder Management Corporate Communication Skills',
        lessonIds: ['bba_s3_cc1', 'bba_s3_cc2', 'bba_s3_cc3'],
        lessonTitles: [
          'Managing Up, Cross-Team Alignment & Professional Etiquette',
          'Stakeholder Mapping & Expectation Setting Before Deadlines Slip',
          'Giving Constructive Feedback & Handling Escalations Calmly'
        ],
        summaries: [
          'Communicate proactive status updates ("Green/Amber/Red") and come to managers with solutions, not just problems.',
          'Map stakeholders by Influence vs Interest and flag timeline risks early with mitigation options.',
          'Use the SBI (Situation-Behavior-Impact) feedback model and de-escalate upset clients professionally.'
        ],
        concepts: [
          'Managing Up means making your manager’s job effortless: send concise Friday progress digests with Blockers + Next Steps before being chased.',
          'Bad news gets worse with age. Alerting a client or lead 48 hours early when a dependency slips lets everyone adjust gracefully.',
          'SBI Feedback focuses strictly on observable Situation, Behavior, and Impact rather than attacking personality traits.'
        ],
        whyImportant: 'Promotion speed in business roles depends heavily on reliability, composure under pressure, and stakeholder trust.',
        codeOrFormula: [
          'Proactive Risk Flag:\nStatus: AMBER | Issue: Vendor sample delayed 2 days\nImpact: Launch shifts unless Option B courier used | Recommendation: Switch to Air Freight (+₹1,800)',
          'SBI Feedback:\nSituation (In Tuesday’s client call) -> Behavior (numbers differed from Deck v2) -> Impact (client paused approval)',
          'Stakeholder Matrix:\nHigh Power + High Interest -> Manage Closely | High Power + Low Interest -> Keep Satisfied'
        ],
        keyTerms: [
          ['Managing Up', 'Proactively informing managers with concise status, risks, and proposed options.'],
          ['SBI Feedback', 'Situation-Behavior-Impact model keeping feedback objective and non-defensive.'],
          ['Stakeholder Matrix', '2x2 grid organizing partners by Influence and Interest to tailor update frequency.'],
          ['Early Escalation', 'Surfacing schedule blockers early with 2 solution paths before deadline failure.']
        ],
        branches: [
          ['Managing Up', ['RAG Status Updates', 'Bring Solutions', 'Respect Time']],
          ['Stakeholder Map', ['Power vs Interest', 'Alignment Check-Ins', 'Scope Boundaries']],
          ['Difficult Talks', ['Early Risk Alerts', 'Client De-Escalation', 'Saying No Politely']],
          ['Feedback Culture', ['SBI Framework', 'Receiving Critique', 'Follow-Through']]
        ],
        realLife: [
          'Notifying a client 3 days early about a dataset error alongside a clean revised timeline.',
          'Giving a teammate constructive feedback after mismatched slides without triggering defensiveness.',
          'Writing a crisp 3-bullet weekly internship status note every Friday at 5 PM.'
        ],
        mistakes: [
          'Hiding a looming deadline miss until the very hour of the client meeting.',
          'Saying "You are always careless" instead of citing one specific Situation and Impact.'
        ],
        practicalGoals: [
          'Write a Friday "Managing Up" RAG status email covering Done, Next Week, and 1 Amber Blocker + Option.',
          'Map 5 stakeholders for a campus corporate summit onto a Power vs Interest 2x2 grid.',
          'Draft an SBI feedback script and a calm client delay-de-escalation email.'
        ],
        expectedOutputs: [
          'Concise 100-word weekly status update with clear Amber mitigation.',
          '2x2 Stakeholder communication frequency table.',
          'Professional SBI script + de-escalation response.'
        ],
        quizzes: [
          {
            q: 'What does "Bringing Solutions, Not Just Problems" mean when escalating a blocker to your manager?',
            opts: ['Fixing everything silently even if impossible', 'Stating the issue clearly alongside 1–2 practical trade-off options and your recommendation', 'Blaming another department', 'Waiting until next month'],
            ans: 'B',
            exp: 'Presenting analyzed options helps leaders make fast, informed decisions.',
            hint: 'Problem + Options + Recommendation.'
          },
          {
            q: 'In the SBI feedback model, what does "B" stand for?',
            opts: ['Blame', 'Behavior (specific observable action)', 'Budget', 'Bias'],
            ans: 'B',
            exp: 'Situation-Behavior-Impact describes observable actions rather than judging character.',
            hint: 'Observable actions.'
          },
          {
            q: 'How should you manage a Stakeholder with High Power and High Interest?',
            opts: ['Ignore them', 'Manage closely with regular alignment and early previews', 'Send yearly newsletter only', 'Mute emails'],
            ans: 'B',
            exp: 'High-power, high-interest stakeholders directly govern project success.',
            hint: 'Top-right quadrant.'
          },
          {
            q: 'When you realize on Tuesday that Friday’s client deliverable will slip by 24 hours, when do you inform the client?',
            opts: ['Friday evening at 6 PM', 'Immediately on Tuesday with the reason and revised commitment', 'Never', 'Next week'],
            ans: 'B',
            exp: 'Early transparency preserves trust and gives clients time to adjust plans.',
            hint: 'Early surprise-free notice.'
          },
          {
            q: 'Which status color flags a manageable risk that needs a decision soon?',
            opts: ['Green', 'Amber / Yellow', 'Blue', 'White'],
            ans: 'B',
            exp: 'RAG status uses Green (on track), Amber (at risk, needs attention), Red (blocked/off-track).',
            hint: 'Traffic-light caution.'
          },
          {
            q: 'How should you decline an unrealistic ad-hoc request without burning bridges?',
            opts: ['Say "Not my job"', 'Acknowledge priority, show current workload trade-offs, and offer an alternative date or partial scope', 'Delete the message', 'Agree and miss everything'],
            ans: 'B',
            exp: 'Trade-off framing protects quality while staying collaborative.',
            hint: 'Show priorities and offer realistic timing.'
          },
          {
            q: 'What is the best initial response to an angry client on a call?',
            opts: ['Interrupt and argue', 'Listen fully, acknowledge their frustration factually, and state the immediate next diagnostic step', 'Hang up', 'Blame the intern'],
            ans: 'B',
            exp: 'Active listening + calm ownership de-escalates tension immediately.',
            hint: 'Listen, validate, act.'
          },
          {
            q: 'Why write down agreed scope changes in an email recap right after a verbal meeting?',
            opts: ['Creates paper waste', 'Prevents future misunderstandings and scope creep', 'Slows delivery', 'Required only for lawyers'],
            ans: 'B',
            exp: 'Written recaps lock mutual alignment on deliverables and timelines.',
            hint: 'Shared written record.'
          },
          {
            q: 'Which phrase fits objective SBI feedback?',
            opts: ['"You are lazy"', '"In yesterday’s review, the Q2 table missed unit costs, which delayed sign-off"', '"Everyone hates your slides"', '"Do better next time"'],
            ans: 'B',
            exp: 'Specifies exact meeting (Situation), missing data (Behavior), and delay (Impact).',
            hint: 'Specific, factual, non-personal.'
          }
        ]
      })
    ]
  }
];
