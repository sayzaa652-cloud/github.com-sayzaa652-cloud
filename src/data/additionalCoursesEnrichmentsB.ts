import { AdditionalSkillLesson, QuizQuestion } from '../types';
import type { LessonEnrichmentPayload } from './additionalCoursesEnrichmentsA';

const ytSearch = (
  language: 'English' | 'Hindi',
  title: string,
  channelName: string,
  query: string,
  topicCovered: string,
  learningOrder: number
): NonNullable<AdditionalSkillLesson['youtubeResources']>[number] => ({
  language,
  title,
  channelName,
  url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
  topicCovered,
  learningOrder,
  isVerified: false,
  verificationLabel: 'Search results – video not individually verified'
});

const q = (
  id: string,
  question: string,
  opts: [string, string, string, string],
  correctIdx: number,
  explanation: string
): QuizQuestion => ({
  id,
  question,
  options: opts.map((text, idx) => ({ id: ['A', 'B', 'C', 'D'][idx] as 'A' | 'B' | 'C' | 'D', text })),
  correctAnswer: ['A', 'B', 'C', 'D'][correctIdx] as 'A' | 'B' | 'C' | 'D',
  explanation,
  hint: 'Review the lesson concept notes and key takeaways above.'
});

export const ENRICHMENTS_MODULES_4_TO_6: Record<string, LessonEnrichmentPayload> = {
  // ================= MODULE 4: PRODUCTIVITY TOOLS =================
  xl_1: {
    contentSections: [
      {
        heading: 'Workbook vs Worksheet vs Cell',
        body: 'An Excel file is a Workbook (like a physical notebook). Inside it, each tab at the bottom is a Worksheet (like a single page). Each page is a grid made of numbered horizontal Rows (1, 2, 3...) and lettered vertical Columns (A, B, C...). Where a column and row meet is a Cell—for example, cell B4 means Column B, Row 4.'
      },
      {
        heading: 'Formatting Numbers and Clean Headers',
        body: 'Always keep row 1 for clear headers such as "Item Name", "Quantity", and "Price", and enter plain numbers without mixing words into numeric cells (write 250, not "250 Rs") so Excel can calculate totals cleanly later.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'A digital spreadsheet grid used to enter, organize, format, and calculate numbers and tables neatly.',
      whyImportant: 'Spreadsheets are used in college projects, pocket-money budgets, exam score trackers, and almost every office job.',
      howItWorks: 'Every piece of data sits inside an addressed cell (such as A1 or C5). Formatting tools adjust alignment, borders, currency symbols, and column widths without changing the underlying number.',
      stepByStep: [
        'Open a new blank Workbook in Excel or Google Sheets.',
        'Type short, bold header names across Row 1 (cells A1, B1, C1).',
        'Enter text labels in Column A and pure numbers in Columns B and C.',
        'Double-click the border between column letters (A | B) to auto-fit column width cleanly.',
        'Apply Rupee currency format (₹) only through the Format menu rather than typing "Rs" inside the number.'
      ],
      keyTerms: [
        { term: 'Workbook', definition: 'The complete spreadsheet file (.xlsx) containing one or more sheet tabs.' },
        { term: 'Cell Address', definition: 'Exact grid location combining Column Letter + Row Number (e.g., C3).' },
        { term: 'Cell Range', definition: 'A continuous block of selected cells written with a colon, like B2:B10.' }
      ],
      realLifeExamples: [
        'Tracking monthly hostel expenses (Food, Bus Pass, Books, Stationery) in neat columns.',
        'Recording Intermediate Class 11 & 12 subject-wise unit test marks across tabs.'
      ],
      whereUsed: ['Accounting & finance', 'Student lab readings', 'Shop billing & inventory', 'College event budgets'],
      commonMistakesOrLimitations: [
        'Typing currency text ("Rs. 500") directly into a number cell, which breaks addition formulas.',
        'Leaving blank empty rows inside a table or forgetting to widen narrow columns showing "###".'
      ],
      recap: 'A clean Excel sheet separates headers from data, places one value per cell, and uses pure numbers so formulas never break.'
    },
    mindMap: {
      centralTopic: 'Excel Grid & Workbooks',
      branches: [
        { title: 'Structure', subtopics: ['Workbook File (.xlsx)', 'Worksheet Tabs', 'Rows (1, 2, 3)', 'Columns (A, B, C)'] },
        { title: 'Cells & Ranges', subtopics: ['Active Cell Address', 'Formula Bar View', 'Range Notation (A1:B6)'] },
        { title: 'Clean Data Entry', subtopics: ['Row 1 Headers', 'Pure Numbers Only', 'Auto-Fit Column Width'] },
        { title: 'Visual Polish', subtopics: ['Bold Header Row', 'Borders & Shading', 'Currency & Date Format'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Build a clean 5-item stationery expense table in Excel or Google Sheets.',
      steps: [
        'Create headers in Row 1: Item Name (A1), Quantity (B1), Unit Price (C1), Notes (D1).',
        'Enter 5 study items (e.g., Notebooks, Pens, Calculator, Geometry Box, Lab Record) in rows 2 to 6.',
        'Format Column C using Currency formatting (₹) via the toolbar, keeping raw numbers numeric.',
        'Shade Row 1 lightly and auto-fit all columns so zero text is cut off.'
      ],
      realLifeTask: 'Save your workbook as Monthly_Study_Expenses.xlsx or export a clean PDF view of your sheet.'
    },
    youtubeResources: [
      ytSearch('English', 'Excel for Beginners: Workbooks, Cells & Formatting (Search)', 'Kevin Stratvert / GCFGlobal', 'excel basics tutorial for beginners rows columns cells formatting', 'Workbook layout, cell addressing, and clean formatting', 1),
      ytSearch('Hindi', 'MS Excel Basics for Students in Hindi (Search)', 'Hindi Computer Tutorials', 'ms excel basics for beginners in hindi rows columns cells', 'Beginner spreadsheet walk-through in Hindi', 2)
    ],
    quiz: [
      q('xl1_q1', 'In Excel, what does the address "D7" identify?', ['Row D, Column 7', 'Column D, Row 7', 'Sheet 4, Page 7', 'A range of 7 columns'], 1, 'Excel cell addresses always put the Column letter first (D) followed by the Row number (7).'),
      q('xl1_q2', 'Why should you avoid typing "Rs 400" as text inside a price cell?', ['Excel deletes the cell', 'Formulas cannot add text mixed with numbers', 'It changes the font color', 'It hides the column header'], 1, 'Keep cells purely numeric (400) and apply currency display formatting so formulas work properly.'),
      q('xl1_q3', 'What does seeing "#####" inside a numeric cell usually mean?', ['The formula has a virus', 'The file is corrupted', 'The column is too narrow to show the full number', 'You used too many decimal places'], 2, 'Widening the column boundary fixes "#####" immediately.')
    ]
  },

  xl_2: {
    contentSections: [
      {
        heading: 'The Golden Rule: Start Every Formula with "="',
        body: 'If you type SUM(B2:B6) without an equals sign, Excel treats it as ordinary text. Starting with "=" tells the spreadsheet engine: "Calculate this live!" Better yet, clicking cells instead of typing fixed numbers means your total updates automatically whenever any number changes.'
      },
      {
        heading: 'Five Essential Starter Functions',
        body: '=SUM(B2:B6) adds values; =AVERAGE(B2:B6) finds the mean; =COUNT(B2:B6) counts how many cells contain numbers; =MAX(B2:B6) finds the highest score; and =MIN(B2:B6) spots the lowest score.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Built-in mathematical formulas that automatically add, average, count, and find highest/lowest values across a range of cells.',
      whyImportant: 'Saves hours of manual calculator work and eliminates human addition errors in marklists and budgets.',
      howItWorks: 'You start with "=", write the function name, and place the cell range inside parentheses—such as =SUM(C2:C10). Excel recalculates instantly whenever any cell inside that range changes.',
      stepByStep: [
        'Click the empty cell right below or beside your column of marks.',
        'Type =SUM( and drag your mouse over the score cells (e.g., B2:B6).',
        'Type ) and press Enter to display the live total.',
        'In the next cells, test =AVERAGE(B2:B6), =MAX(B2:B6), =MIN(B2:B6), and =COUNT(B2:B6).',
        'Change one mark in B3 and watch all 5 summary formulas update automatically.'
      ],
      keyTerms: [
        { term: 'Formula vs Function', definition: 'A formula is any expression starting with = (like =B2+B3); a function is a named shortcut like SUM or AVERAGE.' },
        { term: '=COUNT vs =COUNTA', definition: 'COUNT counts only numeric cells; COUNTA counts all non-empty cells including text.' },
        { term: 'AutoFill Handle', definition: 'The small square at the bottom-right corner of a selected cell used to copy formulas down rows.' }
      ],
      realLifeExamples: [
        'Computing total marks and subject average across Mathematics, Physics, and Chemistry.',
        'Finding highest and lowest monthly electricity bills across 12 months.'
      ],
      whereUsed: ['School report cards', 'Household budgeting', 'Physics lab mean readings', 'Small business ledgers'],
      commonMistakesOrLimitations: [
        'Forgetting the "=" sign at the beginning of a formula.',
        'Including the Total row itself inside =AVERAGE(B2:B7), which doubles the average falsely!'
      ],
      recap: 'Begin with "=", reference cell ranges (B2:B6) instead of hardcoded numbers, and master SUM, AVERAGE, COUNT, MIN, and MAX.'
    },
    mindMap: {
      centralTopic: 'Essential Excel Formulas',
      branches: [
        { title: 'Formula Syntax', subtopics: ['Starts with =', 'Function Name', 'Range in Brackets (B2:B6)'] },
        { title: 'Totals & Means', subtopics: ['=SUM() for Total', '=AVERAGE() for Mean', 'Auto-Update on Edit'] },
        { title: 'Inspecting Data', subtopics: ['=COUNT() Numeric Items', '=MAX() Highest Score', '=MIN() Lowest Score'] },
        { title: 'Smart Habits', subtopics: ['Use Cell References', 'Copy with Fill Handle', 'Exclude Total Row'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Build an automatic 5-subject marks calculator using core Excel functions.',
      steps: [
        'Enter 5 subject names in A2:A6 and numeric marks (out of 100) in B2:B6.',
        'In cell B8, compute Total Marks with =SUM(B2:B6).',
        'In cell B9, compute Mean Marks with =AVERAGE(B2:B6).',
        'In cells B10 and B11, use =MAX(B2:B6) and =MIN(B2:B6) to show Best and Lowest scores.'
      ],
      realLifeTask: 'Edit one subject score in B2:B6 by +10 marks and verify that Total, Average, and Max/Min refresh immediately.'
    },
    youtubeResources: [
      ytSearch('English', 'Excel Formulas: SUM, AVERAGE, COUNT, MIN, MAX (Search)', 'Leila Gharani / ExcelIsFun', 'excel formulas sum average count min max tutorial beginners', 'Core math and statistical spreadsheet formulas', 1),
      ytSearch('Hindi', 'Excel SUM AVERAGE COUNT Formula in Hindi (Search)', 'Learn More / Hindi Tutorials', 'excel sum average count min max formula in hindi', 'Beginner formula demonstration in Hindi', 2)
    ],
    quiz: [
      q('xl2_q1', 'What symbol must every Excel formula or function start with?', ['$', '#', '=', '@'], 2, 'Excel evaluates an expression as a live formula only when it starts with "=".'),
      q('xl2_q2', 'Which formula correctly calculates the mean of cells C2 through C8?', ['=MEAN(C2:C8)', '=AVERAGE(C2:C8)', 'AVERAGE(C2-C8)', '=SUM(C2:C8)/COUNT'], 1, '=AVERAGE(C2:C8) is the built-in Excel function for arithmetic mean.'),
      q('xl2_q3', 'Why is =SUM(B2:B5) better than typing =85+90+78+92?', ['It makes the text bold', 'It updates automatically if any mark changes', 'It uses less disk space', 'It prevents printing errors'], 1, 'Cell references recalculate automatically whenever source values change.')
    ]
  },

  xl_3: {
    contentSections: [
      {
        heading: 'How the =IF Function Makes Decisions',
        body: 'The =IF function asks a Yes/No question and picks one of two outputs. Its three parts are: =IF(logical_test, value_if_true, value_if_false). For instance, =IF(B2>=35, "Pass", "Needs Retest") checks whether cell B2 is 35 or higher.'
      },
      {
        heading: 'Percentages Without Confusion',
        body: 'In Excel, Percentage is simply Part divided by Whole (e.g., =B2/C2), then formatted using the "%" button. Never multiply by 100 AND also click "%", or 0.85 becomes 8500%!'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Logical decision formulas (=IF) and ratio-to-percent formulas that classify results automatically.',
      whyImportant: 'Automates pass/fail grading, budget alerts ("Over Budget" vs "On Track"), and scholarship cutoffs.',
      howItWorks: '=IF checks a comparison operator (=, >, <, >=, <=). If true, it outputs the middle argument; otherwise it outputs the last argument. Text outputs must be wrapped in double quotes ("").',
      stepByStep: [
        'Compute Percentage with =Obtained/Total (e.g., =B2/C2) and click the "%" toolbar icon.',
        'Write a Pass/Fail check: =IF(D2>=0.35, "Pass", "Fail") or =IF(B2>=35, "Pass", "Fail").',
        'Remember double quotes around text labels ("Pass"), and NO quotes around numbers.',
        'Drag the formula down the column so every student row is evaluated automatically.'
      ],
      keyTerms: [
        { term: 'Logical Test', definition: 'A comparison that evaluates to TRUE or FALSE, such as Score>=75.' },
        { term: 'Comparison Operators', definition: 'Symbols >, <, >=, <=, =, and <> (not equal to).' },
        { term: 'Percentage Format', definition: 'Displays decimal 0.78 cleanly as 78% without altering its mathematical value.' }
      ],
      realLifeExamples: [
        'Grading table awarding "Distinction" if percentage >= 75%, else "Standard".',
        'Monthly budget alert showing "Overspent" if Expenses > Allowance, else "Saved".'
      ],
      whereUsed: ['Automated exam grading', 'Sales bonus thresholds', 'Inventory low-stock alerts', 'Expense limits'],
      commonMistakesOrLimitations: [
        'Forgetting double quotes around words inside =IF, causing a #NAME? error.',
        'Multiplying by 100 and also applying the % format button (showing 8000% instead of 80%).'
      ],
      recap: '=IF(test, true_output, false_output) turns static numbers into instant decisions, while % format handles the ×100 display for you.'
    },
    mindMap: {
      centralTopic: 'Conditional Logic & Percentages',
      branches: [
        { title: 'IF Anatomy', subtopics: ['1. Logical Test', '2. Value if True', '3. Value if False'] },
        { title: 'Operators', subtopics: ['>= At Least', '<= At Most', '<> Not Equal'] },
        { title: 'Percentage Rule', subtopics: ['=Part / Whole', 'Click % Toolbar Icon', 'Avoid Double ×100'] },
        { title: 'Common Pitfalls', subtopics: ['Missing Quotes on Text', '#NAME? Error Fix', 'Wrong Cell Reference'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Create a 5-row result tracker with automatic Percentages and Distinction status.',
      steps: [
        'Set columns: Subject | Marks Obtained | Max Marks | Percentage | Status.',
        'In Percentage column, enter =B2/C2 and click the % icon.',
        'In Status column, enter =IF(B2>=75, "Distinction", "Pass").',
        'Test changing one score below 75 to confirm Status updates dynamically.'
      ],
      realLifeTask: 'Add a second =IF column in your monthly budget sheet that prints "Save More!" whenever Expense > 500.'
    },
    youtubeResources: [
      ytSearch('English', 'Excel IF Function & Percentages Explained Simply (Search)', 'Leila Gharani / Kevin Stratvert', 'excel if function and percentage formula tutorial beginners', 'Conditional IF syntax and percentage formatting', 1),
      ytSearch('Hindi', 'Excel IF Formula & Percentage in Hindi (Search)', 'Hindi Excel Tutorials', 'excel if formula and percentage calculation in hindi', 'Step-by-step IF formula guide in Hindi', 2)
    ],
    quiz: [
      q('xl3_q1', 'In =IF(A2>=40, "Pass", "Fail"), what happens if cell A2 holds the number 40?', ['It outputs Fail', 'It outputs Pass', 'It shows an error', 'It leaves the cell blank'], 1, '>= means "greater than or equal to", so 40 satisfies the condition and returns "Pass".'),
      q('xl3_q2', 'If =B2/C2 equals 0.82 and you click the % format button, what is displayed?', ['0.82%', '8.2%', '82%', '8200%'], 2, 'Clicking the % format displays decimal 0.82 as 82%.'),
      q('xl3_q3', 'Why does =IF(B2>=50, Pass, Fail) return a #NAME? error?', ['50 is too small', 'Text outputs Pass and Fail need double quotes ("Pass", "Fail")', 'IF cannot compare numbers', 'You need two equals signs'], 1, 'Words returned by an IF formula must be enclosed in double quotes.')
    ]
  },

  xl_4: {
    contentSections: [
      {
        heading: 'Sorting vs Filtering Large Lists',
        body: 'Sorting rearranges all rows in order—for example, ranking student marks from Highest to Lowest, or names from A to Z. Filtering temporarily hides rows that do not match your rule—such as showing only "Science" students—without deleting any data.'
      },
      {
        heading: 'Picking the Right Chart',
        body: 'A Bar/Column Chart compares separate categories (subject scores), a Line Chart shows trends over time (monthly test progress), and a Pie Chart displays parts of a single whole (how 100% of pocket money is split).'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Tools that reorder tables (Sort), isolate specific rows (Filter), and convert numbers into visual graphs (Charts).',
      whyImportant: 'Humans spot patterns far faster in a clean chart or sorted table than by scanning dozens of unsorted numbers.',
      howItWorks: 'Always select the header row along with the whole table before turning on Sort/Filter so related columns stay aligned together. To insert a chart, highlight both category labels and numbers, then choose Insert → Chart.',
      stepByStep: [
        'Click inside your table (including headers) and turn on Data → Filter.',
        'Use the header dropdown arrow to sort marks Largest to Smallest, or filter by one category.',
        'Highlight the Subject Name and Marks columns side-by-side.',
        'Go to Insert → Column Chart (Bar) to compare subjects clearly.',
        'Add a clear Chart Title describing what the bars measure.'
      ],
      keyTerms: [
        { term: 'Sort', definition: 'Reorders rows alphabetically (A–Z) or numerically (Low–High / High–Low).' },
        { term: 'Filter', definition: 'Temporarily hides non-matching rows based on chosen criteria.' },
        { term: 'Chart Legend', definition: 'Color key explaining what each bar, line, or slice represents.' }
      ],
      realLifeExamples: [
        'Filtering an exam sheet to see only students scoring above 90% in Mathematics.',
        'Creating a Pie Chart of monthly expenses (Food 45%, Travel 20%, Books 20%, Savings 15%).'
      ],
      whereUsed: ['Lab report graphs', 'Business sales dashboards', 'School attendance logs', 'Cricket & sports stats'],
      commonMistakesOrLimitations: [
        'Sorting ONLY one column without expanding selection, scrambling names and marks!',
        'Using a Pie Chart when you have 15 tiny categories instead of a clean horizontal Bar Chart.'
      ],
      recap: 'Sort to rank, Filter to focus, and select the chart type—Bar, Line, or Pie—that matches the story in your numbers.'
    },
    mindMap: {
      centralTopic: 'Sorting, Filtering & Charts',
      branches: [
        { title: 'Sorting Safely', subtopics: ['A–Z / Z–A Text', 'High–Low Ranking', 'Select Whole Table First'] },
        { title: 'Filtering', subtopics: ['Hide Unwanted Rows', 'Criteria Checkboxes', 'No Data Deleted'] },
        { title: 'Chart Types', subtopics: ['Bar: Compare Categories', 'Line: Time Trends', 'Pie: Parts of 100%'] },
        { title: 'Good Design', subtopics: ['Descriptive Title', 'Readable Axis Labels', 'Clean Color Contrast'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Sort a subject score table and build an appropriately titled Column Chart.',
      steps: [
        'Create a 6-row table of your subjects and recent test scores.',
        'Apply Sort Largest to Smallest on the Marks column (making sure subject names move with their marks).',
        'Highlight both Subject and Marks columns and insert a Column/Bar chart.',
        'Rename the Chart Title to "Term 1 Subject Performance Comparison".'
      ],
      realLifeTask: 'Turn on Data Filter on your table and filter to show only subjects where you scored 75 or above.'
    },
    youtubeResources: [
      ytSearch('English', 'Excel Sorting, Filtering & Charts for Beginners (Search)', 'Kevin Stratvert / GCFGlobal', 'excel sort filter and create charts tutorial beginners', 'Safe table sorting, filtering, and chart choice', 1),
      ytSearch('Hindi', 'Excel Sort, Filter & Chart Creation in Hindi (Search)', 'Hindi Computer Class', 'excel sorting filtering and charts in hindi tutorial', 'Visual Excel charts & filters in Hindi', 2)
    ],
    quiz: [
      q('xl4_q1', 'Which chart type is best for tracking your monthly test average from June to March?', ['Pie Chart', 'Line Chart', 'Scatter Plot without axes', 'Word Cloud'], 1, 'Line charts clearly show trends and changes across time.'),
      q('xl4_q2', 'What happens to hidden rows when you apply a Filter in Excel?', ['They are permanently deleted', 'They are moved to Sheet 2', 'They stay safe and reappear when you clear the filter', 'They turn to zero in SUM'], 2, 'Filtering only hides non-matching rows temporarily.'),
      q('xl4_q3', 'Why must you select all columns of a table before sorting by Marks?', ['Otherwise Excel crashes', 'So each student name stays matched to their own mark', 'So charts become colorful', 'So headers turn bold'], 1, 'Sorting a single column alone breaks row alignment between names and scores.')
    ]
  },

  wd_5: {
    contentSections: [
      {
        heading: 'Use Styles Instead of Manual Font Changes',
        body: 'Beginners often select every heading and manually change size, bold, and color. Using built-in Heading 1 and Heading 2 Styles keeps your document uniform, makes automatic Tables of Contents possible, and lets you update the whole document look in seconds.'
      },
      {
        heading: 'Clean Layouts & Safe PDF Export',
        body: 'Set comfortable margins, use consistent line spacing (1.15 or 1.5), insert Page Numbers in the footer, and export to PDF before sending assignments by email or WhatsApp so formatting never shifts on someone else’s device.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Creating clean, readable, professionally structured written reports and exporting them reliably as PDF files.',
      whyImportant: 'Well-formatted project reports, lab journals, and application letters leave a strong impression on teachers and recruiters.',
      howItWorks: 'Word processors separate document structure (Headings, Body text, Lists, Tables) from visual styling. Exporting to PDF freezes fonts, images, and page breaks identically across Windows, Mac, Android, and iPhone.',
      stepByStep: [
        'Choose a clean readable font (Calibri, Inter, Georgia, or Times New Roman, size 11–12 pt for body).',
        'Apply Heading 1 for the main title and Heading 2 for sections instead of just making text bold.',
        'Use bullet lists for unordered items and numbered lists for sequential steps.',
        'Insert page numbers in the footer and check Print Preview for awkward blank gaps.',
        'Save as .docx for future editing AND Export → PDF when submitting.'
      ],
      keyTerms: [
        { term: 'Heading Styles', definition: 'Built-in structural labels (H1, H2) that organize sections consistently.' },
        { term: 'Page Break', definition: 'A clean command (Ctrl+Enter) to start a new section on a fresh page instead of pressing Enter 15 times.' },
        { term: 'PDF Export', definition: 'Portable Document Format that locks layout and fonts for universal viewing.' }
      ],
      realLifeExamples: [
        'Submitting an Intermediate Physics or Chemistry investigatory project report as a clean PDF.',
        'Formatting a neat 1-page scholarship cover letter or leave application.'
      ],
      whereUsed: ['Academic project reports', 'Resumes & applications', 'Official letters', 'Study notes handouts'],
      commonMistakesOrLimitations: [
        'Pressing the Enter key 10 times to push content to the next page instead of using Ctrl+Enter (Page Break).',
        'Mixing 4 different fancy fonts and bright colors inside one formal assignment.'
      ],
      recap: 'Consistent Heading Styles, Page Breaks (Ctrl+Enter), clean lists, and PDF export turn plain text into a polished report.'
    },
    mindMap: {
      centralTopic: 'Word Document Formatting',
      branches: [
        { title: 'Structure', subtopics: ['Title & Heading 1', 'Subheadings (H2)', 'Ctrl+Enter Page Breaks'] },
        { title: 'Readability', subtopics: ['11–12pt Body Font', '1.15–1.5 Line Spacing', 'Bullet & Number Lists'] },
        { title: 'Objects & Layout', subtopics: ['Clean Data Tables', 'Footer Page Numbers', 'Balanced Margins'] },
        { title: 'Sharing Safely', subtopics: ['Keep .docx Master Copy', 'Export PDF to Submit', 'Check Print Preview'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Format a neat 1-page study summary or book review and export it to PDF.',
      steps: [
        'Write a document with 1 main Title, 2 Heading 2 sections ("Summary" and "Key Learnings"), and a 3-point bullet list.',
        'Add a small 2-column table comparing two key ideas from the topic.',
        'Insert a centered Page Number in the footer and set line spacing to 1.15.',
        'Use File → Export / Save As PDF to create a shareable PDF copy.'
      ],
      realLifeTask: 'Open your exported PDF on your phone to confirm every margin, table line, and heading stayed perfectly aligned.'
    },
    youtubeResources: [
      ytSearch('English', 'Microsoft Word Formatting & PDF Export Tutorial (Search)', 'Kevin Stratvert / GCFGlobal', 'microsoft word tutorial formatting headings tables pdf export', 'Document styles, spacing, tables, and PDF export', 1),
      ytSearch('Hindi', 'MS Word Complete Beginner Formatting in Hindi (Search)', 'Hindi Word Tutorials', 'ms word complete tutorial in hindi formatting page setup pdf', 'Formatting reports in MS Word in Hindi', 2)
    ],
    quiz: [
      q('wd5_q1', 'What is the cleanest way to start a new chapter at the top of the next page in Word?', ['Press Enter 15 times', 'Insert a Page Break (Ctrl+Enter)', 'Increase font size to 40pt', 'Press Tab repeatedly'], 1, 'A Page Break (Ctrl+Enter) keeps your next section anchored neatly at the top of a new page even after edits.'),
      q('wd5_q2', 'Why should you export an assignment to PDF before submitting online?', ['PDF files cannot contain text', 'PDF preserves exact fonts, layout, and page breaks across all devices', 'PDF makes files 10x larger', 'PDF automatically writes a summary'], 1, 'PDF locks layout identically regardless of which computer or phone opens it.'),
      q('wd5_q3', 'Why are built-in Heading Styles better than manually bolding text?', ['They save battery', 'They keep formatting uniform and allow automatic Table of Contents generation', 'They turn off spellcheck', 'They remove margins'], 1, 'Heading styles carry structural meaning as well as consistent styling.')
    ]
  },

  ppt_6: {
    contentSections: [
      {
        heading: 'Slides Support the Speaker—They Are Not a Script',
        body: 'The most common mistake in student presentations is pasting entire paragraphs onto slides and reading aloud word-for-word. Slides should act like visual billboards: short phrases, clear diagrams, and one central takeaway per slide so your audience listens to YOU.'
      },
      {
        heading: 'The 6×6 Rule & Visual Contrast',
        body: 'Keep slides focused with the 6×6 guideline: maximum 6 bullet lines per slide and roughly 6 words per line. Use large fonts (24pt+ for body, 36pt+ for titles), strong dark-on-light or light-on-dark contrast, and crisp icons or charts.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Designing clean, high-impact visual slides that highlight core ideas instead of overcrowding the screen with text.',
      whyImportant: 'Strong slide design makes school seminars, science fairs, and future college project pitches memorable and clear.',
      howItWorks: 'Effective decks follow a 3-act arc: Hook/Title → 3–5 Focused Core Slides (1 idea per slide) → Clear Conclusion/Takeaway, supported by readable typography and uncluttered spacing.',
      stepByStep: [
        'Write your 1-sentence goal before opening PowerPoint or Google Slides.',
        'Start with a Title Slide showing Topic, Your Name, and Class/Stream.',
        'Apply the 6×6 Rule: trim long sentences down to 4–6 keyword phrases per bullet.',
        'Use at least 24pt body font so the back row of the classroom can read easily.',
        'Replace one text-heavy slide with a clean diagram, table, or photo.'
      ],
      keyTerms: [
        { term: '6×6 Rule', definition: 'At most 6 bullets per slide and ~6 words per bullet to prevent text walls.' },
        { term: 'Visual Hierarchy', definition: 'Using size, weight, and spacing so the audience sees the title first and key chart second.' },
        { term: 'White Space', definition: 'Intentional empty breathing room around elements so slides feel calm and readable.' }
      ],
      realLifeExamples: [
        'A 5-slide science seminar on Solar Energy featuring 1 clean bar chart instead of 200 words.',
        'Using speaker notes below the slide for detailed facts while keeping the projected slide minimalist.'
      ],
      whereUsed: ['Class seminars', 'Science exhibitions', 'Hackathon & startup pitches', 'College project vivas'],
      commonMistakesOrLimitations: [
        'Pasting full Wikipedia paragraphs in tiny 12pt text and reading off the screen.',
        'Adding distracting spinning animations or neon yellow text on white backgrounds.'
      ],
      recap: 'One idea per slide, large readable fonts, strong contrast, and the 6×6 rule keep audience eyes on your message.'
    },
    mindMap: {
      centralTopic: 'Clean Slide Design',
      branches: [
        { title: '6×6 Discipline', subtopics: ['Max 6 Bullets/Slide', 'Max ~6 Words/Bullet', 'Put Scripts in Notes'] },
        { title: 'Typography & Color', subtopics: ['24pt+ Body Font', 'High Text Contrast', 'Consistent Palette'] },
        { title: 'Story Arc', subtopics: ['Clear Title Hook', '1 Core Idea per Slide', 'Memorable Conclusion'] },
        { title: 'Visual Balance', subtopics: ['Generous White Space', 'Relevant Charts/Icons', 'Avoid Flashy Clutter'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Build a clean 4-slide seminar outline applying the 6×6 rule.',
      steps: [
        'Pick a topic (e.g., "Renewable Energy in India" or "How UPI Works").',
        'Design Slide 1 (Title + Subtitle), Slide 2 (Problem / Need), Slide 3 (How It Works — 4 short bullets), Slide 4 (Conclusion / Takeaway).',
        'Verify every bullet is 6 words or fewer and body text is at least 24pt.',
        'Move extra spoken details into the Speaker Notes pane.'
      ],
      realLifeTask: 'Stand up and deliver your 4 slides aloud in 90 seconds without reading the screen directly.'
    },
    youtubeResources: [
      ytSearch('English', 'How to Avoid Death by PowerPoint & Design Clean Slides (Search)', 'David JP Phillips / Kevin Stratvert', 'powerpoint presentation design tips beginners clean slides 6x6 rule', 'Visual hierarchy, slide contrast, and minimalist layout', 1),
      ytSearch('Hindi', 'PowerPoint Slide Design Tips for Students in Hindi (Search)', 'Hindi Presentation Tutorials', 'powerpoint presentation tips and slide design in hindi', 'Beginner PowerPoint deck workflow in Hindi', 2)
    ],
    quiz: [
      q('ppt6_q1', 'What does the 6×6 rule in PowerPoint design recommend?', ['6 animations and 6 colors per slide', 'Max 6 bullets per slide, max ~6 words per bullet', 'Always have exactly 6 slides in every talk', 'Use size 6 font'], 1, 'The 6×6 guideline keeps slides scannable and free of long text walls.'),
      q('ppt6_q2', 'Where should detailed statistics or full speaking reminders go during a presentation?', ['In 10pt text on the main slide', 'Inside Speaker Notes while the slide stays clean', 'Hidden behind images', 'Only in the email subject'], 1, 'Speaker notes store talking details for you while keeping audience slides uncluttered.'),
      q('ppt6_q3', 'What minimum body font size helps ensure classroom slides stay readable from the back row?', ['10pt', '12pt', '24pt or larger', '8pt'], 2, '24pt or larger ensures audiences can read slides effortlessly without squinting.')
    ]
  },

  prod_7: {
    contentSections: [
      {
        heading: 'Why Cloud Storage Beats Pen Drives Alone',
        body: 'If your pen drive gets lost or your laptop crashes the night before submission, years of notes vanish. Cloud storage (Google Drive, Microsoft OneDrive) saves an encrypted backup on remote servers so you can open your exact files safely from school PCs, home laptops, or your phone.'
      },
      {
        heading: 'Smart Sharing & Version History',
        body: 'Instead of emailing 5 confusing versions ("Notes_final_v3_NEW.docx"), one cloud link keeps everyone on the latest document. Always check Permissions before sharing: give classmates "Viewer" or "Commenter" access unless they truly need "Editor" rights.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Saving, organizing, backing up, and safely sharing documents online across devices using cloud services.',
      whyImportant: 'Protects notes against device failure, simplifies group assignments, and lets you study seamlessly anywhere.',
      howItWorks: 'Files uploaded to Google Drive or OneDrive sync over the internet to secure servers. Every edit can be tracked in Version History, and access controls decide who can view, comment, or edit.',
      stepByStep: [
        'Create one top-level "Intermediate Study" folder inside Google Drive or OneDrive with subfolders per subject.',
        'Upload important PDFs, practical records, and scanned certificates.',
        'Test Share → Restricted vs "Anyone with link" and choose Viewer / Commenter / Editor carefully.',
        'Check Version History on a shared document to see how previous edits can be restored.',
        'Enable 2-Step Verification (2FA) on your Google/Microsoft account so your cloud drive stays locked.'
      ],
      keyTerms: [
        { term: 'Cloud Sync', definition: 'Automatic mirroring of files between your device and secure online servers.' },
        { term: 'Access Permission', definition: 'Controlling whether recipients are Viewers (read-only), Commenters, or Editors.' },
        { term: 'Version History', definition: 'A timeline of past saved snapshots letting you undo accidental deletions.' }
      ],
      realLifeExamples: [
        'Sharing a read-only ("Viewer") Google Drive folder of class notes with your study group.',
        'Co-editing one science project slide deck simultaneously with 3 teammates from different homes.'
      ],
      whereUsed: ['Group school projects', 'Certificate & marksheet backup', 'Remote internships', 'Multi-device study'],
      commonMistakesOrLimitations: [
        'Setting sensitive personal documents to "Anyone with the link can Edit" instead of "Restricted".',
        'Relying on cloud access without checking offline availability before traveling.'
      ],
      recap: 'Organize cloud folders neatly, protect your account with 2FA, and choose the least-permissive share level (Viewer vs Editor) needed.'
    },
    mindMap: {
      centralTopic: 'Cloud Storage & Collaboration',
      branches: [
        { title: 'Safe Backup', subtopics: ['Google Drive / OneDrive', 'Access From Any Device', 'Protects Against Crashes'] },
        { title: 'Sharing Controls', subtopics: ['Viewer (Read-Only)', 'Commenter (Feedback)', 'Editor (Full Changes)'] },
        { title: 'Teamwork Tools', subtopics: ['Real-Time Co-Editing', 'Comments & @Mentions', 'Restore Version History'] },
        { title: 'Cloud Hygiene', subtopics: ['Folder Naming Rules', '2-Step Account Security', 'Clean Out Old Trash'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Set up a structured study cloud folder and test Viewer vs Editor link permissions safely.',
      steps: [
        'Create a folder named "Class_Study_Backup" in Google Drive or OneDrive.',
        'Add 2 subfolders inside it (e.g., "Concept_Notes" and "Project_Files") and upload 1 sample PDF or note.',
        'Open the Share dialog and inspect the difference between "Restricted", "Viewer", and "Editor".',
        'Mark one important file "Available Offline" on your device or phone.'
      ],
      realLifeTask: 'Audit your existing Drive/OneDrive for any old assignments accidentally shared publicly as "Editor" and tighten them to "Viewer" or "Restricted".'
    },
    youtubeResources: [
      ytSearch('English', 'Google Drive & Cloud Collaboration Tutorial (Search)', 'Kevin Stratvert / GCFGlobal', 'google drive tutorial for beginners file sharing permissions organization', 'Cloud folders, link permissions, and collaboration', 1),
      ytSearch('Hindi', 'Google Drive & Cloud Storage Complete Guide in Hindi (Search)', 'Hindi Tech Tutorials', 'google drive kaise use kare cloud storage file sharing in hindi', 'Using Google Drive safely in Hindi', 2)
    ],
    quiz: [
      q('prod7_q1', 'You want classmates to read your revision PDF without changing or deleting anything. Which permission should you grant?', ['Editor', 'Owner', 'Viewer', 'Admin'], 2, 'Viewer lets recipients read and view without editing your original file.'),
      q('prod7_q2', 'If a teammate accidentally deletes a page in a shared cloud document, how can you recover it?', ['Buy a new computer', 'Restore an earlier snapshot from Version History', 'Re-type everything from memory', 'Change the filename'], 1, 'Cloud suites save automatic Version History snapshots you can restore in seconds.'),
      q('prod7_q3', 'Which security step best protects all documents inside your Google Drive or OneDrive?', ['Using "123456" as password', 'Enabling 2-Step Verification (2FA) on your account', 'Sharing every link publicly', 'Writing passwords in a shared doc'], 1, '2FA prevents unauthorized login even if someone guesses your password.')
    ]
  },

  // ================= MODULE 5: GENERAL KNOWLEDGE & CURRENT AFFAIRS =================
  gk_1: {
    contentSections: [
      {
        heading: 'Three Pillars That Balance Power',
        body: 'India’s Constitution prevents any single authority from holding unchecked power by dividing government into three pillars: the Legislature (Parliament makes laws), the Executive (President, Prime Minister, and Council of Ministers implement laws), and an independent Judiciary (Supreme Court and High Courts protect justice and constitutional rights).'
      },
      {
        heading: 'Fundamental Rights vs Fundamental Duties',
        body: 'Part III guarantees 6 Fundamental Rights to protect every citizen—Right to Equality, Right to Freedom, Right against Exploitation, Right to Freedom of Religion, Cultural & Educational Rights, and Right to Constitutional Remedies. In return, Article 51A reminds citizens of 11 Fundamental Duties such as respecting the Constitution, protecting the environment, and promoting harmony.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'The supreme written law of India defining how the nation is governed, how power is balanced, and what rights every citizen holds.',
      whyImportant: 'Builds responsible citizenship and forms the backbone of general awareness in CUET, UPSC, SSC, CLAT, and state exams.',
      howItWorks: 'Adopted on 26 November 1949 and enforced on 26 January 1950 (Republic Day), with Dr. B.R. Ambedkar chairing the Drafting Committee. Every law passed by Parliament must align with the Constitution, or courts can strike it down.',
      stepByStep: [
        'Read the Preamble first: it declares India Sovereign, Socialist, Secular, Democratic, Republic.',
        'Connect the 3 Pillars: Legislature (makes laws) → Executive (runs government) → Judiciary (judges fairness).',
        'Memorize the 6 Fundamental Rights in order using daily examples.',
        'Notice how Fundamental Rights are court-enforceable, whereas Fundamental Duties guide civic responsibility.'
      ],
      keyTerms: [
        { term: 'Preamble', definition: 'The introductory statement summarizing India’s core values: Justice, Liberty, Equality, Fraternity.' },
        { term: 'Legislature (Parliament)', definition: 'Lok Sabha (House of the People), Rajya Sabha (Council of States), and the President.' },
        { term: 'Constitutional Remedies (Art. 32)', definition: 'The right allowing citizens to approach the Supreme Court if Fundamental Rights are violated.' }
      ],
      realLifeExamples: [
        'Right to Equality ensures equal eligibility in public school admissions and exams regardless of caste or gender.',
        'An independent Supreme Court hearing a petition protecting citizens’ freedom of expression or privacy.'
      ],
      whereUsed: ['Civic life & voting', 'CUET, CLAT & UPSC prep', 'Understanding news & new laws', 'School debates'],
      commonMistakesOrLimitations: [
        'Confusing 26 November (Constitution Day—adopted 1949) with 26 January (Republic Day—came into effect 1950).',
        'Mixing up the 7 original rights with the current 6 Fundamental Rights (Right to Property is now a legal right, not a Fundamental Right).'
      ],
      recap: 'Adopted in 1949 and enforced on 26 Jan 1950, India’s Constitution balances 3 branches of government and protects 6 Fundamental Rights.'
    },
    mindMap: {
      centralTopic: 'Indian Constitution & Governance',
      branches: [
        { title: 'Origins & Preamble', subtopics: ['Drafted by Dr. Ambedkar', '26 Nov 1949 Adopted', '26 Jan 1950 Enforced', 'Justice, Liberty, Equality'] },
        { title: '3 Pillars of State', subtopics: ['Legislature (Parliament)', 'Executive (PM & Cabinet)', 'Judiciary (Supreme Court)'] },
        { title: '6 Fundamental Rights', subtopics: ['Equality & Freedom', 'Against Exploitation', 'Religion & Culture', 'Constitutional Remedies'] },
        { title: 'Civic Balance', subtopics: ['11 Fundamental Duties', 'Federal Centre & States', 'Right to Vote (18+)'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Map the 3 government pillars and match all 6 Fundamental Rights to everyday school/civic situations.',
      steps: [
        'Write down the Preamble keywords and check what each word ("Secular", "Democratic", "Republic") means in plain English.',
        'List all 6 Fundamental Rights and write one real-world example beside each.',
        'Identify your state’s High Court and India’s two Houses of Parliament (Lok Sabha & Rajya Sabha).'
      ],
      realLifeTask: 'Pick one recent news headline about a new Parliament law or Supreme Court ruling and label whether it involves the Legislature, Executive, or Judiciary.'
    },
    youtubeResources: [
      ytSearch('English', 'Indian Constitution Basics: Preamble, Rights & 3 Pillars (Search)', 'StudyIQ / Unacademy', 'indian constitution basics preamble fundamental rights parliament explained', 'Preamble, 6 Fundamental Rights, and 3 governance pillars', 1),
      ytSearch('Hindi', 'Bhartiya Samvidhan Basics in Hindi (Search)', 'Hindi Polity Tutorials', 'bhartiya samvidhan preamble fundamental rights parliament in hindi', 'Clear Constitution overview in Hindi', 2)
    ],
    quiz: [
      q('gk1_q1', 'Who served as the Chairman of the Drafting Committee of the Indian Constitution?', ['Mahatma Gandhi', 'Dr. B.R. Ambedkar', 'Sardar Patel', 'Dr. Rajendra Prasad'], 1, 'Dr. B.R. Ambedkar chaired the Drafting Committee, while Dr. Rajendra Prasad was President of the Constituent Assembly.'),
      q('gk1_q2', 'Which branch of government interprets laws and protects citizens’ Fundamental Rights?', ['Legislature', 'Executive', 'Judiciary', 'Election Commission'], 2, 'The independent Judiciary (Supreme Court and High Courts) interprets laws and safeguards rights.'),
      q('gk1_q3', 'Why is 26 January celebrated as India’s Republic Day?', ['Independence Act was signed', 'The Constitution came fully into effect on 26 January 1950', 'Parliament first met in 1960', 'First railway line opened'], 1, 'Though adopted on 26 Nov 1949, the Constitution came into force on 26 January 1950.')
    ]
  },

  gk_2: {
    contentSections: [
      {
        heading: 'What GDP Really Measures',
        body: 'Gross Domestic Product (GDP) is the total rupee value of all final goods (cars, clothes, laptops) and services (healthcare, banking, software) produced inside a country in one year. Notice the word "final"—we count the finished bread loaf, not the flour separately, so nothing is counted twice.'
      },
      {
        heading: 'Inflation & the Role of the RBI',
        body: 'Inflation is the steady rise in general prices over time: if milk and bus tickets cost 6% more this year, the same ₹100 note buys slightly less. The Reserve Bank of India (RBI) acts as India’s central bank—managing currency notes, supervising banks, and adjusting interest rates (Repo Rate) to keep inflation moderate.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Core macroeconomic ideas—GDP, Inflation, Banking, and National Budget—explained through everyday household prices.',
      whyImportant: 'Helps you understand news about Union Budgets, rising prices, interest rates, and job growth.',
      howItWorks: 'Higher production across farming, factories, and services grows GDP. When demand rises faster than supply, prices rise (inflation), prompting the RBI to balance money supply and loan interest rates.',
      stepByStep: [
        'Compare a country’s GDP to a family’s total annual income from work and services.',
        'Check CPI (Consumer Price Index) to see how food, fuel, and rent costs affect regular households.',
        'Understand Repo Rate: the interest rate at which RBI lends money to commercial banks.',
        'Notice how higher interest rates slow excess borrowing and cool down rapid inflation.'
      ],
      keyTerms: [
        { term: 'GDP (Gross Domestic Product)', definition: 'Total market value of final goods and services produced inside a nation in a given period.' },
        { term: 'Inflation', definition: 'General rise in prices causing each rupee’s purchasing power to fall slightly.' },
        { term: 'RBI (Reserve Bank of India)', definition: 'India’s central bank regulating currency, banks, UPI oversight, and monetary policy.' }
      ],
      realLifeExamples: [
        'Comparing what ₹100 bought 5 years ago versus today shows inflation in everyday groceries.',
        'When RBI raises the Repo Rate, home and car loan EMIs from banks become slightly costlier.'
      ],
      whereUsed: ['Reading Union Budget news', 'Commerce & Economics classes', 'Personal savings decisions', 'Competitive exams'],
      commonMistakesOrLimitations: [
        'Thinking GDP measures how evenly wealth is shared—high GDP alone does not show inequality or environmental health.',
        'Confusing the RBI (central bank for banks) with commercial banks like SBI or HDFC where people hold savings accounts.'
      ],
      recap: 'GDP tracks national output, inflation tracks rising living costs, and the RBI balances money flow to keep the economy steady.'
    },
    mindMap: {
      centralTopic: 'Economy Fundamentals',
      branches: [
        { title: 'GDP Growth', subtopics: ['Final Goods & Services', 'Agriculture, Industry, Services', 'Annual Output Measure'] },
        { title: 'Inflation', subtopics: ['Rising Price Level', 'Purchasing Power Drop', 'CPI Basket (Food/Fuel)'] },
        { title: 'RBI & Banking', subtopics: ['Central Bank Role', 'Repo Rate Control', 'Commercial Bank Supervision'] },
        { title: 'Union Budget', subtopics: ['Tax Revenue', 'Public Spending (Roads/Edu)', 'Fiscal Deficit Basics'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Compare everyday price inflation and inspect RBI’s basic functions.',
      steps: [
        'Ask parents or check grocery bills for 3 everyday items (milk, notebook, bus fare) today versus 3–4 years ago.',
        'Calculate the approximate percentage price rise using (New - Old) / Old × 100.',
        'Look up India’s latest annual GDP growth rate and current RBI Repo Rate from an official RBI or PIB summary.'
      ],
      realLifeTask: 'Explain in 3 simple sentences why high inflation hurts people who keep all savings in cash under a mattress rather than earning interest.'
    },
    youtubeResources: [
      ytSearch('English', 'GDP, Inflation & Central Bank Basics Explained (Search)', 'Khan Academy / Economics Explained', 'gdp and inflation explained simply for beginners rbi repo rate', 'GDP, inflation, purchasing power, and central banking', 1),
      ytSearch('Hindi', 'GDP, Inflation & RBI Basics in Hindi (Search)', 'Hindi Economics Tutorials', 'what is gdp inflation and rbi repo rate explained in hindi', 'Beginner Indian economy concepts in Hindi', 2)
    ],
    quiz: [
      q('gk2_q1', 'Why does GDP count only "final" goods and services?', ['Intermediate parts have zero value', 'To avoid counting the same raw material multiple times', 'Factories only sell final goods', 'It makes math shorter'], 1, 'Counting wheat, flour, AND bread separately would triple-count the same value.'),
      q('gk2_q2', 'When inflation rises sharply, what happens to the purchasing power of ₹500?', ['It buys more goods', 'It buys fewer goods than before', 'It stays identical forever', 'The note expires'], 1, 'As prices increase, a fixed amount of money purchases slightly less.'),
      q('gk2_q3', 'Which institution serves as India’s central bank setting monetary policy and Repo Rate?', ['State Bank of India', 'SEBI', 'Reserve Bank of India (RBI)', 'NITI Aayog'], 2, 'The RBI is India’s central bank overseeing currency, banking regulation, and monetary policy.')
    ]
  },

  gk_3: {
    contentSections: [
      {
        heading: 'India’s Space Milestones: From Aryabhata to Moon & Sun',
        body: 'Starting in 1969, ISRO grew from launching lightweight rockets on bicycles to leading deep-space exploration. In August 2023, Chandrayaan-3 made India the first nation to achieve a controlled soft landing near the Moon’s south pole—a region studied for water ice. Shortly after, Aditya-L1 traveled 1.5 million km toward the Sun to monitor solar storms continuously.'
      },
      {
        heading: 'Everyday Science & Tech Around You',
        body: 'Space and research missions aren’t just about distant planets—satellites power weather cyclone warnings, GPS navigation, rural tele-education, and crop-health mapping for Indian farmers.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Landmark scientific breakthroughs and India’s modern space, energy, and digital science achievements.',
      whyImportant: 'Inspires STEM curiosity and connects textbook Physics and Biology directly to national innovations.',
      howItWorks: 'Launch vehicles like PSLV and LVM3 lift satellites into Earth orbit or planetary trajectories. Scientific payloads collect imaging, radiation, and mineral data and beam it back to ground stations.',
      stepByStep: [
        'Distinguish Launch Vehicles (rockets like PSLV, GSLV, LVM3) from Payloads (satellites/rovers like Vikram & Pragyan).',
        'Remember key milestones: Chandrayaan-1 (water molecules on Moon), Mangalyaan (Mars orbit on first try), Chandrayaan-3 (lunar south pole landing).',
        'Connect Aditya-L1 to Lagrange Point 1—an orbital spot with an uninterrupted view of the Sun.',
        'Explore Gaganyaan—India’s upcoming human spaceflight readiness mission.'
      ],
      keyTerms: [
        { term: 'ISRO', definition: 'Indian Space Research Organisation, India’s national space agency headquartered in Bengaluru.' },
        { term: 'PSLV & LVM3', definition: 'Reliable Indian launch rockets carrying satellites and heavy spacecraft into orbit.' },
        { term: 'Lagrange Point (L1)', definition: 'A balanced gravity spot between Earth and Sun where Aditya-L1 observes the Sun 24×7.' }
      ],
      realLifeExamples: [
        'INSAT weather satellites giving early cyclone warnings saving coastal lives in Odisha and Andhra Pradesh.',
        'NavIC satellites providing regional positioning and navigation across India.'
      ],
      whereUsed: ['Weather & disaster alerts', 'Telecommunications & DTH', 'Clean solar & nuclear energy', 'Biotech & vaccines'],
      commonMistakesOrLimitations: [
        'Mixing up the lander name (Vikram) and the rover name (Pragyan) on Chandrayaan-3.',
        'Thinking Aditya-L1 landed on the Sun—it orbits safely at L1, ~1.5 million km from Earth, far from the Sun’s surface.'
      ],
      recap: 'From Chandrayaan-3 at the lunar south pole to Aditya-L1 watching solar storms, Indian science pairs cost-effective engineering with real-world impact.'
    },
    mindMap: {
      centralTopic: 'Science, Tech & ISRO',
      branches: [
        { title: 'Lunar & Solar Missions', subtopics: ['Chandrayaan-3 (Vikram/Pragyan)', 'Lunar South Pole First', 'Aditya-L1 Solar Study'] },
        { title: 'Launch Rockets', subtopics: ['PSLV (Workhorse)', 'GSLV Cryogenic', 'LVM3 Heavy Lift'] },
        { title: 'Everyday Satellites', subtopics: ['Cyclone Weather Alerts', 'NavIC Navigation', 'Crop & Forest Mapping'] },
        { title: 'Future Frontiers', subtopics: ['Gaganyaan Human Flight', 'Quantum & Green Hydrogen', 'Semiconductor Tech'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Create a 4-mission ISRO timeline card connecting each mission to its scientific purpose.',
      steps: [
        'Note down 4 ISRO milestones: Mangalyaan (Mars), Chandrayaan-3 (Moon), Aditya-L1 (Sun), and Gaganyaan (Crew Safety).',
        'Write 1 simple sentence beside each explaining WHY scientists launched it.',
        'Check how INSAT weather satellites help local farmers or fishermen in your state.'
      ],
      realLifeTask: 'Visit ISRO’s official mission gallery online and identify which rocket (PSLV vs LVM3) launched each mission.'
    },
    youtubeResources: [
      ytSearch('English', 'ISRO Missions: Chandrayaan-3 & Aditya-L1 Explained (Search)', 'ISRO / Science Channels', 'isro chandrayaan 3 aditya l1 pslv lvm3 explained simply', 'Overview of ISRO launch vehicles and missions', 1),
      ytSearch('Hindi', 'ISRO Space Missions Explained in Hindi (Search)', 'Hindi Science Tutorials', 'isro missions chandrayaan 3 aditya l1 gaganyaan explained in hindi', 'Indian space science achievements in Hindi', 2)
    ],
    quiz: [
      q('gk3_q1', 'What made India’s Chandrayaan-3 mission historically unique in August 2023?', ['First rocket ever launched', 'First controlled soft landing near the Moon’s south pole', 'First satellite around Jupiter', 'First submarine test'], 1, 'India became the first country to soft-land near the lunar south pole.'),
      q('gk3_q2', 'What does the Aditya-L1 spacecraft primarily study?', ['Ocean depth on Earth', 'Solar activity and space weather from Lagrange Point 1', 'Mars craters', 'Deep sea volcanoes'], 1, 'Aditya-L1 observes the Sun’s corona and solar winds continuously from L1.'),
      q('gk3_q3', 'How do weather satellites directly protect communities on Earth?', ['By stopping rain completely', 'By tracking cyclones early for timely evacuation', 'By making internet free everywhere', 'By cooling oceans'], 1, 'Satellite imaging tracks storms days ahead, giving authorities time to issue warnings.')
    ]
  },

  gk_4: {
    contentSections: [
      {
        heading: 'Himalayan vs Peninsular Rivers of India',
        body: 'India’s rivers fall into two clear families. Himalayan rivers (Indus, Ganga, Brahmaputra) are snow-fed and glacier-fed, so they flow year-round. Peninsular rivers (Godavari, Krishna, Kaveri, Narmada, Tapi) depend mostly on monsoon rains; most flow eastward into the Bay of Bengal, while Narmada and Tapi flow westward into the Arabian Sea.'
      },
      {
        heading: 'Oceans, Continents & Geographic Landmarks',
        body: 'Earth has 7 continents and 5 oceans, with the Pacific Ocean covering nearly a third of the planet. India’s borders span the Himalayan peaks in the north, the Thar Desert in the west, the Deccan Plateau in the center, and a 7,500+ km coastline touching the Arabian Sea, Indian Ocean, and Bay of Bengal.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Understanding Earth’s continents, oceans, mountains, and India’s major river systems and physical regions.',
      whyImportant: 'Explains monsoon rainfall, agriculture, dams, and ports, and appears frequently in competitive exams.',
      howItWorks: 'Slope and rainfall shape river paths. Steep Himalayan valleys create fertile northern plains via sediment, while ancient hard rock in the Deccan slopes gently east toward the Bay of Bengal.',
      stepByStep: [
        'Divide Indian rivers into North (Himalayan: Indus, Ganga, Brahmaputra) and South (Peninsular).',
        'Remember key peninsular rivers flowing East: Mahanadi, Godavari ("Dakshin Ganga"), Krishna, Kaveri.',
        'Remember key rivers flowing West into the Arabian Sea: Narmada and Tapi.',
        'Locate India’s neighboring countries and major mountain ranges (Himalayas, Western Ghats, Eastern Ghats, Aravallis).'
      ],
      keyTerms: [
        { term: 'Perennial River', definition: 'A river flowing all year thanks to melting mountain snow plus rain (e.g., Ganga).' },
        { term: 'Delta vs Estuary', definition: 'East-flowing rivers build fertile fan-shaped deltas; swift west-flowing rivers like Narmada form estuaries.' },
        { term: 'Deccan Plateau', definition: 'Large elevated triangular plateau covering much of southern and central India.' }
      ],
      realLifeExamples: [
        'Tracing the Godavari from Trimbakeshwar (Maharashtra) across Telangana and Andhra Pradesh into the Bay of Bengal.',
        'Seeing how Western Ghats trap monsoon clouds, giving heavy rainfall to Kerala and coastal Karnataka.'
      ],
      whereUsed: ['Environmental & water awareness', 'Agriculture & dam projects', 'Board Geography & GK quizzes', 'Travel & map reading'],
      commonMistakesOrLimitations: [
        'Thinking ALL Indian rivers flow into the Bay of Bengal—Narmada, Tapi, and Indus flow west toward the Arabian Sea.',
        'Confusing the Nile/Amazon world records with India’s longest river (Ganga inside India; Godavari longest in Peninsular India).'
      ],
      recap: 'Snow-fed Himalayan rivers flow year-round while rain-fed Peninsular rivers shape India’s Deccan agriculture—with East-flowing deltas and West-flowing Narmada & Tapi.'
    },
    mindMap: {
      centralTopic: 'Geography & Indian Rivers',
      branches: [
        { title: 'Himalayan Rivers', subtopics: ['Indus System', 'Ganga (Longest in India)', 'Brahmaputra (Perennial)'] },
        { title: 'Peninsular Rivers', subtopics: ['Godavari (Dakshin Ganga)', 'Krishna & Kaveri (East)', 'Narmada & Tapi (West)'] },
        { title: 'Physical India', subtopics: ['Himalayas & Plains', 'Thar Desert & Deccan', 'Western & Eastern Ghats'] },
        { title: 'World Map Basics', subtopics: ['7 Continents', 'Pacific (Largest Ocean)', 'Tropic of Cancer Across India'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Trace 6 major Indian rivers and identify their origin and sea destination.',
      steps: [
        'Draw or open a blank outline map of India.',
        'Mark Ganga, Brahmaputra, Godavari, Krishna, Kaveri, and Narmada with arrows showing flow direction.',
        'Circle which sea each river meets (Bay of Bengal on the East vs Arabian Sea on the West).'
      ],
      realLifeTask: 'Find out which river basin supplies drinking or irrigation water to your own district or nearest major city.'
    },
    youtubeResources: [
      ytSearch('English', 'Indian River Systems & Physical Geography Map Overview (Search)', 'Amit Sengupta / StudyIQ', 'indian river system map ganga godavari krishna narmada geography', 'Himalayan and Peninsular rivers mapped clearly', 1),
      ytSearch('Hindi', 'Bharat Ki Nadiyan (Indian Rivers Map) in Hindi (Search)', 'Hindi Geography Tutorials', 'bharat ki nadiyan indian rivers system map in hindi', 'Indian rivers and ghats mapped in Hindi', 2)
    ],
    quiz: [
      q('gk4_q1', 'Which major peninsular river is known as "Dakshin Ganga" and is the longest river in South India?', ['Kaveri', 'Narmada', 'Godavari', 'Tapi'], 2, 'The Godavari is the longest river in Peninsular India and second longest in India after the Ganga.'),
      q('gk4_q2', 'Unlike Godavari and Krishna, which pair of major rivers flows westward into the Arabian Sea?', ['Mahanadi & Kaveri', 'Narmada & Tapi', 'Ganga & Yamuna', 'Godavari & Penna'], 1, 'Narmada and Tapi flow westward through rift valleys into the Arabian Sea.'),
      q('gk4_q3', 'Why do Himalayan rivers continue flowing even in peak summer before the monsoon?', ['Sea water flows backward', 'Melting Himalayan snow and glaciers feed them year-round', 'They only flow underground', 'Dams create water out of air'], 1, 'Himalayan rivers are perennial because they receive both glacial meltwater and monsoon rain.')
    ]
  },

  gk_5: {
    contentSections: [
      {
        heading: 'The 50 / 30 / 20 Budgeting Habit',
        body: 'Personal finance starts long before your first salary. Whenever you receive pocket money or stipend, split it purposefully: 50% for Needs (bus pass, textbooks, essential food), 30% for Wants (movies, outings, snacks), and at least 20% saved first before spending. Combined with compound interest, small early savings grow steadily over years.'
      },
      {
        heading: 'Golden Rules of UPI & Cyber-Payment Safety',
        body: 'The single biggest UPI scam trick is sending a fake "Collect Request" or telling you to enter your UPI PIN "to receive prize or refund money". Remember the unbreakable rule: You ONLY enter your UPI PIN when money LEAVES your account—NEVER to receive money!'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Practical money habits—budgeting, saving, understanding interest—paired with foolproof digital payment safety rules.',
      whyImportant: 'Protects students and families from rising UPI scams while building lifelong financial independence.',
      howItWorks: 'Simple Interest grows only on your original deposit; Compound Interest earns interest ON past interest too, accelerating long-term savings. Meanwhile, UPI uses encrypted bank-to-bank transfers protected by your device + secret 4/6-digit PIN.',
      stepByStep: [
        'Write down every small expense for 7 days to spot "invisible leaks" like impulse snacks.',
        'Apply 50/30/20: move your 20% savings aside on Day 1 instead of saving "whatever is left".',
        'Verify merchant name on screen before scanning any QR code.',
        'Never share OTPs, ATM PIN, CVV, or click unknown "KYC update / Prize won" SMS links.',
        'Report any accidental fraud immediately at cybercrime.gov.in or helpline 1930.'
      ],
      keyTerms: [
        { term: '50/30/20 Rule', definition: 'Simple budget split: 50% Needs, 30% Wants, 20% Savings/Goals.' },
        { term: 'Compound Interest', definition: 'Earning interest on both your original money and the interest already earned.' },
        { term: 'UPI PIN Rule', definition: 'PIN is strictly for sending payments—receiving money NEVER requires a PIN or OTP.' }
      ],
      realLifeExamples: [
        'Rejecting a scammer’s "Scan this QR / enter PIN to receive ₹2,000 OLX refund" call immediately.',
        'Comparing saving ₹500/month in a zero-interest jar vs a recurring bank deposit earning compound interest.'
      ],
      whereUsed: ['Student allowances', 'UPI shop payments', 'Bank savings accounts', 'Family cyber-safety awareness'],
      commonMistakesOrLimitations: [
        'Entering your UPI PIN on an incoming "Payment Request" notification thinking it deposits money into your account.',
        'Installing screen-sharing apps (AnyDesk/TeamViewer) when asked by unknown "bank customer care" callers.'
      ],
      recap: 'Pay yourself 20% first, let compound interest work early, and remember: UPI PIN and OTP are ONLY for spending—never for receiving.'
    },
    mindMap: {
      centralTopic: 'Financial Literacy & UPI Safety',
      branches: [
        { title: 'Smart Budgeting', subtopics: ['50% Essential Needs', '30% Personal Wants', '20% Save First'] },
        { title: 'Growth & Banking', subtopics: ['Savings Account Basics', 'Simple vs Compound Interest', 'Avoid Debt Traps'] },
        { title: 'UPI Safety Rules', subtopics: ['PIN Only to SEND Money', 'Never Scan QR to Receive', 'Check Receiver Name First'] },
        { title: 'Fraud Red Flags', subtopics: ['Fake KYC Urgent Calls', 'Never Share OTP/CVV', 'Helpline 1930 (India)'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Design a ₹3,000 monthly student budget and run a 3-point UPI scam spot-check.',
      steps: [
        'Split ₹3,000 into exact rupee amounts using the 50/30/20 rule (Needs ₹1,500, Wants ₹900, Savings ₹600).',
        'List 4 specific student items under Needs and 3 under Wants.',
        'Write down 3 red-flag phrases used by phone/UPI scammers and the exact safe action to take for each.'
      ],
      realLifeTask: 'Share the "Never enter UPI PIN to receive money + helpline 1930" rule with two family members today.'
    },
    youtubeResources: [
      ytSearch('English', 'Financial Literacy & UPI Scam Safety for Indian Students (Search)', 'Labour Law Advisor / Pranjal Kamra', 'financial literacy 50 30 20 rule and upi fraud prevention india', 'Budgeting basics, compounding, and UPI safety', 1),
      ytSearch('Hindi', '50/30/20 Budget & UPI Fraud Se Kaise Bache in Hindi (Search)', 'Indian Finance Hindi Tutorials', '50 30 20 budget rule and upi scam prevention in hindi', 'Student budgeting and digital payment safety in Hindi', 2)
    ],
    quiz: [
      q('gk5_q1', 'A stranger sends a UPI request saying "Enter your PIN to receive ₹1,500 cashback". What will actually happen if you enter your PIN?', ['You receive ₹1,500', '₹1,500 will be DEDUCTED from your bank account', 'Your bank rewards double', 'Nothing happens'], 1, 'Entering your UPI PIN authorizes money LEAVING your account, never arriving.'),
      q('gk5_q2', 'Under the 50/30/20 rule on a ₹2,000 allowance, how much goes straight to Savings?', ['₹200', '₹400', '₹600', '₹1,000'], 1, '20% of ₹2,000 equals ₹400 saved.'),
      q('gk5_q3', 'Which national helpline number in India should be called immediately if someone falls victim to financial cyber fraud?', ['1000', '1930', '8888', '1111'], 1, '1930 (along with cybercrime.gov.in) is India’s official cyber financial fraud helpline.')
    ]
  },

  gk_6: {
    contentSections: [
      {
        heading: 'How to Read Current Affairs Without Feeling Overwhelmed',
        body: 'Memorizing random disconnected headlines fails quickly. Instead, group news into 5 steady buckets: National Policy & Economy, Science & Space, Environment & Energy, International Summits, and Sports & Awards. Ask three questions for any big story: What happened? Why does it matter? Which static GK topic does it connect to?'
      },
      {
        heading: 'Media Literacy: Spotting Rumors vs Verified News',
        body: 'Before forwarding an alarming screenshot on WhatsApp, verify it with the SIFT habit: Stop → Investigate the original source → Find trusted coverage (PIB, DD News, The Hindu, BBC, Reuters) → Trace quotes back to primary data.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'A practical system to follow national/world events, verify reliable facts, and connect news to exams and career awareness.',
      whyImportant: 'Strong current awareness powers group discussions, interviews, essays, and general test sections.',
      howItWorks: 'Spending just 15 focused minutes daily scanning verified headlines + tagging them by theme builds deep knowledge effortlessly over 6 months without last-minute cramming.',
      stepByStep: [
        'Pick 1–2 reliable news summaries or official releases (such as PIB India / All India Radio summaries) instead of random forwards.',
        'Maintain a 5-section notebook or cloud doc (Policy, Economy, Science/Tech, World, Sports/Culture).',
        'Write a crisp 2-line summary in your own words: Fact + Impact.',
        'Cross-check dramatic social media claims across at least two independent credible outlets before believing or sharing.'
      ],
      keyTerms: [
        { term: 'Primary Source', definition: 'The original official announcement, report, or agency (e.g., PIB, ISRO, RBI) rather than hearsay.' },
        { term: 'Fact-Checking', definition: 'Verifying dates, quotes, and images against credible news archives before sharing.' },
        { term: 'Static–Current Link', definition: 'Connecting today’s headline (e.g., a Supreme Court verdict) back to a core Constitution or Geography concept.' }
      ],
      realLifeExamples: [
        'Linking a news story on India’s new solar park directly to renewable energy targets and geography.',
        'Checking PIB Fact Check before believing a viral rumor about board exam dates.'
      ],
      whereUsed: ['Entrance tests & CUET GK', 'College interviews & GDs', 'Essay writing', 'Smart digital citizenship'],
      commonMistakesOrLimitations: [
        'Trusting forwarded WhatsApp images or clickbait YouTube thumbnails without checking official sources.',
        'Trying to memorize every trivial detail instead of focusing on policy, science, and economic impact.'
      ],
      recap: 'Read verified sources for 15 minutes a day, link news back to core concepts, and check primary sources before sharing.'
    },
    mindMap: {
      centralTopic: 'Current Affairs & Fact Checking',
      branches: [
        { title: '5 News Buckets', subtopics: ['National & Policy', 'Economy & Markets', 'Science & Space', 'World & Sports'] },
        { title: '15-Min Daily Habit', subtopics: ['Pick Trusted Outlets', '2-Line Own Notes', 'Link Static Concepts'] },
        { title: 'SIFT Verification', subtopics: ['Stop Before Sharing', 'Investigate Source', 'Find Trusted Reports'] },
        { title: 'Official Channels', subtopics: ['PIB Releases', 'ISRO / RBI Bulletins', 'Reputed Newspapers'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Summarize 3 current news stories across different buckets and verify each from a primary/credible source.',
      steps: [
        'Pick 1 news item each from Science/Tech, Economy, and National/Education.',
        'Write a 2-sentence summary for each: (1) What happened, (2) Why it matters for citizens or students.',
        'Note the exact primary source or reputable outlet that confirmed the facts.'
      ],
      realLifeTask: 'Check PIB Fact Check or an official board website the next time a "Breaking exam date changed!" message circulates in a group chat.'
    },
    youtubeResources: [
      ytSearch('English', 'How to Cover Current Affairs & Verify News Smartly (Search)', 'StudyIQ / Sansad TV', 'how to study current affairs effectively for students fact checking', 'Structured daily current affairs method', 1),
      ytSearch('Hindi', 'Daily Current Affairs Notes Kaise Banaye in Hindi (Search)', 'Hindi Exam Guides', 'current affairs notes kaise banaye students in hindi', 'Building concise current affairs notes in Hindi', 2)
    ],
    quiz: [
      q('gk6_q1', 'You receive a viral WhatsApp screenshot claiming an exam was cancelled tonight. What is the safest first step?', ['Forward it to all classmates to warn them', 'Check the official board website or verified announcements before acting', 'Ignore exams completely', 'Post it as a reel'], 1, 'Always confirm critical announcements directly at the primary official source.'),
      q('gk6_q2', 'What does linking "Current Affairs" to "Static GK" mean?', ['Only reading news from 1950', 'Connecting today’s headline (e.g., RBI rate change) to underlying textbook concepts', 'Memorizing newspaper ad prices', 'Deleting old notes'], 1, 'Connecting news to core concepts helps you understand and remember both effortlessly.'),
      q('gk6_q3', 'Which note-taking method works best for long-term current affairs retention?', ['Copying entire 1,000-word articles', 'Writing 2-line Fact + Impact summaries grouped into 5 clear themes', 'Saving 500 unorganized screenshots', 'Reading only once a year'], 1, 'Short thematic notes make revision fast and effective.')
    ]
  },

  // ================= MODULE 6: STREAM KNOWLEDGE — MPC =================
  mpc_1: {
    contentSections: [
      {
        heading: 'From Maths Equations to Computer Algorithms',
        body: 'An algorithm is simply a step-by-step recipe that guarantees an answer. If you know how to solve a quadratic equation ax² + bx + c = 0 on paper, turning those exact math steps into code (variables, conditions, and loops) lets a computer solve 10,000 equations in a blink.'
      },
      {
        heading: 'Three Building Blocks of Every Program',
        body: 'Nearly all programming—whether in Python, C++, or JavaScript—is built from three simple patterns: Sequence (step 1, step 2), Selection (if/else choices like checking discriminant D >= 0), and Iteration/Loops (repeating a calculation cleanly).'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Translating step-by-step mathematical and scientific logic into clear algorithms and starter computer programs.',
      whyImportant: 'Builds problem-solving muscle needed for engineering, physics simulations, JEE/GATE computer labs, and software careers.',
      howItWorks: 'Before touching the keyboard, programmers draw a flowchart or write plain-English pseudocode. Then they express those exact steps using variables, conditions (if/else), and loops in a language like Python.',
      stepByStep: [
        'Define Inputs (what values you start with, e.g., coefficients a, b, c) and Desired Output.',
        'Write pseudocode in plain English: e.g., Calculate D = b*b - 4*a*c.',
        'Add an If/Else check: if D < 0 report "No real roots", else compute (-b ± √D)/(2a).',
        'Trace your logic by hand with simple test numbers (a=1, b=-5, c=6 → roots 3 and 2) before running code.'
      ],
      keyTerms: [
        { term: 'Algorithm', definition: 'A finite, step-by-step sequence of clear instructions to solve a problem.' },
        { term: 'Variable', definition: 'A named container holding a changing value in memory (like velocity = 25).' },
        { term: 'Condition (If / Else)', definition: 'A branch allowing a program to choose different paths based on a test.' }
      ],
      realLifeExamples: [
        'Writing a short Python script to compute projectile range or quadratic roots automatically.',
        'A loop calculating compound interest year-by-year from Year 1 to Year 10.'
      ],
      whereUsed: ['B.Tech & Engineering labs', 'Physics & numerical simulations', 'Software development', 'Robotics & automation'],
      commonMistakesOrLimitations: [
        'Jumping straight into typing syntax without planning edge cases (like dividing by zero when a = 0).',
        'Assuming coding requires memorizing thousands of commands rather than understanding logic clearly.'
      ],
      recap: 'Good code starts with clear math logic: Variables store values, If/Else makes decisions, and Loops repeat work accurately.'
    },
    mindMap: {
      centralTopic: 'MPC Programming Awareness',
      branches: [
        { title: 'Algorithm Design', subtopics: ['Inputs & Outputs', 'Step-by-Step Pseudocode', 'Flowchart Logic'] },
        { title: 'Core Building Blocks', subtopics: ['Variables & Types', 'If / Else Conditions', 'For / While Loops'] },
        { title: 'STEM Connection', subtopics: ['Quadratic & Calculus Loops', 'Physics Motion Formulas', 'Python / C++ Tools'] },
        { title: 'Debugging Habit', subtopics: ['Dry-Run Test Cases', 'Check Divide-by-Zero', 'Fix Logic Errors First'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Design a clean pseudocode algorithm for solving quadratic equations including edge cases.',
      steps: [
        'Write Input steps for coefficients a, b, and c.',
        'Add an edge-case check: IF a == 0, print "Not a quadratic equation".',
        'Compute Discriminant D = b² - 4ac and branch for D > 0, D == 0, and D < 0.',
        'Dry-run your steps on paper using (a=1, b=-3, c=2) and (a=1, b=2, c=5).'
      ],
      realLifeTask: 'If you have access to a free online Python sandbox, type and test your quadratic solver with 3 equations from your Maths textbook.'
    },
    youtubeResources: [
      ytSearch('English', 'Python & Programming Logic for Beginners (Search)', 'freeCodeCamp / CS50', 'python programming basics algorithms variables if else loops beginners', 'Core programming logic and Python starter workflow', 1),
      ytSearch('Hindi', 'Coding & Algorithms Basics for Science Students in Hindi (Search)', 'CodeWithHarry / Apna College', 'programming logic and python basics for beginners in hindi', 'Beginner coding & algorithm fundamentals in Hindi', 2)
    ],
    quiz: [
      q('mpc1_q1', 'Before writing Python or C++ code for a math problem, what is the best first step?', ['Guess random lines', 'Plan the step-by-step algorithm and edge cases in plain English', 'Install 10 games', 'Skip testing'], 1, 'Planning inputs, steps, and edge cases prevents most bugs before coding begins.'),
      q('mpc1_q2', 'In a quadratic equation solver (ax² + bx + c = 0), which condition prevents a divide-by-zero crash?', ['Checking if c == 0', 'Checking if a == 0 before dividing by 2a', 'Checking if b > 10', 'Deleting negative signs'], 1, 'When a = 0, dividing by 2a fails and the equation is linear, not quadratic.'),
      q('mpc1_q3', 'Which programming block repeats a calculation 100 times without rewriting the line 100 times?', ['Comment', 'Loop (for / while)', 'Heading', 'Print statement'], 1, 'Loops execute repeated instructions cleanly.')
    ]
  },

  mpc_2: {
    contentSections: [
      {
        heading: 'How AI Tackles Massive Scientific Datasets',
        body: 'Modern physics experiments like CERN’s Large Hadron Collider or deep-sky telescopes produce millions of gigabytes of signals—far more than human scientists could ever inspect one by one. Machine learning models act as tireless assistants, filtering background noise to flag unusual particles, exoplanets, or new crystal structures.'
      },
      {
        heading: 'Simulations, Weather & Materials Discovery',
        body: 'By combining physics equations with AI pattern recognition, researchers simulate airflow over rocket wings, predict monsoon tracks faster, and discover new battery materials in months instead of decades.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Using artificial intelligence and data analytics to analyze experimental readings, speed up physics simulations, and uncover patterns in science.',
      whyImportant: 'Today’s engineers and scientists pair domain equations with data tools to solve real-world climate, energy, and aerospace problems.',
      howItWorks: 'Sensors and lab instruments capture numeric measurements or images. Data cleaning removes faulty readings, and ML models detect anomalies, fit curves, or run fast approximate physics simulations.',
      stepByStep: [
        'Collect clean experimental measurements (e.g., telescope brightness over time or sensor voltage).',
        'Clean missing or noisy spikes so faulty sensor readings do not mislead the analysis.',
        'Visualize trends using scatter plots and regression lines.',
        'Apply ML classifiers to flag rare events—like a planet dimming a distant star as it passes in front.'
      ],
      keyTerms: [
        { term: 'Scientific Simulation', definition: 'Testing virtual models of rockets, circuits, or weather on computers before physical builds.' },
        { term: 'Anomaly Detection', definition: 'Spotting unusual signals inside millions of normal lab readings.' },
        { term: 'Predictive Modeling', definition: 'Using past physical measurements to forecast future system behavior.' }
      ],
      realLifeExamples: [
        'Telescopes scanning light curves from thousands of stars to flag candidate exoplanets.',
        'Weather agencies running physics + AI atmospheric models to sharpen flood warnings.'
      ],
      whereUsed: ['Astrophysics & space research', 'Aerospace & CFD simulations', 'Battery & materials science', 'Climate forecasting'],
      commonMistakesOrLimitations: [
        'Believing AI replaces fundamental Physics or Mathematics—AI models still violate physical laws unless guided by scientific principles.',
        'Using noisy, uncalibrated sensor data without checking units first.'
      ],
      recap: 'AI accelerates scientific discovery by sifting huge lab datasets and speeding simulations—working hand-in-hand with solid Physics and Math.'
    },
    mindMap: {
      centralTopic: 'AI & Data in Science',
      branches: [
        { title: 'Why Science Needs Data', subtopics: ['Massive Telescope Data', 'Particle Detector Signals', 'Sensor Arrays'] },
        { title: 'Key Applications', subtopics: ['Exoplanet Spotting', 'Weather & Cyclone Models', 'New Battery Materials'] },
        { title: 'Analytics Workflow', subtopics: ['Clean Noisy Readings', 'Plot Trends & Fit Curves', 'Flag Rare Anomalies'] },
        { title: 'Human + Physics First', subtopics: ['Verify Units & Conservation Laws', 'Avoid Blind Black Boxes', 'Reproducible Experiments'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Trace how data analytics extracts a real scientific finding from noisy readings.',
      steps: [
        'Pick one scientific field (Astronomy, Weather Forecasting, or Renewable Grid Management).',
        'Write down what raw sensor data is collected (e.g., star brightness, wind pressure, solar voltage).',
        'Explain in 3 lines how plotting anomalies helps researchers spot an event early.',
        'List 1 risk if sensors were poorly calibrated.'
      ],
      realLifeTask: 'Explore a citizen-science project overview (like Galaxy Zoo) to see how humans and AI collaborate to classify telescope galaxies.'
    },
    youtubeResources: [
      ytSearch('English', 'How AI Helps Physics, Astronomy & Science Research (Search)', 'IBM Technology / Physics Channels', 'how artificial intelligence is used in science physics astronomy simulations', 'Real-world scientific AI applications', 1),
      ytSearch('Hindi', 'AI & Data Science in Scientific Research in Hindi (Search)', 'Hindi Tech & Science', 'ai and data science applications in space physics weather in hindi', 'Scientific analytics overview in Hindi', 2)
    ],
    quiz: [
      q('mpc2_q1', 'Why do observatories and particle labs rely on AI analytics?', ['To avoid building telescopes', 'Because experiments generate far too much data for manual human sorting', 'Because AI invents new physics laws automatically', 'To turn off computers'], 1, 'AI filters millions of sensor signals quickly so scientists can focus on rare, meaningful discoveries.'),
      q('mpc2_q2', 'In scientific data analytics, what happens if uncalibrated or faulty sensor spikes are not cleaned?', ['Graphs become cleaner', 'Models learn false patterns and give inaccurate results', 'Physics equations change', 'Memory doubles'], 1, 'Clean, well-calibrated measurements are essential before running any analytics.'),
      q('mpc2_q3', 'Does AI replace understanding Physics and Mathematics for MPC students?', ['Yes, equations are obsolete', 'No—scientific principles are essential to build, check, and interpret models safely', 'Only for chemistry', 'Only in space'], 1, 'Domain knowledge in Math and Physics guides accurate modeling and catches impossible AI outputs.')
    ]
  },

  mpc_3: {
    contentSections: [
      {
        heading: 'Comparing Major Technology Career Paths',
        body: 'MPC students often think every IT job is identical coding. In reality, tech careers branch into clear specialties: Software Engineering (building apps and websites), Data Science & AI (analyzing trends and smart models), Cybersecurity (defending networks from hackers), Cloud & DevOps (running global servers smoothly), and Embedded/VLSI Hardware (designing chips and robotics).'
      },
      {
        heading: 'What Actually Prepares You in Class 11–12',
        body: 'You do not need 10 paid certificates in Class 11! Focus strongly on Mathematics (functions, probability, matrices, calculus), clear logical thinking, basic programming familiarity, and clean English communication.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'A clear map of modern IT, software, hardware, data, and cybersecurity pathways open to Science/Mathematics students.',
      whyImportant: 'Helps you pick college degrees (B.Tech, B.Sc CS/Data Science, BCA) and electives with genuine clarity instead of guesswork.',
      howItWorks: 'Every digital product—from a UPI payment app to an electric vehicle controller—requires multiple roles working together: frontend/backend engineers, cloud infrastructure engineers, data analysts, and security testers.',
      stepByStep: [
        'Compare 4 pillars: Software Development, Data & AI, Cybersecurity, and Cloud/Hardware Systems.',
        'Match each path to your favorite school subject (e.g., Calculus/Stats → AI & Data; Circuits/Physics → Embedded/VLSI; Logic → Software/Security).',
        'Build 2–3 small beginner projects in college rather than chasing empty certificates.',
        'Combine technical skill with strong communication and teamwork.'
      ],
      keyTerms: [
        { term: 'Software Engineer', definition: 'Designs, codes, tests, and maintains web, mobile, or enterprise applications.' },
        { term: 'Cloud Engineer', definition: 'Manages scalable online servers, storage, and reliable deployment pipelines.' },
        { term: 'Cybersecurity Analyst', definition: 'Finds vulnerabilities and protects networks, apps, and user data from attacks.' }
      ],
      realLifeExamples: [
        'A food-delivery app needing Mobile Developers (UI), Backend Engineers (orders), Data Scientists (ETA times), and Cloud/Security teams.',
        'A Physics + Coding enthusiast entering Semiconductor/VLSI or Robotics engineering.'
      ],
      whereUsed: ['B.Tech / B.E. counseling choices', 'B.Sc Computer Science & BCA', 'Internship preparation', 'Skill roadmaps'],
      commonMistakesOrLimitations: [
        'Thinking Software Engineering is the ONLY well-paying path for MPC students—Hardware/VLSI, Data Analytics, Cloud, and Aerospace/FinTech are massive too.',
        'Neglecting Class 11–12 Mathematics (especially Probability, Matrices, and Calculus), which power all modern CS and AI.'
      ],
      recap: 'Tech offers distinct paths across Software, Data/AI, Cloud, Security, and Hardware—and strong Class 11–12 Maths + curiosity prepares you for all of them.'
    },
    mindMap: {
      centralTopic: 'IT & Tech Career Pathways',
      branches: [
        { title: 'Software & Web', subtopics: ['App & Web Dev', 'Backend APIs', 'Problem Solving (DSA)'] },
        { title: 'Data & AI', subtopics: ['Data Analyst', 'ML Engineer', 'Math: Stats & Linear Algebra'] },
        { title: 'Cloud & Security', subtopics: ['Cloud Architecture', 'Network Defense', 'Ethical Hacking'] },
        { title: 'Hardware & Core', subtopics: ['VLSI Chip Design', 'Embedded IoT & Robotics', 'Degree Routes (B.Tech/B.Sc)'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Compare two tech career tracks and align them with your favorite MPC topics.',
      steps: [
        'Pick 2 tracks from: Software Engineering, Data Science/AI, Cybersecurity, Cloud Computing, or Embedded/VLSI.',
        'For each track, write: (a) 1 everyday product they build/protect, (b) 2 helpful Class 11–12 subjects, (c) 1 starter degree route.',
        'Choose 1 small foundational skill (like Python basics or Excel data charts) to practice this month.'
      ],
      realLifeTask: 'Talk to one senior college student or read an official B.Tech CS/ECE syllabus summary to see which subjects excite you most.'
    },
    youtubeResources: [
      ytSearch('English', 'Tech Careers Explained: Software, Data, Cloud & Cyber (Search)', 'freeCodeCamp / NetworkChuck', 'software engineer vs data scientist vs cybersecurity vs cloud careers explained', 'Clear breakdown of different IT career roles', 1),
      ytSearch('Hindi', 'Top IT & Tech Career Options After 12th Science in Hindi (Search)', 'Apna College / Hindi Career Guides', 'it career options after 12th science software data science cybersecurity in hindi', 'Tech pathways after Class 12 MPC in Hindi', 2)
    ],
    quiz: [
      q('mpc3_q1', 'Which Class 11–12 Maths topics directly power modern Machine Learning and AI algorithms?', ['Only Roman numerals', 'Probability, Statistics, Matrices, and Calculus', 'Geometry compass drawings only', 'None at all'], 1, 'Matrices, calculus gradients, and probability form the mathematical foundation of AI.'),
      q('mpc3_q2', 'Which career focuses on finding security weaknesses and defending digital systems against attacks?', ['Graphic Designer', 'Cybersecurity Analyst', 'Video Editor', 'Database Typist'], 1, 'Cybersecurity specialists audit systems, monitor threats, and secure networks.'),
      q('mpc3_q3', 'Why should MPC students avoid neglecting core Mathematics while learning basic coding?', ['Coding requires zero logic', 'Strong Math builds deep problem-solving ability for engineering, AI, and interviews', 'Computers cannot run without chalkboards', 'Maths only applies to banking'], 1, 'Analytical maths skills unlock higher-level engineering, data science, and algorithmic careers.')
    ]
  },

  // ================= MODULE 6: STREAM KNOWLEDGE — BiPC =================
  bipc_1: {
    contentSections: [
      {
        heading: 'How Digital Healthcare Reaches Every Corner',
        body: 'In many rural towns, specialist doctors may be hours away. Telemedicine platforms—including India’s eSanjeevani—connect patients via secure video consultations so general doctors and specialists can review symptoms and issue digital prescriptions remotely.'
      },
      {
        heading: 'Electronic Health Records (EHR) & ABHA IDs',
        body: 'Paper prescriptions fade, tear, or get lost before your next hospital visit. Electronic Health Records (EHR) store allergies, lab blood tests, and scan history in structured digital files so any authorized doctor sees accurate history quickly—with patient consent.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Using secure digital platforms, video consultations (Telemedicine), and Electronic Health Records (EHR) to deliver faster, safer patient care.',
      whyImportant: 'Modern doctors, pharmacists, biotech researchers, and nurses work daily inside digital hospital information systems.',
      howItWorks: 'Patients book an appointment or visit a local health kiosk. Vital signs and digital history are shared safely with a doctor over encrypted audio/video, and the resulting prescription updates the patient’s EHR record.',
      stepByStep: [
        'Compare paper files (easily lost, hard to read handwriting) with Electronic Health Records (searchable, clear dosages).',
        'Trace a telemedicine visit: Patient symptoms + vitals → Encrypted Video Consult → Verified Digital Prescription.',
        'Explore ABHA (Ayushman Bharat Health Account) concept: linking lab reports only when the patient gives consent.',
        'Identify privacy rules: patient health files are strictly confidential and never shared publicly.'
      ],
      keyTerms: [
        { term: 'Telemedicine', definition: 'Delivering medical consultations and follow-up advice remotely using video or digital tools.' },
        { term: 'EHR (Electronic Health Record)', definition: 'A structured digital record of a patient’s diagnoses, allergies, lab reports, and medicines.' },
        { term: 'Patient Consent', definition: 'Mandatory permission from a patient before any doctor or clinic accesses their digital health records.' }
      ],
      realLifeExamples: [
        'India’s eSanjeevani platform connecting rural clinics with city specialists for follow-up care.',
        'Wearable smartwatches flagging irregular heart rates or blood-sugar monitors syncing readings to a doctor’s dashboard.'
      ],
      whereUsed: ['Hospitals & clinics', 'Rural health centers', 'Pharmacy & lab portals', 'Public health tracking'],
      commonMistakesOrLimitations: [
        'Thinking telemedicine replaces emergency physical surgery or trauma care—emergencies still require immediate in-person hospitals.',
        'Relying on unverified social media "health advice" instead of licensed doctors.'
      ],
      recap: 'Telemedicine expands healthcare access while Electronic Health Records reduce medication errors and protect continuous care.'
    },
    mindMap: {
      centralTopic: 'Digital Healthcare & EHR',
      branches: [
        { title: 'Telemedicine', subtopics: ['Remote Video Consults', 'Rural Specialist Access', 'Digital Prescriptions'] },
        { title: 'Health Records (EHR)', subtopics: ['Lab & Allergy History', 'Fewer Handwriting Errors', 'Instant Doctor Access'] },
        { title: 'Connected Devices', subtopics: ['Smart BP & Glucose Logs', 'Wearable Heart Alerts', 'Lab Portal Reports'] },
        { title: 'Ethics & Limits', subtopics: ['Strict Patient Privacy', 'Consent Before Sharing', 'Emergencies Need Hospitals'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Compare traditional paper prescriptions vs Electronic Health Records across 4 real-world safety points.',
      steps: [
        'Create a two-column comparison table: Paper Medical Files vs Electronic Health Records (EHR).',
        'Compare them across: Readability, Allergy Warnings, Loss Risk, and Emergency Access.',
        'Write 2 situations where telemedicine helps greatly, and 1 emergency situation where an ambulance/hospital is mandatory.'
      ],
      realLifeTask: 'Organize your own vaccination/health checkup PDFs cleanly in a password-protected personal folder.'
    },
    youtubeResources: [
      ytSearch('English', 'What is Telemedicine & Electronic Health Records (Search)', 'Medical & Health Tech Channels', 'telemedicine and electronic health records ehr explained simply for students', 'Telemedicine workflow, EHR benefits, and limits', 1),
      ytSearch('Hindi', 'Telemedicine & Digital Health Systems in Hindi (Search)', 'Hindi Medical Awareness', 'telemedicine and digital health records ehr explained in hindi', 'Digital health overview in Hindi', 2)
    ],
    quiz: [
      q('bipc1_q1', 'How do Electronic Health Records (EHR) directly reduce medication mistakes?', ['They remove all medicines', 'They record clear allergies, past prescriptions, and legible dosages digitally', 'They replace doctors completely', 'They print smaller text'], 1, 'Clear digital allergy alerts and legible prescription history protect patients.'),
      q('bipc1_q2', 'For which medical situation is remote telemedicine NOT suitable?', ['Follow-up on routine blood test reports', 'Severe chest pain or major accident trauma needing emergency care', 'Checking mild seasonal cold advice', 'Reviewing nutrition guidance'], 1, 'Emergencies always require immediate in-person hospital intervention.'),
      q('bipc1_q3', 'Who must give consent before a new hospital accesses a patient’s digital health records?', ['Any stranger online', 'The patient (or authorized guardian)', 'A shopkeeper', 'Social media apps'], 1, 'Health privacy requires patient consent before sharing sensitive medical records.')
    ]
  },

  bipc_2: {
    contentSections: [
      {
        heading: 'How AI Assists Doctors in Radiology & Pathology',
        body: 'Radiologists examine hundreds of chest X-rays, CT scans, and MRI slices every week. AI computer-vision models act like a smart magnifying glass: they highlight tiny suspicious shadows or retinal changes in seconds so doctors inspect high-risk scans first and miss fewer early signs.'
      },
      {
        heading: 'Human Doctors Always Make the Final Decision',
        body: 'Notice the word "assist". AI does not write prescriptions or diagnose patients on its own. A trained doctor combines scan findings with patient history, symptoms, and physical exams before making any clinical decision.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Medical AI tools that scan X-rays, MRIs, eye images, and pathology slides to help doctors catch diseases earlier and faster.',
      whyImportant: 'Prepares BiPC students (MBBS, BDS, Nursing, Pharmacy, Biotech) to understand the diagnostic tools already entering modern hospitals.',
      howItWorks: 'Models are trained on thousands of anonymized, specialist-labeled scans. When a new X-ray arrives, the software scores pixel patterns and draws attention boxes over regions a radiologist should examine closely.',
      stepByStep: [
        'Capture digital medical image (Chest X-ray, Diabetic Retinopathy eye photo, or MRI slice).',
        'Remove patient personal names (anonymization) for privacy.',
        'AI pre-screens the image and highlights areas needing urgent doctor review.',
        'Qualified clinician verifies the scan alongside symptoms and blood tests to confirm diagnosis.'
      ],
      keyTerms: [
        { term: 'Medical Imaging AI', definition: 'Computer vision software trained to spot patterns in X-rays, CTs, MRIs, and tissue slides.' },
        { term: 'Triage Priority', definition: 'Flagging urgent scans (like brain bleed or lung spots) to the top of a doctor’s queue.' },
        { term: 'Clinical Oversight', definition: 'Requirement that qualified doctors verify and take responsibility for every diagnosis.' }
      ],
      realLifeExamples: [
        'AI eye-screening cameras in primary clinics spotting early diabetic retinopathy before vision loss.',
        'Chest X-ray AI flagging tuberculosis (TB) signs quickly in rural screening camps.'
      ],
      whereUsed: ['Hospital radiology departments', 'Diabetic eye screening clinics', 'Pathology labs', 'Drug discovery research'],
      commonMistakesOrLimitations: [
        'Thinking AI alone can replace doctors—AI lacks patient empathy, physical exam touch, and full clinical context.',
        'Ignoring bias: an AI trained only on one region’s scanners may miss variations on different hospital machines.'
      ],
      recap: 'AI acts as a fast second pair of eyes on medical scans—helping doctors catch disease early while clinicians remain firmly in charge.'
    },
    mindMap: {
      centralTopic: 'AI in Medical Diagnostics',
      branches: [
        { title: 'Where AI Helps', subtopics: ['Chest X-Rays & TB', 'MRI / CT Scan Triage', 'Eye (Retina) Screening'] },
        { title: 'How It Works', subtopics: ['Trained on Labeled Scans', 'Highlights Risk Zones', 'Speeds Rural Screening'] },
        { title: 'Doctor In The Loop', subtopics: ['Final Diagnosis by Clinician', 'Combines Lab & Symptoms', 'Human Empathy & Care'] },
        { title: 'Safety & Ethics', subtopics: ['Anonymize Patient Scans', 'Avoid Scanner/Data Bias', 'Strict Hospital Testing'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Map the 4-step workflow of an AI-assisted X-ray or eye-screening clinic.',
      steps: [
        'Draw a simple 4-box flow: Image Capture → Privacy Anonymization → AI Risk Highlight → Doctor Confirmation.',
        'Write 2 advantages for rural patients (e.g., faster screening when specialists are scarce).',
        'Write 2 reasons why a human doctor must still confirm the final report.'
      ],
      realLifeTask: 'Research one real Indian health-tech screening initiative (such as AI chest X-ray TB screening or diabetic eye screening).'
    },
    youtubeResources: [
      ytSearch('English', 'How AI Detects Disease in Medical Imaging (Search)', 'TED-Ed / Medical Tech Channels', 'how ai is used in medical diagnostics radiology x-ray explained simply', 'AI assistance in X-rays, MRI, and eye scans', 1),
      ytSearch('Hindi', 'AI in Healthcare & Medical Diagnostics in Hindi (Search)', 'Hindi Bio & Tech', 'ai in healthcare and medical diagnosis explained in hindi', 'Medical AI explained simply in Hindi', 2)
    ],
    quiz: [
      q('bipc2_q1', 'What is the proper role of AI inside a hospital radiology department?', ['Replace all doctors and nurses', 'Highlight suspicious regions quickly to assist the radiologist’s review', 'Print random prescriptions automatically', 'Delete old X-rays'], 1, 'AI supports clinicians as a high-speed screening assistant; doctors verify every diagnosis.'),
      q('bipc2_q2', 'Why is AI eye-screening valuable in rural health camps?', ['It helps screen large numbers quickly to refer high-risk cases to eye specialists', 'It cures eye disease through the camera flash', 'It replaces glasses', 'It works without electricity or lenses'], 0, 'Rapid triage connects at-risk patients with specialists before vision worsens.'),
      q('bipc2_q3', 'Before using hospital scans to train medical AI, what privacy step is essential?', ['Posting patient names online', 'Anonymizing scans by removing personal patient identifiers', 'Selling phone numbers', 'Turning images upside down'], 1, 'Patient identity must be stripped to protect medical confidentiality.')
    ]
  },

  bipc_3: {
    contentSections: [
      {
        heading: 'Where Biology Meets Big Data',
        body: 'A single human genome contains roughly 3 billion DNA base pairs (A, T, C, G). Reading, comparing, and finding disease-linked gene mutations across thousands of people cannot be done with pencil and paper—that is exactly why Bioinformatics combines Biology with Databases and Computer Science.'
      },
      {
        heading: 'Public Science Databases & Research Ethics',
        body: 'Global open repositories such as NCBI (GenBank) and Protein Data Bank store millions of DNA and protein sequences freely for researchers worldwide. Just as important, biotech students must respect research ethics: accurate citations, honest lab data, and protecting donor privacy.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Using databases and computational software to store, search, compare, and understand DNA, RNA, and protein data.',
      whyImportant: 'Powers vaccine design, personalized cancer medicine, agricultural crop genetics, and modern biotech careers.',
      howItWorks: 'DNA sequencers convert biological tissue samples into digital text strings (ATGCTAGC...). Alignment tools compare unknown sequences against global public databases (like NCBI BLAST) to identify genes or viruses.',
      stepByStep: [
        'Understand the 4 DNA letters (A, T, C, G) stored as digital sequence files.',
        'Compare a sequence against a global library (Sequence Alignment) to spot similarities or mutations.',
        'Visualize 3D protein folding structures using tools built on Protein Data Bank entries.',
        'Practice strict research integrity: never alter readings to fit a hypothesis and always cite sources.'
      ],
      keyTerms: [
        { term: 'Bioinformatics', definition: 'Interdisciplinary science combining Biology, Computer Science, and Statistics to analyze biological data.' },
        { term: 'Sequence Alignment', definition: 'Comparing two DNA or protein strings to find matching regions and mutations.' },
        { term: 'NCBI / GenBank', definition: 'Public international research databases hosting verified genetic sequences.' }
      ],
      realLifeExamples: [
        'Identifying new virus variants rapidly within days by sharing digital genetic sequences globally.',
        'Developing drought-tolerant crop varieties by comparing plant genes.'
      ],
      whereUsed: ['Biotechnology & Genomics', 'Vaccine & Pharma R&D', 'Agricultural genetics', 'Forensic DNA analysis'],
      commonMistakesOrLimitations: [
        'Thinking BiPC students cannot learn basic data tools—bioinformatics starts with simple sequence lookups and spreadsheets.',
        'Failing to verify sample contamination or ignoring ethical privacy rules for human genetic data.'
      ],
      recap: 'Bioinformatics turns billions of DNA and protein letters into medical, vaccine, and agricultural breakthroughs backed by ethical research.'
    },
    mindMap: {
      centralTopic: 'Research Data & Bioinformatics',
      branches: [
        { title: 'Why Databases Matter', subtopics: ['3 Billion DNA Base Pairs', 'Digital Storage (A, T, C, G)', 'Global Sharing (NCBI)'] },
        { title: 'Core Analysis', subtopics: ['Sequence Alignment', 'Spot Gene Mutations', '3D Protein Structure'] },
        { title: 'Real Discoveries', subtopics: ['Fast Vaccine Design', 'Targeted Cancer Drugs', 'Resilient Crops'] },
        { title: 'Research Ethics', subtopics: ['Honest Unedited Data', 'Donor DNA Privacy', 'Proper Citations'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Compare two short DNA sequence strings manually to practice sequence alignment and mutation spotting.',
      steps: [
        'Write Reference Strand: A T G C C A T G A T.',
        'Write Sample Strand:    A T G G C A T G A T.',
        'Align letter-by-letter from position 1 to 10 and circle the exact position where a mutation occurred.',
        'Explain in 2 lines why software like BLAST is essential when strands are 3,000,000,000 letters long.'
      ],
      realLifeTask: 'Explore the public homepage of NCBI or RCSB Protein Data Bank to see a real 3D protein structure used in school Biology.'
    },
    youtubeResources: [
      ytSearch('English', 'What is Bioinformatics? DNA & Databases Explained (Search)', 'CrashCourse / Biology Channels', 'what is bioinformatics explained simply dna sequences ncbi beginners', 'Bioinformatics basics, sequence alignment, and genetics databases', 1),
      ytSearch('Hindi', 'Bioinformatics Basics for Biology Students in Hindi (Search)', 'Hindi Biotech Tutorials', 'what is bioinformatics scope and basics in hindi biology students', 'Intro to bioinformatics and careers in Hindi', 2)
    ],
    quiz: [
      q('bipc3_q1', 'Which three subjects combine together to form Bioinformatics?', ['History, Art, Music', 'Biology, Computer Science, and Statistics/Data', 'Geography, Civics, Sports', 'Architecture and Carpentry'], 1, 'Bioinformatics uses computer science and statistics to analyze biological data like DNA and proteins.'),
      q('bipc3_q2', 'Why do scientists compare an unknown virus DNA/RNA sequence against public databases like NCBI?', ['To delete the virus file', 'To identify known genes, track variants, and speed up vaccine research', 'To paint pictures', 'To avoid using microscopes'], 1, 'Sequence comparison rapidly identifies relatedness, mutations, and target proteins.'),
      q('bipc3_q3', 'Which rule reflects proper scientific research ethics?', ['Adjusting lab numbers slightly to look neat', 'Recording honest unedited readings and protecting patient genetic privacy', 'Copying another lab’s graphs without credit', 'Sharing donor names publicly'], 1, 'Data integrity and participant confidentiality are non-negotiable in biological research.')
    ]
  },

  // ================= MODULE 6: STREAM KNOWLEDGE — COMMERCE =================
  comm_1: {
    contentSections: [
      {
        heading: 'How Fintech & UPI Transformed Indian Commerce',
        body: 'Fintech ("Financial Technology") blends finance with software so payments, loans, and accounting happen in seconds on a phone. India’s Unified Payments Interface (UPI) connects different bank accounts under a single simple app—letting a street vendor and a supermarket receive instant bank-to-bank payments 24×7 with zero cash counting hassle.'
      },
      {
        heading: 'Digital Ledgers, Payment Gateways & Security',
        body: 'When a customer buys online, a Payment Gateway checks card/UPI details securely, talks to banks via NPCI/card networks, and settles funds into the merchant’s business account while generating an automated GST-ready digital receipt.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Software-powered financial systems—UPI, digital banking, payment gateways, and mobile accounting—driving modern trade.',
      whyImportant: 'Every commerce, CA, CMA, BBA, and B.Com student enters an economy powered by digital payments and online banking.',
      howItWorks: 'Instead of physically moving paper checks across bank counters over days, encrypted APIs verify account balances, check PIN/2FA authorization, and update debit/credit ledgers in seconds.',
      stepByStep: [
        'Compare cash/cheque payments with instant UPI/NEFT/IMPS digital transfers.',
        'Trace an online checkout: Customer App → Payment Gateway → Bank Verification → Merchant Settlement.',
        'Spot how digital records simplify daily shop bookkeeping and tax compliance.',
        'Apply strict business safety: verify settlement notifications in the bank app itself rather than trusting screenshots.'
      ],
      keyTerms: [
        { term: 'Fintech', definition: 'Financial Technology using apps, APIs, and cloud systems to modernize banking and payments.' },
        { term: 'UPI (Unified Payments Interface)', definition: 'India’s real-time inter-bank payment system operated by NPCI.' },
        { term: 'Payment Gateway', definition: 'Secure checkout bridge authorizing cards, netbanking, or UPI on e-commerce websites.' }
      ],
      realLifeExamples: [
        'A local Kirana shop using a QR soundbox so digital payments reflect automatically in daily sales totals.',
        'Checking real-time bank statements instead of manually totaling paper receipt stubs.'
      ],
      whereUsed: ['Retail & UPI checkouts', 'Banking & wealth apps', 'CA/Accounting firms', 'Online invoicing & GST'],
      commonMistakesOrLimitations: [
        'Trusting a customer’s edited payment screenshot instead of checking actual bank SMS or soundbox confirmation.',
        'Ignoring transaction fees or settlement timelines when pricing online goods.'
      ],
      recap: 'Fintech and UPI connect banks and businesses instantly, making bookkeeping cleaner—provided merchants verify actual settlement and stay alert to scams.'
    },
    mindMap: {
      centralTopic: 'Fintech & Digital Banking',
      branches: [
        { title: 'Core Systems', subtopics: ['UPI Real-Time Transfers', 'NEFT / RTGS / IMPS', 'Mobile Banking Apps'] },
        { title: 'Online Checkout', subtopics: ['Payment Gateways', 'Encrypted PIN / OTP', 'Automated Tax Invoices'] },
        { title: 'Business Benefits', subtopics: ['24×7 Instant Settlement', 'Digital Audit Trail', 'Easy Credit History'] },
        { title: 'Merchant Safety', subtopics: ['Confirm Bank Credit', 'Beware Fake Screenshots', 'Protect Business Accounts'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Trace the 4 steps of a digital payment from buyer phone to seller ledger.',
      steps: [
        'Draw a flowchart for a ₹500 book purchase via UPI QR or online checkout.',
        'Label the Buyer App, Payment Network (NPCI/Gateway), Issuing Bank, and Merchant Bank.',
        'Write 2 bookkeeping advantages a small shopkeeper gets from digital transactions over cash-only sales.'
      ],
      realLifeTask: 'Compare NEFT, IMPS, and UPI transfer limits and speeds using any official Indian bank FAQ.'
    },
    youtubeResources: [
      ytSearch('English', 'How Fintech, UPI & Payment Gateways Work (Search)', 'FinTech & Commerce Channels', 'how fintech upi and payment gateways work explained simply', 'Digital banking and UPI transaction flow', 1),
      ytSearch('Hindi', 'Fintech, UPI & Digital Banking Basics in Hindi (Search)', 'Hindi Commerce Tutorials', 'what is fintech upi and payment gateway explained in hindi', 'Fintech and business banking in Hindi', 2)
    ],
    quiz: [
      q('comm1_q1', 'Which organization built and operates India’s UPI instant payment network?', ['NASA', 'NPCI (National Payments Corporation of India)', 'ISRO', 'NCERT'], 1, 'NPCI manages UPI, RuPay, and major retail payment systems in India.'),
      q('comm1_q2', 'A customer shows a screenshot saying "Paid ₹1,200", but the shop’s bank account and soundbox show zero arrival. What should the shopkeeper do?', ['Hand over goods immediately', 'Check actual bank statement/app status before confirming payment', 'Share their own UPI PIN', 'Delete the app'], 1, 'Always verify actual account settlement rather than trusting editable screenshots.'),
      q('comm1_q3', 'What role does a Payment Gateway play on an e-commerce website?', ['Packs cardboard boxes', 'Securely verifies and routes payment card/UPI authorization between buyer and banks', 'Drives delivery bikes', 'Writes product reviews'], 1, 'Payment gateways securely process online checkouts.')
    ]
  },

  comm_2: {
    contentSections: [
      {
        heading: 'Turning Sales Data Into Smart Business Decisions',
        body: 'In traditional shops, owners guessed which items to restock next month. Modern businesses track every sale in dashboards to answer real questions instantly: Which product brings the highest profit margin? Which days of the week peak? Which stock is sitting unsold and tying up cash?'
      },
      {
        heading: 'How AI Powers Forecasting & Customer Service',
        body: 'AI analytics spots seasonal trends—like umbrella demand rising before monsoons or festive sweets peaking before Diwali—so companies avoid both empty shelves and wasted inventory. Meanwhile, automated support dashboards route urgent customer refunds first.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Using spreadsheets, visual dashboards, and AI forecasting to turn raw business transactions into higher profit and less waste.',
      whyImportant: 'Modern commerce graduates who understand profit margins, dashboards, and demand data stand out in finance, consulting, and business management.',
      howItWorks: 'Daily invoices feed into sales tables showing Units Sold, Revenue, Cost, and Profit. Dashboards group figures by month or category, while forecasting models estimate next month’s order quantities.',
      stepByStep: [
        'Track both Revenue (Total Sales) AND Profit Margin (Sales minus Cost)—high sales with negative margin still loses money!',
        'Compare top-selling items using simple sorted tables and Bar Charts.',
        'Spot seasonal peaks (exam season stationery, festive gifting) to plan inventory early.',
        'Use customer feedback patterns to fix recurring product complaints quickly.'
      ],
      keyTerms: [
        { term: 'Business Dashboard', definition: 'A one-screen visual summary tracking revenue, expenses, profit, and top products.' },
        { term: 'Demand Forecasting', definition: 'Estimating future customer orders using past sales and seasonal trends.' },
        { term: 'Profit Margin', definition: 'Percentage of revenue kept after subtracting product and operating costs.' }
      ],
      realLifeExamples: [
        'A bookstore noticing Class 11–12 guides peak in June and February, ordering extra stock ahead of time.',
        'A café cutting losses by removing slow-selling snacks revealed on its weekly sales dashboard.'
      ],
      whereUsed: ['Retail & supermarket chains', 'B.Com / BBA case studies', 'Corporate finance teams', 'Startup operations'],
      commonMistakesOrLimitations: [
        'Chasing total sales revenue blindly while ignoring rising discounts and delivery costs eating all profit.',
        'Trusting an AI forecast blindly during sudden market shifts without human business judgment.'
      ],
      recap: 'Dashboards reveal what sells and what earns real profit; demand forecasting keeps inventory balanced without guesswork.'
    },
    mindMap: {
      centralTopic: 'AI & Business Analytics',
      branches: [
        { title: 'Key Metrics', subtopics: ['Revenue vs Profit', 'Cost & Margin %', 'Fast vs Slow Stock'] },
        { title: 'Visual Dashboards', subtopics: ['Monthly Sales Charts', 'Category Comparison', 'Spot Expense Leaks'] },
        { title: 'AI Forecasting', subtopics: ['Seasonal Demand Peaks', 'Smart Restock Alerts', 'Avoid Overstock Waste'] },
        { title: 'Smart Decisions', subtopics: ['Data + Human Judgment', 'Measure Customer Retention', 'Test Offers Carefully'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Analyze a mini 4-product shop table to spot which item drives the best real profit.',
      steps: [
        'Compare 4 products with Unit Price, Cost, and Units Sold (e.g., Item A: ₹100 price, ₹90 cost, 50 sold; Item B: ₹200 price, ₹120 cost, 30 sold).',
        'Calculate Revenue (Price × Units) AND Total Profit ((Price - Cost) × Units) for each.',
        'Identify which item brings higher Revenue vs higher actual Profit, and explain why.'
      ],
      realLifeTask: 'Think of a local bakery or stationery store near your home and list 3 data points the owner should track weekly.'
    },
    youtubeResources: [
      ytSearch('English', 'Business Analytics & Sales Dashboards for Beginners (Search)', 'Simplilearn / Leila Gharani', 'business analytics and sales dashboard kpi basics explained simply', 'Core business metrics, forecasting, and analytics', 1),
      ytSearch('Hindi', 'Business Analytics & Excel Dashboards in Hindi (Search)', 'Hindi Commerce & Excel', 'what is business analytics and sales dashboard in hindi', 'Intro to business data insights in Hindi', 2)
    ],
    quiz: [
      q('comm2_q1', 'Product X earns ₹10,000 in sales with ₹9,500 cost; Product Y earns ₹8,000 in sales with ₹5,000 cost. Which brings higher total profit?', ['Product X (₹500 profit)', 'Product Y (₹3,000 profit)', 'Both earn identical profit', 'Cannot be calculated'], 1, 'Product Y leaves ₹3,000 profit compared to ₹500 from Product X.'),
      q('comm2_q2', 'How does AI demand forecasting help a clothing or book store?', ['It prints cloth directly', 'It estimates seasonal peaks so the store stocks right quantities without over-buying', 'It hides prices', 'It closes shops early'], 1, 'Accurate demand estimates prevent both sold-out shelves and wasted dead stock.'),
      q('comm2_q3', 'What is the main purpose of a Business Analytics Dashboard?', ['Playing background music', 'Giving managers a clear visual view of key revenue, cost, and stock trends at a glance', 'Replacing accounting laws', 'Sending spam emails'], 1, 'Dashboards turn raw transaction rows into fast, actionable insight.')
    ]
  },

  comm_3: {
    contentSections: [
      {
        heading: 'How Modern E-Commerce Operations Run End-to-End',
        body: 'An online store is much more than a pretty webpage. Behind every "Buy Now" click sit four connected pillars: a digital Catalog (clear photos, specs, honest pricing), Checkout & Payment security, Inventory & Logistics (warehouses, courier tracking, returns), and Customer Support.'
      },
      {
        heading: 'Digital Marketing Fundamentals Without Hype',
        body: 'Great businesses attract customers honestly through Search (SEO—appearing when buyers search for a product), Social & Content Marketing (helpful demos and reviews), and transparent Email/WhatsApp updates—always measuring whether marketing spend actually brings profitable repeat buyers.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Building and operating online storefronts using product catalogs, secure checkouts, delivery logistics, and ethical digital marketing.',
      whyImportant: 'Opens entrepreneurial doors for small local crafts, family businesses, and commerce graduates across India.',
      howItWorks: 'Online platforms (like ONDC-connected apps, Shopify, or marketplaces) list products with clear descriptions, process digital payments securely, trigger courier dispatch, and track customer satisfaction.',
      stepByStep: [
        'Define your product niche and calculate full Unit Economics (Product Cost + Packaging + Shipping + Platform Fee).',
        'Create clear product listings with real photos, accurate sizes, and transparent return policies.',
        'Reach ideal buyers via organic Search keywords and useful short product demos.',
        'Measure Repeat Customer Rate—keeping an existing buyer happy costs far less than finding a new one.'
      ],
      keyTerms: [
        { term: 'Unit Economics', definition: 'Checking whether a single sold order makes real profit after packaging, shipping, and ad costs.' },
        { term: 'SEO (Search Engine Optimization)', definition: 'Structuring product titles and descriptions so genuine buyers find your store organically.' },
        { term: 'Conversion Rate', definition: 'Percentage of store visitors who actually complete a purchase.' }
      ],
      realLifeExamples: [
        'A small artisan pickle or handloom family business selling across India via ONDC or a clean online catalog.',
        'Factoring ₹70 courier return cost into pricing before offering "Free Delivery + Free Returns".'
      ],
      whereUsed: ['Online retail & D2C brands', 'Family business expansion', 'Digital marketing agencies', 'ONDC seller networks'],
      commonMistakesOrLimitations: [
        'Forgetting shipping, packaging, and return costs when setting product selling prices.',
        'Spending heavily on paid ads before fixing poor product photos or slow delivery.'
      ],
      recap: 'Successful e-commerce combines clear online storefronts, profitable unit economics (including shipping), reliable delivery, and honest digital marketing.'
    },
    mindMap: {
      centralTopic: 'E-Commerce & Digital Marketing',
      branches: [
        { title: 'Storefront Pillars', subtopics: ['Clear Product Catalog', 'Secure Checkout', 'Transparent Return Policy'] },
        { title: 'Unit Economics', subtopics: ['Item + Packaging Cost', 'Shipping & Returns', 'True Net Margin'] },
        { title: 'Digital Marketing', subtopics: ['Search / SEO Basics', 'Helpful Product Demos', 'Verified Buyer Reviews'] },
        { title: 'Operations & Trust', subtopics: ['Live Courier Tracking', 'Fast Customer Support', 'Repeat Buyer Loyalty'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Plan a realistic mini e-commerce model and unit cost breakdown for one local product.',
      steps: [
        'Pick one physical local product (e.g., handmade notebooks, spice pack, or study lamp).',
        'Calculate total cost per order: Manufacturing/Buying Cost + Box/Packaging + Courier Shipping + Payment Fee.',
        'Choose a fair Selling Price leaving a healthy margin, and write 1 honest 2-line product description.'
      ],
      realLifeTask: 'Inspect any real online product page you like and note 3 elements that build buyer trust (clear photos, specs table, genuine reviews).'
    },
    youtubeResources: [
      ytSearch('English', 'E-Commerce Business & Digital Marketing Basics (Search)', 'Shopify / HubSpot Academy', 'ecommerce business basics and digital marketing fundamentals for beginners', 'Online store workflow, pricing, and digital marketing', 1),
      ytSearch('Hindi', 'E-Commerce & Digital Marketing Guide in Hindi (Search)', 'WsCube Tech / Hindi Business', 'ecommerce business model and digital marketing basics in hindi', 'E-commerce and marketing fundamentals in Hindi', 2)
    ],
    quiz: [
      q('comm3_q1', 'Before offering "Free Shipping", what must an e-commerce seller verify in Unit Economics?', ['That the font is bold', 'That product price covers item cost, packaging, shipping, and still leaves profit', 'That ads run at midnight', 'That no one leaves reviews'], 1, 'Unplanned shipping and return fees quickly wipe out profits if ignored.'),
      q('comm3_q2', 'What does SEO (Search Engine Optimization) help an online store achieve?', ['Faster courier trucks', 'Helping buyers discover products naturally when searching online', 'Free electricity', 'Hiding prices'], 1, 'Clear, keyword-accurate product titles and descriptions help search engines match buyers organically.'),
      q('comm3_q3', 'Why do healthy online brands track Repeat Customer Rate?', ['To delete old buyer accounts', 'Satisfied repeat buyers cost less to serve and drive steady, trustworthy growth', 'To raise shipping costs', 'To avoid digital payments'], 1, 'Customer trust and repeat purchases are far more sustainable than one-time ad clicks.')
    ]
  }
};
