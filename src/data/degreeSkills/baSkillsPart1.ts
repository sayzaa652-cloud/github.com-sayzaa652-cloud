import { buildCompactCourse, DegreeSemesterEntry } from './shared';

export const BA_SEMESTERS_1_TO_3: DegreeSemesterEntry[] = [
  {
    semesterNumber: 1,
    semesterLabel: 'Semester 1',
    subtitle: 'Humanities & Career Core: Digital Spreadsheets, AI Research Literacy, Academic Writing, Fact-Checking, Citation Tools & Presentation',
    modules: [
      buildCompactCourse({
        id: 'deg_ba_y1_excel',
        title: 'Excel & Digital Literacy for Humanities',
        category: 'Digital Literacy',
        description: 'Organize census tables, historical timelines, survey logs, and clean summary charts in Excel / Google Sheets.',
        iconName: 'FileSpreadsheet',
        tools: ['Microsoft Excel', 'Google Sheets'],
        whereUsed: ['Public Policy Research', 'NGO Operations', 'Media & Publishing'],
        englishChannel: 'Leila Gharani / Kevin Stratvert',
        hindiChannel: 'Learn More / My Big Guide',
        searchTopic: 'Excel for Beginners Data Tables Charts Humanities Hindi English',
        lessonIds: ['deg_ba_y1_ex1', 'deg_ba_y1_ex2', 'deg_ba_y1_ex3'],
        lessonTitles: [
          'Structuring Clean Humanities Data Tables, Sorting & Multi-Filter Views',
          'Basic Formulas (`SUM`, `AVERAGE`, `COUNTIF`) for Demographic & Survey Logs',
          'Turning Census & Social Indicators into Clear Bar & Line Charts'
        ],
        summaries: [
          'Replace messy merged-cell Word tables with clean row-and-column spreadsheets ready for filtering.',
          'Count categorical survey answers (`COUNTIF`) and compute literacy/population averages without errors.',
          'Visualize 10-year historical or state-level social trends cleanly using labeled charts.'
        ],
        concepts: [
          'Humanities students frequently collect interview notes, state literacy rates, or historical records—putting them in clean unmerged spreadsheet tables lets you sort and summarize hundreds of rows in seconds.',
          '`COUNTIF` counts qualitative tags automatically (e.g., how many respondents answered `"Strongly Agree"`).',
          'Clear titles, axis units (`%` or `Millions`), and source footnotes make social-science charts publication-grade.'
        ],
        whyImportant: 'Digital table literacy opens doors to policy think-tanks, NGO monitoring, journalism, and civil services prep.',
        codeOrFormula: [
          'Clean Rule: 1 Header Row | No Merged Cells | 1 Record = 1 Row',
          '=COUNTIF(B2:B100, "Urban")\n=AVERAGEIF(B2:B100, "Rural", C2:C100)',
          'Chart Checklist: Clear Takeaway Title + Axis Unit Labels + Source Year Citation'
        ],
        keyTerms: [
          ['Tidy Table', 'One header row, uniform columns, zero merged cells so sorting and formulas work reliably.'],
          ['`COUNTIF`', 'Counts how many responses or records match a specific category label.'],
          ['`AVERAGEIF`', 'Computes group averages separately (e.g., Rural vs Urban literacy %).'],
          ['Source Footnote', 'Citing official source & survey year beneath every chart for academic integrity.']
        ],
        branches: [
          ['Table Hygiene', ['Unmerged Headers', 'Consistent Dates', 'Text vs Numbers']],
          ['Core Formulas', ['SUM / AVERAGE', 'COUNTIF Categories', 'Percentage Share']],
          ['Visual Clarity', ['Sorted Bar Charts', 'Time Trend Lines', 'Source Footnotes']],
          ['File Safety', ['Version Naming', 'Cloud Sharing', 'PDF Export']]
        ],
        realLife: [
          'Tracking state-by-state female literacy trends across 3 Census decades in Google Sheets.',
          'Counting 150 field interview responses cleanly with `=COUNTIF(...)` in 30 seconds.',
          'Adding clean Census/NFHS source citations to a seminar presentation slide.'
        ],
        mistakes: [
          'Typing `"45%"` as text with words (`"45 percent approx"`) which breaks Excel math & charts.',
          'Merging header cells across columns so filtering and sorting crash.'
        ],
        practicalGoals: [
          'Clean a messy state-wise population/literacy sheet removing merged cells and text units.',
          'Write `COUNTIF` and `AVERAGEIF` formulas summarizing 50 sample survey responses.',
          'Publish one clean labeled comparison bar chart with source citation.'
        ],
        expectedOutputs: [
          'Tidy Demographic Spreadsheet',
          'Survey Category Summary Table',
          'Cited Humanities Bar Chart PDF'
        ],
        quizzes: [
          { q: 'Why should researchers avoid merged cells inside raw data tables in Excel/Sheets?', opts: ['Merged cells break sorting, filtering, and automated `COUNTIF` / Pivot Table ranges', 'Excel charges extra for merged cells', 'Charts turn black', 'Numbers vanish'], ans: 'A', exp: 'Keep raw tables flat and unmerged; reserve formatting for final display headers.', hint: 'Keep raw tables sortable.', lvl: 'Beginner' },
          { q: 'Which formula counts how many survey respondents selected `"Agree"` in cells `C2:C80`?', opts: ['`=SUM(C2:C80)`', '`=COUNTIF(C2:C80, "Agree")`', '`=AVERAGE(C2:C80)`', '`=MAX(C2:C80)`'], ans: 'B', exp: '`COUNTIF` tallies categorical text matches accurately.', hint: 'Conditional text counting.', lvl: 'Beginner' },
          { q: 'What happens if you type `"68 percent"` instead of `68%` in a literacy column?', opts: ['Spreadsheet treats it as plain text, breaking averages and numerical charts', 'Auto-converts to currency', 'Sorts numerically fine', 'Doubles value'], ans: 'A', exp: 'Keep pure numeric values (`0.68` formatted as `%`) and put units in column headers.', hint: 'Pure numbers for math.', lvl: 'Beginner' },
          { q: 'When presenting public demographic data in a humanities chart, why add a bottom Source & Year note?', opts: ['Proves credibility and lets readers verify whether numbers come from Census 2011 or recent NFHS-5', 'Makes chart taller', 'Required by Windows', 'Hides negative bars'], ans: 'A', exp: 'Transparent attribution is mandatory in academic and policy communication.', hint: 'Academic evidence standard.', lvl: 'Intermediate' },
          { q: 'Which formula computes the average monthly household income specifically for `"Semi-Urban"` respondents?', opts: ['`=AVERAGEIF(Area_Col, "Semi-Urban", Income_Col)`', '`=COUNT(Income_Col)`', '`=SUM(Area_Col)`', '`=IF(Area_Col)`'], ans: 'A', exp: '`AVERAGEIF` filters category criteria before averaging the numeric column.', hint: 'Conditional group average.', lvl: 'Intermediate' },
          { q: 'Why convert raw respondent counts into `% Share of Group` before comparing District A (500 people) vs District B (50 people)?', opts: ['Percentage shares enable fair apples-to-apples comparisons across unequal sample sizes', 'Raw counts are always fake', 'Percentages use fewer rows', 'Deletes zeros'], ans: 'A', exp: 'Proportional percentages normalize uneven group sizes fairly.', hint: 'Fair cross-group comparison.', lvl: 'Intermediate' },
          { q: 'If 4 students edit the same `Survey_Final_v2_final.xlsx` by email, what happens?', opts: ['Conflicting forks overwrite answers—use shared Google Sheets with Version History & View/Edit permissions', 'Excel merges files automatically', 'Google deletes columns', 'Numbers turn bold'], ans: 'A', exp: 'Cloud version history prevents lost edits in collaborative research teams.', hint: 'Single shared source of truth.', lvl: 'Advanced' },
          { q: 'Why freeze the top header row (`View -> Freeze 1 Row`) on large archival tables?', opts: ['Keeps column labels visible while scrolling down hundreds of rows so you never misread columns', 'Locks file password', 'Stops calculations', 'Prints 100 copies'], ans: 'A', exp: 'Frozen headers reduce human column-reading errors during data entry.', hint: 'Scrollable header visibility.', lvl: 'Advanced' },
          { q: 'Before exporting an Excel humanities table into a Word dissertation, what quick check prevents cut-off columns?', opts: ['Use Print Preview / Fit-All-Columns-on-One-Page or paste clean crisp visual snapshot', 'Shrink font to 3pt', 'Hide half the years', 'Delete titles'], ans: 'A', exp: 'Print layout check ensures readable borders and complete column headers.', hint: 'Print-ready presentation.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'deg_ba_y1_ai',
        title: 'AI Fundamentals & Academic Research Skills',
        category: 'AI Literacy',
        description: 'Use AI research tools responsibly for literature scoping, primary-source verification, and ethical academic citation.',
        iconName: 'Cpu',
        tools: ['Google Scholar', 'AI Research Assistants', 'JSTOR / Archives'],
        whereUsed: ['Academic Essays', 'Think-Tank Briefs', 'Competitive Exam Notes'],
        englishChannel: 'Andy Stapleton / Dr Amina Yonis',
        hindiChannel: 'StudyIQ IAS / Khan Sir GS',
        searchTopic: 'AI Tools for Academic Research Google Scholar Literature Review',
        lessonIds: ['deg_ba_y1_ai1', 'deg_ba_y1_ai2', 'deg_ba_y1_ai3'],
        lessonTitles: [
          'How Large Language Models Work & Why They Hallucinate Fake Citations',
          'Smart Search Workflows: Google Scholar, Boolean Operators & Primary Sources',
          'Ethical AI Study Partner: Summarizing Dense Readings Without Plagiarism'
        ],
        summaries: [
          'Understand predictive text generation so you NEVER cite a fake book or court case invented by an AI.',
          'Combine Google Scholar Boolean queries (`"urban migration" AND India site:.gov.in`) to find real primary sources.',
          'Use AI to quiz yourself and clarify difficult philosophy/history passages while writing original essays.'
        ],
        concepts: [
          'LLMs predict plausible-sounding words—which means they regularly invent non-existent journal articles, fake page numbers, and imaginary Supreme Court citations if asked for references directly!',
          'Smart humanities students search real databases (Google Scholar, Shodhganga, official `.gov.in` reports) first, then use AI strictly to outline or simplify complex excerpts they actually read.',
          'Submitting raw AI essays fails plagiarism/AI ethics reviews and leaves you speechless in viva voce exams.'
        ],
        whyImportant: 'Teaches responsible, high-integrity research mastery in the generative AI era.',
        codeOrFormula: [
          'Google Scholar Search:\n"agrarian distress" AND ("Maharashtra" OR "Vidarbha") filetype:pdf',
          'Ethical AI Loop:\nFind Real Source -> Read & Annotate -> Ask AI to Critique Your Argument Gaps -> Write in Own Voice',
          'Citation Audit Rule: Verify Author + Year + Journal + Exact Page/URL exists independently!'
        ],
        keyTerms: [
          ['Citation Hallucination', 'AI fabricating realistic-looking author names, book titles, DOIs, or page numbers that do not exist.'],
          ['Primary vs Secondary Source', 'Original historical speech/policy act/dataset vs later scholarly commentary analyzing it.'],
          ['Boolean Search', 'Using `AND`, `OR`, `""`, and `site:` operators to pinpoint authoritative academic papers fast.'],
          ['Academic Integrity', 'Writing original synthesis while crediting every borrowed idea and disclosing permitted tool aid.']
        ],
        branches: [
          ['AI Limits', ['Predictive Text', 'Fake References', 'Bias Awareness']],
          ['Real Search', ['Google Scholar', 'Boolean Operators', 'Official .gov.in PDFs']],
          ['Active Reading', ['Argument Mapping', 'Counter-Arguments', 'Viva Readiness']],
          ['Ethics', ['Verify Every Quote', 'No Copy-Paste Essays', 'Proper Citations']]
        ],
        realLife: [
          'Catching two completely fabricated journal DOIs generated by a chatbot before submitting a BA term paper.',
          'Locating official NITI Aayog / RBI PDFs in 10 seconds using `site:gov.in filetype:pdf`.',
          'Asking an AI tutor to play devil’s advocate against your thesis statement to strengthen your essay.'
        ],
        mistakes: [
          'Asking a chatbot `"Give me 5 APA references for my history essay"` and pasting them without clicking/verifying each source.',
          'Treating AI summaries as substitutes for reading primary texts.'
        ],
        practicalGoals: [
          'Run 4 Boolean Google Scholar / `.gov.in` queries collecting 5 verified real academic citations.',
          'Test an AI tool on a complex topic, catch 1 hallucinated or oversimplified claim, and correct it via primary text.',
          'Draft a verified annotated reading sheet summarizing 3 real papers in your own words.'
        ],
        expectedOutputs: [
          '5-Source Verified Boolean Research Log',
          'AI Fact-Check & Correction Note',
          'Original Annotated Bibliography'
        ],
        quizzes: [
          { q: 'Why MUST humanities students independently open and verify every academic reference suggested by an AI chatbot?', opts: ['LLMs predict plausible text patterns and frequently invent fake books, authors, and DOIs', 'Chatbots charge per citation', 'Google Scholar deletes AI books', 'APA forbids verified links'], ans: 'A', exp: 'Always verify title, author, and URL inside Google Scholar/library databases.', hint: 'Prevent hallucinated references.', lvl: 'Beginner' },
          { q: 'Which Google search query restricts results strictly to official Indian government PDF reports on skill development?', opts: ['`skill development site:gov.in filetype:pdf`', '`skill development images`', '`skill development blogspot`', '`best skill pdf free`'], ans: 'A', exp: '`site:gov.in` and `filetype:pdf` target official government primary documents directly.', hint: 'Domain + PDF operator.', lvl: 'Beginner' },
          { q: 'Which is a Primary Source for researching India’s 1991 Economic Reforms?', opts: ['Dr. Manmohan Singh’s July 1991 Union Budget Speech transcript', 'A 2023 blog post summarizing the 1990s', 'An AI-generated timeline', 'A Wikipedia overview'], ans: 'A', exp: 'Original contemporaneous speeches, laws, and official documents are primary sources.', hint: 'Original historical record.', lvl: 'Beginner' },
          { q: 'How can a BA student ethically use AI to improve an original essay draft?', opts: ['Ask AI to identify weak logical transitions or missing counter-arguments in paragraphs you already wrote', 'Paste prompt and submit AI essay untouched', 'Ask AI to invent interview quotes', 'Hide sources'], ans: 'A', exp: 'Using AI as a structural critic strengthens your own thinking and writing voice.', hint: 'Critical feedback partner.', lvl: 'Intermediate' },
          { q: 'Why use quotation marks `""` around `"informal sector wages"` in Google Scholar?', opts: ['Forces exact-phrase matching instead of scattering those three words randomly across 40 pages', 'Searches images only', 'Translates to Hindi', 'Deletes PDFs'], ans: 'A', exp: 'Exact-phrase quotes tighten scholarly search relevance sharply.', hint: 'Exact phrase operator.', lvl: 'Intermediate' },
          { q: 'If two scholarly papers disagree strongly on the impact of a policy, what makes a strong academic response?', opts: ['Compare both authors’ evidence, time periods, and methods transparently rather than picking one blindly', 'Delete the disagreeing paper', 'Copy-paste both without comment', 'Ignore both'], ans: 'A', exp: 'Evaluating competing evidence is the heart of humanities scholarship.', hint: 'Compare evidence & framing.', lvl: 'Intermediate' },
          { q: 'Why can AI summaries flatten nuance in Philosophy, History, or Literature?', opts: ['Models average mainstream consensus phrasing, often smoothing out ironic tone, historical context, or minority viewpoints', 'Models cannot read long paragraphs', 'AI deletes verbs', 'Fonts change meaning'], ans: 'A', exp: 'Close primary reading preserves subtle rhetoric and historical nuance.', hint: 'Nuance flattening risk.', lvl: 'Advanced' },
          { q: 'Before quoting a statistic found inside a news article ("40% increase..."), what verification step is best practice?', opts: ['Trace back to the underlying original survey/ministry table to confirm numerator, denominator, and year', 'Trust headline blindly', 'Double the number', 'Cite only WhatsApp'], ans: 'A', exp: 'Checking primary statistical releases catches misreported percentages early.', hint: 'Verify primary data source.', lvl: 'Advanced' },
          { q: 'What prepares a BA student best for a surprise Viva Voce oral defense on their term paper?', opts: ['Writing every argument yourself and maintaining personal page-numbered reading notes on your sources', 'Memorizing AI output blindly', 'Submitting without reading footnotes', 'Using huge jargon'], ans: 'A', exp: 'Genuine synthesis makes oral defense effortless and natural.', hint: 'Own your ideas.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'deg_ba_y1_comm',
        title: 'English Communication & Professional Writing',
        category: 'Communication',
        description: 'Master clear thesis statements, PEEL paragraph structure, formal emails, editing fluff & confident speaking.',
        iconName: 'FileText',
        tools: ['Google Docs / Grammar Check', 'Editorial Checklist'],
        whereUsed: ['Journalism & PR', 'Civil Services Mains', 'Corporate Comms'],
        englishChannel: 'The Writing Center UNC / Purdue OWL',
        hindiChannel: 'English With Rani Mam / Dear Sir',
        searchTopic: 'Academic Essay Structuring Formal Email Writing Clarity Communication',
        lessonIds: ['deg_ba_y1_com1', 'deg_ba_y1_com2', 'deg_ba_y1_com3'],
        lessonTitles: [
          'Argumentative Clarity: Sharp Thesis Statements & PEEL Paragraph Logic',
          'Crisp Workplace Writing: Emails, Executive Summaries & Cutting Wordy Fluff',
          'Spoken Fluency: Structuring 3-Minute Policy & Career Talks Confidently'
        ],
        summaries: [
          'Replace vague broad intros with testable Thesis Claims backed by Point-Evidence-Explanation-Link paragraphs.',
          'Write clear action-oriented workplace emails and trim passive wordiness by 30%.',
          'Deliver poised 3-minute structured talks with strong opening hooks and crisp takeaways.'
        ],
        concepts: [
          '"Education is very important since ancient times..." wastes your reader’s attention—strong academic and professional writing states a crisp, debatable Thesis Claim in Sentence 2!',
          'Each paragraph should advance ONE clear Point supported by Evidence, Explained in context, and Linked back (PEEL).',
          'Great workplace emails put the Action / Request in Line 2 with bulleted dates, not buried inside a 15-line wall of text.'
        ],
        whyImportant: 'Articulate writing and persuasive speaking are the hallmark strengths of top BA graduates across every industry.',
        codeOrFormula: [
          'PEEL Paragraph:\nPoint (Topic Claim) -> Evidence (Data/Quote) -> Explanation (Why it proves Point) -> Link',
          'Fluff Cut Example:\nWeak: "Due to the fact that there was a delay..." -> Strong: "Because delivery slipped..."',
          'Workplace Email: Subject [Action + Date] -> 1-Line Context -> Bulleted Request -> Clear Next Step'
        ],
        keyTerms: [
          ['Thesis Statement', 'One sharp debatable sentence stating your central claim and roadmap upfront.'],
          ['PEEL Structure', 'Point, Evidence, Explanation, Link framework keeping paragraphs focused and logical.'],
          ['Active Voice', 'Direct subject-verb clarity ("The committee approved the grant") over clunky passive phrasing.'],
          ['BLUF (Bottom Line Up Front)', 'Leading professional memos/emails with the key decision or request immediately.']
        ],
        branches: [
          ['Essay Craft', ['Debatable Thesis', 'PEEL Paragraphs', 'Counter-Arguments']],
          ['Crisp Editing', ['Cut Filler Words', 'Active Voice', 'Short Clear Sentences']],
          ['Formal Emails', ['Clear Subject Line', 'BLUF Request', 'Polite Sign-off']],
          ['Oral Delivery', ['Hook-Body-Close', 'Signposting Transitions', 'Pace & Pauses']]
        ],
        realLife: [
          'Rewriting a dense 400-word scholarship statement into a gripping 250-word narrative.',
          'Sending a crisp internship inquiry email that a busy editor actually reads and replies to.',
          'Structuring a 3-minute classroom debate speech with two sharp data points and zero rambling.'
        ],
        mistakes: [
          'Starting essays with clichés like `"Since the dawn of civilization..."` instead of jumping into the core tension.',
          'Writing 300-word paragraphs with zero breaks and vague passive verbs.'
        ],
        practicalGoals: [
          'Draft a crisp 2-sentence Thesis Statement + 1 complete PEEL paragraph backed by a real stat.',
          'Edit a bloated 200-word bureaucratic memo down below 110 words while keeping 100% meaning.',
          'Write 2 professional emails (Internship Cold Outreach & Professor Recommendation Request).'
        ],
        expectedOutputs: [
          'Thesis + PEEL Essay Sample',
          'Before/After Concise Edit Sheet',
          '2 Polished Workplace Email Templates'
        ],
        quizzes: [
          { q: 'Which Thesis Statement is strongest for an academic/policy essay?', opts: ['"Urban transport has many problems and benefits in India."', '"Expanding feeder electric buses alongside metro stations cuts commuter last-mile costs 3x faster than building flyovers."', '"Since ancient times cities have grown."', '"In this essay I will write about buses."'], ans: 'B', exp: 'Strong thesis statements make a specific, arguable claim backed by reasoning.', hint: 'Specific & arguable claim.', lvl: 'Beginner' },
          { q: 'What does the "E" for Explanation inside PEEL paragraphs do?', opts: ['Repeats the quote twice', 'Connects the Evidence explicitly back to prove why your Point matters', 'Lists bibliography URLs', 'Adds greeting'], ans: 'B', exp: 'Evidence never speaks for itself; your analysis explains how it proves your point.', hint: 'Bridge evidence to claim.', lvl: 'Beginner' },
          { q: 'Which workplace email subject line helps a busy manager respond fastest?', opts: ['"Query"', '"Internship Application — BA Economics (Available May–July)"', '"Hello Sir pls read urgent!!"', '"Document attached"'], ans: 'B', exp: 'Specific subjects communicate topic, role, and timeframe immediately.', hint: 'Specific informative subject.', lvl: 'Beginner' },
          { q: 'How does BLUF ("Bottom Line Up Front") improve formal memos and emails?', opts: ['States the key request or conclusion in the opening two lines before supporting context', 'Hides decision until last line', 'Uses all uppercase letters', 'Removes greetings'], ans: 'A', exp: 'Busy readers grasp action items immediately without wading through lengthy buildup.', hint: 'Lead with key takeaway.', lvl: 'Intermediate' },
          { q: 'Which revision cuts wordiness while strengthening clarity?', opts: ['"It is important to note that a decision was made by the board to delay..."', '"The board delayed the launch until June."', '"Due to the fact that delaying happened..."', '"With reference to above mentioned decision..."'], ans: 'B', exp: 'Active voice + concrete verbs trim useless filler words cleanly.', hint: 'Active subject + strong verb.', lvl: 'Intermediate' },
          { q: 'Why address a strong Counter-Argument directly inside a persuasive essay?', opts: ['Demonstrates intellectual fairness and preempts obvious reader objections before dismantling them with evidence', 'Proves your own thesis is wrong', 'Fills minimum page limit', 'Confuses markers'], ans: 'A', exp: 'Engaging steelmanned objections makes essays deeply credible.', hint: 'Preempt objections fairly.', lvl: 'Intermediate' },
          { q: 'In a 3-minute oral presentation, what do verbal "Signposts" ("First... Turning to the cost challenge... Finally...") accomplish?', opts: ['Help listeners follow your structure effortlessly since listeners cannot re-read spoken sentences', 'Waste speaking time', 'Replace slides completely', 'Lower tone'], ans: 'A', exp: 'Auditory signposts prevent listeners from getting lost mid-talk.', hint: 'Guide listener attention.', lvl: 'Advanced' },
          { q: 'When editing your own essay draft, why reading paragraphs ALOUD catches hidden flaws instantly?', opts: ['Stumbling over long breathless clauses immediately exposes awkward rhythm and bloated sentences', 'Makes grammar checker obsolete', 'Fixes spelling', 'Changes font'], ans: 'A', exp: 'Your ear catches clunky syntax and missing transitions faster than silent skimming.', hint: 'Ear test for sentence rhythm.', lvl: 'Advanced' },
          { q: 'If writing a cold internship email with no mutual connection, what 3-part body works best?', opts: ['Who you are + 1 specific reason you admire/researched their work + 1 concrete small skill/sample link + clear polite ask', '5 paragraphs of life story', '"Give me any job pls"', 'Empty body with `Resume.pdf`'], ans: 'A', exp: 'Concise tailored value + proof beats generic mass-blasts every time.', hint: 'Tailored proof + polite ask.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s1_factcheck',
        title: 'Media Literacy, Source Evaluation & Fact-Checking',
        category: 'Media & Critical Thinking',
        description: 'Verify viral claims, spot cherry-picked statistics, trace primary reports & apply SIFT digital verification.',
        iconName: 'SearchCheck',
        tools: ['SIFT Framework', 'Reverse Image Search', 'AltNews / PIB Fact Check Habits'],
        whereUsed: ['Journalism', 'Public Policy', 'Civic Literacy & Civil Services'],
        englishChannel: 'CrashCourse Navigating Digital Information / Mike Caulfield',
        hindiChannel: 'StudyIQ / The Lallantop Explainer',
        searchTopic: 'SIFT Method Media Literacy Fact Checking Lateral Reading',
        lessonIds: ['ba_s1_fc1', 'ba_s1_fc2', 'ba_s1_fc3'],
        lessonTitles: [
          'The SIFT Method & Lateral Reading (How Fact-Checkers Outsmart Polished Fakes)',
          'Spotting Out-of-Context Photos, Deepfakes & Cherry-Picked Charts',
          'Evaluating Think-Tank Studies, Polling Bias & Conflict-of-Interest Disclosures'
        ],
        summaries: [
          'Stop reading a suspicious site vertically—open new tabs ("Lateral Reading") to inspect who funds and trusts it.',
          'Verify viral images via Reverse Image Search and inspect cropped chart axes before sharing.',
          'Question funding sources, sample selection bias, and causal overclaims in viral policy studies.'
        ],
        concepts: [
          'College students instinctively check a website logo and "About Us" page ("vertical reading")—professional fact-checkers immediately open a NEW tab to search who actually owns and funds that outlet ("lateral reading")!',
          'Most viral misinformation uses REAL photos/videos from 4 years ago in a completely different country with a false new caption.',
          'The SIFT habit: Stop -> Investigate the source -> Find better coverage -> Trace claims back to primary origin.'
        ],
        whyImportant: 'Critical evaluation protects both professional journalists/researchers and everyday civic judgment.',
        codeOrFormula: [
          'S.I.F.T.:\nS = Stop (Don’t share on emotion)\nI = Investigate Source\nF = Find Better Coverage\nT = Trace to Original Data/Quote',
          'Lateral Reading: Open 2 New Tabs -> Search "[Outlet Name] funding credibility" BEFORE reading article body',
          'Red Flag Test: Viral claim sparks outrage + lacks date/location/primary link -> Pause & Trace!'
        ],
        keyTerms: [
          ['SIFT Framework', 'Four-step verification habit: Stop, Investigate source, Find better coverage, Trace original context.'],
          ['Lateral Reading', 'Checking outside reputation across new browser tabs instead of trusting a site own "About" page.'],
          ['False Context', 'Genuine historical photo or speech clip deceitfully reposted under a fake current event caption.'],
          ['Funding Disclosure', 'Checking who sponsored a study to detect commercial or political conflicts of interest.']
        ],
        branches: [
          ['SIFT Habits', ['Stop Emotional Share', 'Investigate Source', 'Trace Original Quote']],
          ['Visual Checks', ['Reverse Image Search', 'Date & Weather Clues', 'Cropped Clips']],
          ['Number Skepticism', ['Truncated Axes', 'Tiny Samples', 'Denominator Missing']],
          ['Institutional Bias', ['Who Funded Study?', 'Peer-Reviewed vs Blog', 'Consensus Check']]
        ],
        realLife: [
          'Tracing a viral "2026 flood photo" back via Reverse Image Search to a 2018 archive photo from another city.',
          'Discovering an alarming `"300% crime jump"` headline came from 1 incident rising to 4 in a tiny town.',
          'Checking whether a glowing nutrition study was secretly funded entirely by a soft-drink lobby.'
        ],
        mistakes: [
          'Judging website credibility solely by sleek web design or `.org` domain extension (anyone can buy `.org` for ₹800!).',
          'Sharing outrageous screenshots without verifying the original speech or full context.'
        ],
        practicalGoals: [
          'Audit 2 viral news/social claims using Lateral Reading + SIFT step-by-step.',
          'Perform Reverse Image / Frame verification tracing a misattributed photo back to origin.',
          'Spot 3 statistical tricks (missing denominator, truncated axis, survivorship bias) in sample media clips.'
        ],
        expectedOutputs: [
          'SIFT Lateral Reading Verification Log',
          'Original Source Trace Report',
          'Statistical Red-Flag Critique Sheet'
        ],
        quizzes: [
          { q: 'What is "Lateral Reading" when evaluating an unfamiliar online research site?', opts: ['Opening new browser tabs to check what independent trusted sources say about that site’s funding and accuracy', 'Reading left to right only', 'Checking only the site own "About Us" page', 'Counting ads'], ans: 'A', exp: 'External consensus reveals hidden partisan/commercial agendas far faster than reading a site self-description.', hint: 'Check outside reputation in new tabs.', lvl: 'Beginner' },
          { q: 'Does a `.org` web domain guarantee a non-profit unbiased educational source?', opts: ['Yes always', 'No—anyone worldwide can buy a `.org` domain without verification; investigate who actually runs it', 'Only universities use `.org`', 'Only government uses `.org`'], ans: 'B', exp: '`.org` is an open commercial domain available to lobbying fronts and anyone else.', hint: 'Domain suffix != credibility.', lvl: 'Beginner' },
          { q: 'In the SIFT fact-checking method, what does "T" stand for?', opts: ['Tweet immediately', 'Trace claims, quotes, and media back to their original primary source/context', 'Trust headlines', 'Translate blindly'], ans: 'B', exp: 'Tracing to original reports/footage exposes out-of-context distortion.', hint: 'Back to primary origin.', lvl: 'Beginner' },
          { q: 'A viral post shows an authentic dramatic photo blaming yesterday’s city policy, yet Reverse Image Search reveals it was taken in 2017 in another country. What misinformation type is this?', opts: ['False Context / Misattribution', 'Computer virus', 'Typographical error', 'Statistical rounding'], ans: 'A', exp: 'Repurposing real older media under false captions is the most common viral manipulation.', hint: 'Real photo, false time/place.', lvl: 'Intermediate' },
          { q: 'A headline claims `"Electric Scooter Fires Doubled 100% This Month!"` based on 1 incident becoming 2 across 50,000 scooters. What is missing?', opts: ['Absolute base rate & denominator context showing tiny baseline risk', 'Font color', 'Author middle name', 'Emoji'], ans: 'A', exp: 'Large percentage swings over tiny base counts (1 -> 2) exaggerate real risk dramatically.', hint: 'Check tiny base numbers.', lvl: 'Intermediate' },
          { q: 'Why pause (`Stop` in SIFT) especially when a post makes you feel sudden intense anger or validation?', opts: ['High-arousal outrage bypasses critical checks and drives viral sharing of falsehoods', 'Anger breaks Wi-Fi', 'Browsers lock tabs', 'Stats turn negative'], ans: 'A', exp: 'Emotional manipulation is deliberately engineered to suppress verification.', hint: 'Outrage bypasses skepticism.', lvl: 'Intermediate' },
          { q: 'An article quotes a study saying `"Drink X boosts memory 40%"` without linking the paper. Searching reveals it tested 8 mice and was funded by Brand X. Which 3 flaws apply?', opts: ['Unlinked secondary claim + tiny non-human sample + undisclosed commercial conflict of interest', 'Only spelling mistake', 'Too many participants', 'Too expensive'], ans: 'A', exp: 'Checking primary paper methodology & funding exposes weak commercial hype.', hint: 'Sample + species + funding.', lvl: 'Advanced' },
          { q: 'Why can a single short 8-second clipped video quote mislead audiences completely?', opts: ['Removing the preceding/following sentence can flip sarcasm, hypothetical examples, or caveats into seeming endorsements', '8 seconds breaks MP4 audio', 'Video removes lighting', 'No caption exists'], ans: 'A', exp: 'Always locate the full surrounding speech transcript before quoting or judging.', hint: 'Restore full surrounding context.', lvl: 'Advanced' },
          { q: 'What distinguishes strong Investigative Journalism from random partisan opinion blogs?', opts: ['Named on-the-record documents/data, right-of-reply offered to subjects, transparent methodology & visible corrections policy', 'Loud exclamation marks', 'Zero sources cited', 'Never printing corrections'], ans: 'A', exp: 'Accountable verification standards and transparent corrections separate journalism from commentary.', hint: 'Accountability & documentation.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s1_citations',
        title: 'Academic Referencing & Zotero Workflow',
        category: 'Academic Skills',
        description: 'Manage sources cleanly with Zotero/Google Scholar, master APA/MLA/Chicago styles & eliminate accidental plagiarism.',
        iconName: 'BookOpen',
        tools: ['Zotero (Free)', 'Google Docs', 'Google Scholar'],
        whereUsed: ['BA Dissertations', 'Journalism Fact Packs', 'Postgrad Prep'],
        englishChannel: 'Scribbr / Andy Stapleton',
        hindiChannel: 'Research Methodology Hindi / StudyIQ',
        searchTopic: 'Zotero Reference Manager Tutorial APA MLA Citation Guide',
        lessonIds: ['ba_s1_ct1', 'ba_s1_ct2', 'ba_s1_ct3'],
        lessonTitles: [
          'Why Citations Matter: Plagiarism Traps, Paraphrasing vs Direct Quotes',
          'Hands-On Zotero Library: One-Click Capture, Tags & Auto-Bibliographies',
          'APA vs MLA vs Chicago Basics for Humanities & Social Sciences'
        ],
        summaries: [
          'Paraphrase concepts authentically in fresh structure with credit instead of "patchwriting" swaps.',
          'Capture books/journal PDFs cleanly into Zotero and generate error-free bibliographies in 1 click.',
          'Pick the right citation format (APA author-date for social sciences, MLA for literature, Chicago footnotes for history).'
        ],
        concepts: [
          '"Patchwriting" (copying a scholar sentence and swapping 3 words with synonyms) STILL counts as plagiarism even if you drop a footnote at the end—true paraphrasing rebuilds the idea from understanding and credits the source!',
          'Typing 35 bibliography entries manually wastes hours and creates silly punctuation errors; free tools like Zotero store PDFs, highlights, and switch from APA to Chicago in 2 seconds.',
          'Keep quotation marks around exact borrowed phrases (`"..."`) alongside page numbers.'
        ],
        whyImportant: 'Saves dozens of hours during BA term papers, dissertations, and competitive MA/fellowship applications.',
        codeOrFormula: [
          'True Paraphrase Check: Close original PDF -> Write idea fresh -> Re-open to verify accuracy & add (Author, Year)',
          'Style Guide Map:\nAPA (Author, Year) -> Economics/Sociology | MLA -> Literature | Chicago Notes -> History',
          'Zotero Flow: Browser Connector Save -> Tag by Chapter -> Insert Citation in Google Docs'
        ],
        keyTerms: [
          ['Patchwriting', 'Improper paraphrasing that merely tweaks a few synonyms while keeping original sentence structure.'],
          ['Zotero', 'Free open-source reference manager saving articles and auto-formatting APA/MLA/Chicago bibliographies.'],
          ['In-Text Citation', 'Brief bracket or footnote pointing cleanly to the full entry in References/Works Cited.'],
          ['DOI', 'Digital Object Identifier—permanent unbreakable link for academic journal articles.']
        ],
        branches: [
          ['Academic Integrity', ['True Paraphrasing', 'Quote + Page No.', 'Avoid Patchwriting']],
          ['Zotero Workflow', ['1-Click Browser Save', 'PDF Annotations', 'Folder & Tags']],
          ['Citation Styles', ['APA 7th (Social Sci)', 'MLA (Literature)', 'Chicago Footnotes']],
          ['Source Quality', ['Peer-Reviewed DOI', 'Editions & Dates', 'Verify Metadata']]
        ],
        realLife: [
          'Converting a 25-source BA sociology dissertation bibliography from Chicago to APA in 3 clicks inside Zotero.',
          'Organizing 40 research PDFs neatly with chapter tags (`#ch1_intro`, `#methodology`) instead of `Downloads/paper(4).pdf`.',
          'Rewriting a dense economic quote into clean original prose while citing `(Sen, 1999)` cleanly.'
        ],
        mistakes: [
          'Leaving raw messy URLs like `https://google.com/url?...` inside academic bibliographies instead of full Author, Year, Title, Journal/Publisher.',
          'Forgetting to review Zotero auto-imported metadata (some websites import author names in ALL CAPS or omit dates).'
        ],
        practicalGoals: [
          'Install/configure a Zotero (or structured Sheet) Library holding 8 tagged real scholarly sources.',
          'Practice transforming 2 dense academic quotes into honest non-patchwritten paraphrases with citations.',
          'Format one 5-entry bibliography cleanly in both APA 7th and Chicago Note style.'
        ],
        expectedOutputs: [
          'Tagged 8-Source Reference Library',
          'Paraphrase Integrity Practice Sheet',
          'Dual-Format APA & Chicago Bibliography'
        ],
        quizzes: [
          { q: 'What is "Patchwriting" and why does it still fail academic integrity standards?', opts: ['Keeping an author’s exact sentence structure while swapping a few synonyms; must rewrite freshly from comprehension + cite', 'Fixing broken PDFs', 'Using Zotero tags', 'Writing footnotes in ink'], ans: 'A', exp: 'True paraphrasing expresses the idea in fresh structure and vocabulary while crediting origin.', hint: 'Synonym-swapping trap.', lvl: 'Beginner' },
          { q: 'Which citation style uses numbered footnotes/endnotes extensively and is classic in History departments?', opts: ['Chicago Notes & Bibliography', 'HTML', 'Python PEP8', 'CSS Grid'], ans: 'A', exp: 'History heavily favors Chicago Notes/Bibliography for archival source richness.', hint: 'Historical footnote standard.', lvl: 'Beginner' },
          { q: 'What does a DOI (`10.1093/...`) provide that ordinary web URLs often lose over time?', opts: ['A permanent, stable identifier for academic journal articles even if publisher URL paths change', 'Free printer ink', 'Automatic thesis writing', 'Larger font'], ans: 'A', exp: 'DOIs prevent link rot in scholarly citations.', hint: 'Permanent journal link.', lvl: 'Beginner' },
          { q: 'When using Zotero’s 1-click browser capture button, what quick manual check prevents messy bibliographies?', opts: ['Inspect captured Author, Title Case, and Publication Year fields because messy websites import incomplete metadata', 'Delete all titles', 'Switch to Notepad', 'Hide dates'], ans: 'A', exp: 'Garbage metadata in = garbage bibliography out; a 5-second metadata check ensures flawless citations.', hint: 'Clean imported metadata.', lvl: 'Intermediate' },
          { q: 'If you copy a vivid 12-word phrase verbatim from an article, what TWO things are required?', opts: ['Enclose exact words inside quotation marks `"..."` AND include Author, Year, and Page number', 'Only list author at very end of paper', 'Change 1 comma', 'Remove year'], ans: 'A', exp: 'Exact wording always requires quotation marks plus exact page/location credit.', hint: 'Quotes + exact attribution.', lvl: 'Intermediate' },
          { q: 'Why is APA 7th format (`Author, Year`) especially common in Economics, Sociology, and Empirical Social Sciences?', opts: ['Highlights publication recency immediately in-text (`2024` vs `1975`) since empirical data ages rapidly', 'Uses shortest fonts', 'Forbids books', 'Only works in India'], ans: 'A', exp: 'Seeing `(Sharma, 2024)` right inside sentences signals timeliness instantly.', hint: 'Date visibility in social sciences.', lvl: 'Intermediate' },
          { q: 'What does `"Secondary Citation"` (`Author A, as cited in Author B, 2022`) signal, and what is best practice?', opts: ['You did not read Author A directly—best practice is to locate and read Author A original work whenever accessible', 'Bonus points always', 'Deletes Author B', 'Forbidden by law'], ans: 'A', exp: 'Reading primary texts avoids inheriting someone else’s misreading.', hint: 'Verify original cited work.', lvl: 'Advanced' },
          { q: 'How does organizing PDFs with Chapter Tags (`#lit_review`, `#case_study`) in Zotero beat deep nested Windows folders?', opts: ['A single foundational paper relevant to Chapters 1 AND 4 can carry both tags without duplicating PDF files', 'Tags write essays', 'Folders cannot store PDFs', 'Deletes pages'], ans: 'A', exp: 'Many-to-many tagging beats rigid single-folder trees cleanly.', hint: 'Multi-chapter cross-referencing.', lvl: 'Advanced' },
          { q: 'Which rule distinguishes Common Knowledge (no citation needed) from Research Claim (citation required)?', opts: ['Uncontested standard facts ("India gained independence in 1947") need no citation; specific statistics, interpretations, or theories ("62% of...") always require credit', 'Every single word needs footnotes', 'Only quotes need credit', 'Stats never need sources'], ans: 'A', exp: 'Empirical stats, niche facts, and scholarly interpretations always require explicit attribution.', hint: 'Stats & interpretations need credit.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s1_civic_present',
        title: 'Visual Presentation & Career Storytelling',
        category: 'Career & Communication',
        description: 'Design crisp uncluttered policy/seminar slides, data visuals & compelling 2-minute career introductions.',
        iconName: 'Presentation',
        tools: ['Google Slides / Canva / PowerPoint'],
        whereUsed: ['College Seminars', 'Think-Tank Briefings', 'Campus Placements'],
        englishChannel: 'Garr Reynolds (Presentation Zen) / Duarte',
        hindiChannel: 'Warikoo / WsCube Tech Canva',
        searchTopic: 'Presentation Design Storytelling Uncluttered Slides Communication',
        lessonIds: ['ba_s1_cp1', 'ba_s1_cp2', 'ba_s1_cp3'],
        lessonTitles: [
          'Killing "Death by PowerPoint": 1-Idea-Per-Slide & Action Headlines',
          'Presenting Tables, Quotes & Maps Legibly in Seminars & Briefings',
          'Crafting a Memorable 90-Second Academic & Career Story'
        ],
        summaries: [
          'Eliminate walls of 10pt slide paragraphs so audiences actually listen to *you* speak instead of squinting.',
          'Highlight the key row or trend visually on slides while keeping spoken details on cue cards.',
          'Connect your BA curiosity, projects, and real-world initiative into a confident 90-second story.'
        ],
        concepts: [
          'If your slide contains 120 words, the audience spends the whole minute silently reading ahead while tuning out your voice—put crisp 12-word Action Headlines + 1 clear chart/visual on screen, and deliver nuance verbally!',
          'Rule of 6×6: keep text sparse, high-contrast, and legible from the back row (`>= 24pt` body text).',
          'Never introduce yourself as "I am pursuing BA, I like reading"—anchor in real curiosity & proof: "I study urban mobility and recently analyzed bus ridership trends across 3 wards..."'
        ],
        whyImportant: 'Turns deep BA subject knowledge into high-impact seminar, MUN, fellowship, and interview presence.',
        codeOrFormula: [
          'Action Slide Title:\nWeak: "Literacy Data" -> Strong: "Female Literacy Rose +14 pts in Rural Blocks (2011–2021)"',
          'Slide Legibility Rules: Min 24pt text | Max 1 Visual Focus | High Contrast Dark-on-Light',
          '90-Sec Career Story: Core Curiosity -> Concrete Project/Research Proof -> Next Goal'
        ],
        keyTerms: [
          ['Action Title', 'Slide headline stating the core conclusion rather than a vague one-word label.'],
          ['Visual Anchor', 'One focal chart, quote, or timeline anchoring audience attention per slide.'],
          ['Pre-Attentive Highlight', 'Coloring the single important bar bright teal while keeping background bars muted gray.'],
          ['Curiosity-Proof Pitch', 'Introducing yourself through real topics investigated and artifacts built rather than generic hobbies.']
        ],
        branches: [
          ['Slide Clarity', ['1 Idea Per Slide', '24pt+ Legibility', 'Action Headlines']],
          ['Data Slides', ['Highlight 1 Series', 'Mute Gridlines', 'Clean Source Line']],
          ['Delivery', ['Eye Contact > Screen', 'Pause on Key Stat', 'Q&A Composure']],
          ['Career Intro', ['90-Sec Story', 'Concrete Proof', 'Role Fit']]
        ],
        realLife: [
          'Winning Best Seminar Presenter by trimming 450 words of slide clutter down to 5 crisp visual slides.',
          'Highlighting ONE state trend line in bold navy while graying out 10 comparison lines.',
          'Answering "Tell me about yourself" smoothly at an NGO/editorial internship panel in 75 seconds.'
        ],
        mistakes: [
          'Turning your back to the room to read tiny yellow text off a crowded PowerPoint slide.',
          'Putting animated flying clip art on serious policy or dissertation decks.'
        ],
        practicalGoals: [
          'Redesign 3 text-heavy "wall of bullets" slides into Action-Headline visual slides.',
          'Build a 5-slide Policy/Topic Briefing Deck with highlighted chart and >=24pt legibility.',
          'Write and time your sharp 90-second Career/Internship Introduction script.'
        ],
        expectedOutputs: [
          'Before/After Slide Makeover',
          '5-Slide Visual Briefing Deck',
          '90-Second Career Pitch Script'
        ],
        quizzes: [
          { q: 'Why do dense 120-word paragraph slides ruin audience engagement?', opts: ['Audiences silently read the slide instead of listening to the speaker; slides are visual anchors, not printed handouts', 'Projectors overheat', 'PowerPoint deletes text', 'Audience prefers tiny fonts'], ans: 'A', exp: 'Keep slides scannable (Action Headline + 1 visual/3 crisp phrases) while you speak the story.', hint: 'Slides complement speech, not replace it.', lvl: 'Beginner' },
          { q: 'Which slide title communicates clearest insight immediately?', opts: ['"Results"', '"Youth Voter Turnout Jumped 12% Where Campus Drives Ran"', '"Table 4"', '"Introduction Continued"'], ans: 'B', exp: 'Action titles summarize the takeaway directly.', hint: 'Headline states insight.', lvl: 'Beginner' },
          { q: 'What is "Pre-Attentive Highlighting" on a comparison bar chart slide?', opts: ['Keeping comparison bars muted gray while highlighting your focal bar/district in a bold brand color', 'Making every bar a different neon rainbow hue', 'Adding 3D shadows', 'Hiding numbers'], ans: 'A', exp: 'Selective color directs audience eyes straight to your key point in <1 second.', hint: 'Focus attention with selective color.', lvl: 'Beginner' },
          { q: 'What minimum body font size keeps slides cleanly legible from the back of a college lecture hall?', opts: ['10pt', '12pt', '22pt–24pt+', '6pt'], ans: 'C', exp: 'Large typography enforces conciseness and physical room readability.', hint: 'Back-row legibility.', lvl: 'Intermediate' },
          { q: 'If a panel asks you to present a 10-minute topic in 4 minutes due to schedule delays, what should you keep vs cut?', opts: ['Keep Core Question + Top 2 Evidence Findings + Conclusion; skip secondary background details', 'Talk twice as fast reading all 20 slides', 'Skip conclusion', 'Spend 3 minutes on title slide'], ans: 'A', exp: 'Time-boxed clarity preserves core impact calmly.', hint: 'Protect core insight + close.', lvl: 'Intermediate' },
          { q: 'What separates a memorable BA interview intro ("Tell me about yourself") from a generic one?', opts: ['Anchoring in a concrete topic researched, tool used (Sheets/writing), and clear motivation for the role', 'Reciting your 10th board roll number', 'Listing "cricket and music" as primary skills', 'Speaking for 7 minutes'], ans: 'A', exp: 'Specific proof demonstrates initiative and direction.', hint: 'Curiosity + proof + goal.', lvl: 'Intermediate' },
          { q: 'When presenting a long historical or literary quote on screen, how should you handle it gracefully?', opts: ['Show a crisp 2-line excerpt bolding the key phrase rather than pasting a 15-line wall of text', 'Paste whole page in 9pt font', 'Read silently', 'Delete citation'], ans: 'A', exp: 'Focused highlighted excerpts retain impact while staying readable.', hint: 'Highlighted short excerpt.', lvl: 'Advanced' },
          { q: 'How should you handle an unexpected Q&A question whose exact stat you do not know offhand?', opts: ['Acknowledge honestly ("I don’t have that 2024 figure handy—I can verify and share it; based on X trend...") rather than guessing fake stats', 'Invent a confident fake percentage', 'Panic silently', 'Argue angrily'], ans: 'A', exp: 'Intellectual honesty builds far more trust than bluffing.', hint: 'Credible honest handling.', lvl: 'Advanced' },
          { q: 'Why maintain a separate Detailed Speaker Notes / Appendix PDF instead of cramming footnotes onto main slides?', opts: ['Keeps live visuals clean while keeping exact data/methodology ready if judges drill into details during Q&A', 'Deletes notes', 'Slows PDF', 'Hides citations'], ans: 'A', exp: 'Appendix backup slides win Q&A credibility without cluttering main delivery.', hint: 'Clean main deck + rich appendix.', lvl: 'Advanced' }
        ]
      })
    ]
  },
  {
    semesterNumber: 2,
    semesterLabel: 'Semester 2',
    subtitle: 'Evidence & Communication: Quantitative Reasoning, Primary Evidence Synthesis, Policy Formatting, Survey Design, Editorial Writing & Visual Summaries',
    modules: [
      buildCompactCourse({
        id: 'ba_s2_quant_reason',
        title: 'Quantitative Reasoning & Demographic Charts',
        category: 'Data Literacy',
        description: 'Interpret rates per 100k, inflation-adjusted real figures, index numbers (Base=100) & demographic pyramids accurately.',
        iconName: 'BarChart3',
        tools: ['Excel / Sheets', 'RBI / Census Tables'],
        whereUsed: ['Economics & Policy', 'Journalism Data Desks', 'UPSC CSAT / Research'],
        englishChannel: 'Khan Academy Statistics / Economist Data',
        hindiChannel: 'StudyIQ / Mrunal Economy Basics',
        searchTopic: 'Quantitative Reasoning Index Numbers Real vs Nominal Rates Per Capita',
        lessonIds: ['ba_s2_qr1', 'ba_s2_qr2', 'ba_s2_qr3'],
        lessonTitles: [
          'Per-Capita Normalization, Sex Ratios & Rates per 1,00,000 Population',
          'Real vs Nominal Figures (CPI Inflation Adjustment) & Base-100 Indexes',
          'Spotting Ecological Fallacy, Simpson’s Paradox & Misleading Averages'
        ],
        summaries: [
          'Stop comparing raw totals across huge and tiny states—normalize per capita or per 1,00,000 cleanly.',
          'Adjust rupee budgets over decades for CPI inflation so 2005 vs 2025 comparisons stay truthful.',
          'Recognize when aggregate averages hide opposite subgroup trends (Simpson’s Paradox).'
        ],
        concepts: [
          'Comparing total hospitals in Uttar Pradesh (~240M people) against Goa (~1.5M) directly misleads completely—Per-1,00,000 population rate makes fair comparisons instant!',
          'A state education budget rising from ₹1,000 Cr to ₹2,000 Cr over 15 years sounds like "doubling," unless inflation doubled prices during the exact same period (zero real growth!).',
          'Simpson’s Paradox occurs when a trend appears inside every subgroup yet flips upside-down when subgroups combine unevenly.'
        ],
        whyImportant: 'Equips BA students in Economics, Pol-Sci, Sociology, and Media to reason sharply with public statistics.',
        codeOrFormula: [
          'Rate_Per_100k = (Event_Count / Total_Population) * 100000',
          'Real_Value_BaseYear = (Nominal_Value / Current_CPI) * Base_CPI\nIndex_t = (Value_t / Value_Base) * 100',
          'Percentage_Points vs Relative_%:\n10% -> 12% = +2 percentage points OR +20% relative rise!'
        ],
        keyTerms: [
          ['Per-Capita Rate', 'Dividing counts by population size (`per 1,000` or `per 1,00,000`) for fair cross-region comparison.'],
          ['Nominal vs Real', 'Current-rupee sticker value vs inflation-adjusted constant-purchasing-power value.'],
          ['Percentage Points vs %', 'Absolute difference (`10% -> 15% = +5 pp`) vs relative proportional jump (`+50%`).'],
          ['Ecological Fallacy', 'Wrongly assuming group-level city averages describe every individual resident inside that city.']
        ],
        branches: [
          ['Normalization', ['Per Capita / 100k', 'Age-Standardization', 'PP vs Relative %']],
          ['Time & Money', ['CPI Deflator', 'Base-100 Indexing', 'CAGR Multi-Year']],
          ['Logical Traps', ['Simpson Paradox', 'Ecological Fallacy', 'Mean vs Median Skew']],
          ['Public Datasets', ['Census Tables', 'NFHS Indicators', 'RBI Handbook']]
        ],
        realLife: [
          'Explaining cleanly in an op-ed why a jump from 4% to 6% unemployment is `+2 percentage points` (+50% relative jump)—not mixing the two!',
          'Deflating 2012–2024 scholarship stipends by CPI to test whether real student purchasing power grew or shrank.',
          'Ranking Indian states fairly by hospital beds per 10,000 citizens instead of raw state counts.'
        ],
        mistakes: [
          'Confusing `+2 percentage points` with `+2%` (a massive 25x ambiguity in news writing!).',
          'Comparing raw nominal rupee outlays across 20 years without adjusting for inflation.'
        ],
        practicalGoals: [
          'Normalize a 10-state dataset into Per-1,00,000 rates and re-rank cleanly in Excel.',
          'Convert a 10-year nominal series into Inflation-Adjusted Real values & Base-100 Index.',
          'Solve 4 classic Percentage-Point vs Relative-% and Simpson’s Paradox case prompts.'
        ],
        expectedOutputs: [
          'State Per-Capita Normalized Sheet',
          'CPI-Adjusted Real Index Chart',
          'Quantitative Reasoning Case Workbook'
        ],
        quizzes: [
          { q: 'A micro-finance loan interest rate rises from 8% to 10%. What is the EXACT clearest way to describe this rise?', opts: ['Rose by 2 percentage points (a 25% relative increase)', 'Rose by 2% total income', 'Tripled', 'Dropped 2 points'], ans: 'A', exp: '10% - 8% = +2 percentage points; 2/8 = +25% relative increase.', hint: 'Distinguish pp vs relative %.', lvl: 'Beginner' },
          { q: 'Why divide state traffic accidents by registered vehicles or population (`per 1,00,000`) before ranking safest vs deadliest states?', opts: ['Large populous states naturally have higher raw counts even if individual per-person risk is lower', 'Division removes decimal points', 'Small states have no roads', 'Required by Excel'], ans: 'A', exp: 'Rate normalization adjusts fairly for unequal population denominators.', hint: 'Adjust for population size.', lvl: 'Beginner' },
          { q: 'If nominal student stipend grew 20% over 5 years while consumer inflation (CPI) jumped 35%, what happened to REAL purchasing power?', opts: ['Increased 20%', 'Fell in real terms because inflation outpaced stipend growth', 'Doubled', 'Zero change'], ans: 'B', exp: 'Real value declines whenever price inflation exceeds nominal growth.', hint: 'Purchasing power vs prices.', lvl: 'Beginner' },
          { q: 'What does setting Year 2015 = 100 in an Index Series allow an analyst to compare effortlessly?', opts: ['Directly compare cumulative % growth across unequal scales (e.g., Wheat Output vs GDP vs Literacy) on one clean chart', 'Hides base numbers forever', 'Converts kilograms to rupees', 'Deletes inflation'], ans: 'A', exp: 'Base-100 indexing puts wildly different units onto a unified relative growth scale.', hint: 'Unified relative growth scale.', lvl: 'Intermediate' },
          { q: 'What is the "Ecological Fallacy" in social research?', opts: ['Wrongly inferring an individual’s traits solely from aggregate average stats of the city/group they belong to', 'Studying forest pollution', 'Using green charts', 'Counting trees'], ans: 'A', exp: 'Aggregate group correlations do not automatically apply to individual members.', hint: 'Group average != individual fact.', lvl: 'Intermediate' },
          { q: 'University X admits a higher % of Female applicants than University Y in BOTH Arts and Science departments—yet overall University Y total % is higher because most women applied to tougher Science seats. What paradox is this?', opts: ['Simpson’s Paradox (unbalanced subgroup weights reversing overall aggregate percentage)', 'Benford Law', 'Pareto Principle', 'Hawthorne Effect'], ans: 'A', exp: 'Simpson’s Paradox arises from confounding subgroup weight differences.', hint: 'Subgroup composition reversal.', lvl: 'Intermediate' },
          { q: 'If City Median Household Income is ₹38,000/month while Mean Income is ₹1,15,000/month, what does this reveal?', opts: ['Strong right-skew from a small number of ultra-high-income households pulling the average sharply upward', 'Dataset has typos', 'Everyone earns ₹1.15L', 'Zero inequality'], ans: 'A', exp: 'Mean > Median signals positive right skew from upper-tail outliers.', hint: 'Skew pulls mean above median.', lvl: 'Advanced' },
          { q: 'When comparing urban youth unemployment across two surveys with wildly different sample definitions (30-day vs 7-day recall), what is mandatory?', opts: ['Verify methodological definitions align before pooling or comparing trend lines directly', 'Average both together blindly', 'Plot on same bar without note', 'Delete older survey'], ans: 'A', exp: 'Inconsistent survey definitions create artificial statistical breaks.', hint: 'Definitional comparability check.', lvl: 'Advanced' },
          { q: 'A regional literacy index grows from 40% to 60% in District A, and from 80% to 90% in District B. Which district closed a LARGER share of its remaining illiteracy gap?', opts: ['District B closed 50% of its remaining 20-pt illiteracy gap (10/20), whereas District A closed 33% (20/60)', 'District A gained zero', 'Both identical', 'Cannot calculate'], ans: 'A', exp: 'Gap-closure normalization evaluates progress fairly near upper ceilings (ceiling effect).', hint: 'Measure remaining gap closed.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s2_evidence_synth',
        title: 'Historical & Public Policy Evidence Synthesis',
        category: 'Policy & Humanities',
        description: 'Weigh archival/policy sources systematically, synthesize multi-document briefs & trace policy trade-offs clearly.',
        iconName: 'Scale',
        tools: ['Evidence Matrix Sheet', 'Policy Brief Template'],
        whereUsed: ['Public Policy Think-Tanks', 'Historical Archives', 'Civil Services Mains'],
        englishChannel: 'Purdue OWL / LSE Policy',
        hindiChannel: 'Sansad TV / StudyIQ Policy',
        searchTopic: 'Policy Brief Writing Evidence Synthesis Archival Research Methods',
        lessonIds: ['ba_s2_es1', 'ba_s2_es2', 'ba_s2_es3'],
        lessonTitles: [
          'Cross-Examining Conflicting Documents: Corroboration & Context Checks',
          'Building an Evidence Synthesis Matrix Across 6+ Sources',
          'Writing Decision-Ready Policy Memos: Options, Trade-Offs & Feasibility'
        ],
        summaries: [
          'Cross-check archival letters, legislative debates, and official orders using corroboration rather than single-source faith.',
          'Map themes, findings, limitations, and gaps cleanly across an Evidence Synthesis Table.',
          'Compare 3 concrete policy options honestly across Cost, Equity, Speed, and Implementation Risk.'
        ],
        concepts: [
          'Real policy and historical analysis refuses cherry-picking 1 favorable document—an Evidence Matrix lines up 6–8 sources side-by-side by Claim, Method, Evidence Quality, and Caveats.',
          'Ministers and NGO Directors do not have time for 40-page essays: they want a 2-page Policy Brief showing Problem -> 3 Realistic Options -> Explicit Trade-offs -> Clear Recommendation.',
          'Corroboration checks whether independent sources built under different incentives agree on core facts.'
        ],
        whyImportant: 'Core analytical superpower for Public Policy fellowships, UPSC Mains, think-tanks, and archival research.',
        codeOrFormula: [
          'Evidence Matrix Columns:\nSource | Year | Primary Claim | Data/Archive Proof | Sample/Context Limit | Corroborates?',
          'Policy Option Comparison:\nOption A (Status Quo) vs Option B (Cash Transfer) vs Option C (Targeted Voucher)\nScore on: Fiscal Cost | Admin Feasibility | Equity Reach',
          'Context Check: Who wrote it? When? For what audience? What was left unsaid?'
        ],
        keyTerms: [
          ['Corroboration', 'Verifying facts across independent primary records produced from distinct vantage points.'],
          ['Evidence Matrix', 'Structured synthesis grid organizing multiple sources by theme, findings, and limitations.'],
          ['Policy Trade-Off', 'Transparent comparison showing what each option gains AND costs (fiscal, political, operational).'],
          ['Presentism Bias', 'Misjudging historical actors solely by modern norms without reconstructing their institutional constraints.']
        ],
        branches: [
          ['Source Critique', ['Audience & Purpose', 'Cross-Corroborate', 'Spot Silences']],
          ['Synthesis Grid', ['Theme Columns', 'Agreement vs Clash', 'Evidence Strength']],
          ['Policy Analysis', ['Problem Framing', '3 Distinct Options', 'Cost & Equity Matrix']],
          ['Memo Delivery', ['1-Page Exec Summary', 'Visual Trade-Off Table', 'Implementation Steps']]
        ],
        realLife: [
          'Synthesizing 5 municipal budgets and CAG audit paras into a clean 2-page urban sanitation policy memo.',
          'Cross-checking a colonial railway report against regional vernacular newspaper accounts from the same year.',
          'Evaluating Direct Benefit Transfer vs In-Kind Ration delivery transparently using field evaluation studies.'
        ],
        mistakes: [
          'Writing a "Literature Review" that merely lists `"Author A said X. Author B said Y."` paragraph by paragraph instead of synthesizing *themes*.',
          'Recommending an idealized policy option while pretending it has zero financial cost or administrative bottlenecks.'
        ],
        practicalGoals: [
          'Complete a 5-source Evidence Synthesis Matrix on a real social/historical/policy question.',
          'Compare 3 realistic Policy Interventions cleanly using an explicit Cost-Equity-Feasibility table.',
          'Write a crisp 2-page Policy Brief with 150-word Executive Summary.'
        ],
        expectedOutputs: [
          '5-Source Evidence Synthesis Matrix',
          'Policy Options Trade-Off Grid',
          '2-Page Executive Policy Brief'
        ],
        quizzes: [
          { q: 'Why do strong researchers organize literature reviews using a Theme-Based Evidence Matrix instead of summarizing one paper per paragraph?', opts: ['Synthesizes agreements, contradictions, and evidence gaps across authors side-by-side', 'Uses fewer citations', 'Hides dates', 'Replaces reading papers'], ans: 'A', exp: 'Thematic synthesis reveals broader patterns and debates across scholarship.', hint: 'Synthesis > sequential summary.', lvl: 'Beginner' },
          { q: 'What is "Corroboration" in archival and policy research?', opts: ['Checking whether multiple independent sources agree on key facts before treating a claim as established', 'Copying 1 diary blindly', 'Highlighting PDFs yellow', 'Formatting footnotes'], ans: 'A', exp: 'Independent cross-verification lowers single-source bias or error.', hint: 'Independent cross-verification.', lvl: 'Beginner' },
          { q: 'Why MUST a credible Policy Brief include a "Trade-Offs / Risks" section alongside its Recommendation?', opts: ['Decision makers need honest visibility into costs, losers, and implementation hurdles to govern effectively', 'Makes memo longer', 'Proves recommendation fails', 'Required only for science'], ans: 'A', exp: 'Honest policy analysis weighs competing priorities rather than pitching one-sided propaganda.', hint: 'Honest cost-benefit realism.', lvl: 'Beginner' },
          { q: 'When reading a 1920s official commission report, what question uncovers hidden archival silences?', opts: ['"Whose voices were excluded from testifying, and what incentives shaped the official commissioners?"', '"What font printed the book?"', '"How many pages exist?"', '"Is PDF searchable?"'], ans: 'A', exp: 'Reading archives "against the grain" reveals omitted populations and official framing.', hint: 'Interrogate exclusions & incentives.', lvl: 'Intermediate' },
          { q: 'How does "Implementation Feasibility" differ from "Theoretical Desirability" in policy analysis?', opts: ['Evaluates whether local municipal staff, IT systems, and budgets can actually execute the rule on the ground without corruption/delays', 'Both mean same thing', 'Feasibility ignores budget', 'Only judges theory'], ans: 'A', exp: 'Great-on-paper policies fail routinely when local administrative capacity is ignored.', hint: 'Ground-level execution capacity.', lvl: 'Intermediate' },
          { q: 'What belongs inside the 150-word Executive Summary at the top of a Policy Brief?', opts: ['Core problem urgency, key evidence insight, and concrete recommended option—written LAST after finishing full brief', 'Only background history', 'Bibliography URLs', 'Blank placeholder'], ans: 'A', exp: 'Senior leaders often read only Page 1 first; pack complete decision clarity upfront.', hint: 'Complete decision clarity upfront.', lvl: 'Intermediate' },
          { q: 'Two credible field evaluations reach opposite results on a school voucher pilot in two states. What synthesis insight adds highest value?', opts: ['Examine institutional context differences (e.g., private school density, monitoring strength) explaining why effects diverged', 'Discard both studies', 'Average numbers blindly', 'Pick whichever matches personal opinion'], ans: 'A', exp: 'Context mechanisms explain external validity boundaries across regions.', hint: 'Explain conditional context.', lvl: 'Advanced' },
          { q: 'Why avoid "Presentism Bias" when writing historical synthesis?', opts: ['Projecting modern hindsight recklessly obscures how historical actors weighed constrained options within their own era', 'History has no lessons', 'Dates change order', 'Archives ban analysis'], ans: 'A', exp: 'Understanding contemporary constraints yields accurate historical causality before judging.', hint: 'Reconstruct period constraints.', lvl: 'Advanced' },
          { q: 'In a Policy Memo, why include a "Status Quo (Do Nothing)" baseline alongside 2 reform options?', opts: ['Establishes the concrete cost and trajectory of inaction so reforms are judged against real baseline drift', 'Fills 3 columns cleanly', 'Recommends doing nothing always', 'Skips data'], ans: 'A', exp: 'Inaction carries its own real costs and trends; measuring against Status Quo sharpens comparison.', hint: 'Baseline trajectory comparison.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s2_doc_format',
        title: 'Digital Documentation, LaTeX/Docs & Report Design',
        category: 'Digital Productivity',
        description: 'Build long-form clean dissertations & policy reports: automated Table of Contents, Styles, clean tables & accessible PDFs.',
        iconName: 'FileText',
        tools: ['Google Docs / MS Word Styles', 'PDF Accessibility'],
        whereUsed: ['BA Dissertations', 'Think-Tank Reports', 'NGO Annual Reports'],
        englishChannel: 'Kevin Stratvert / Leila Gharani',
        hindiChannel: 'My Big Guide / Learn More',
        searchTopic: 'Word Google Docs Automated Table of Contents Styles Dissertation Formatting',
        lessonIds: ['ba_s2_df1', 'ba_s2_df2', 'ba_s2_df3'],
        lessonTitles: [
          'Heading Styles (`H1/H2/H3`), Automated Table of Contents & Section Breaks',
          'Formatting Readable Academic Tables, Figures & Cross-References',
          'Accessible Clean PDFs: Alt-Text, Bookmarks, Margins & Final Proofing'
        ],
        summaries: [
          'Stop typing manual dot-leaders `.......... page 14`—use semantic Heading Styles updating TOCs in 1 click.',
          'Add numbered Figure/Table captions with clean borders, alignment, and automated cross-references.',
          'Export clean searchable PDFs with clickable outline bookmarks, alt-text, and zero orphan headings.'
        ],
        concepts: [
          'Students waste entire sleepless nights manually fixing page numbers in a typed Table of Contents after adding 1 paragraph on page 3—proper `Heading 1`/`Heading 2` Styles update the entire TOC automatically in 1 click!',
          'Use Keep-With-Next paragraph formatting so headings never sit stranded alone at the very bottom of a page ("orphan heading").',
          'Never paste blurry screenshots of Word tables—build native editable tables with right-aligned numbers and clear column headers.'
        ],
        whyImportant: 'Saves massive stress on 30-page BA dissertations, research internships, and polished NGO/media publications.',
        codeOrFormula: [
          'Clean Document Hierarchy:\nTitle -> Heading 1 (Chapters) -> Heading 2 (Sections) -> Heading 3 (Subsections) -> Normal Body',
          'Table Alignment Standard:\nText Left-Aligned | Numbers Right-Aligned (Fixed Decimals) | Clear Header Repeat Across Pages',
          'PDF Export Check: Searchable Text (not scanned image) + Document Outline Bookmarks + Alt-Text'
        ],
        keyTerms: [
          ['Heading Styles', 'Semantic outline styles driving automated Tables of Contents and clickable PDF navigation.'],
          ['Section Break', 'Splits portrait text chapters from landscape wide-table pages or Roman-numeral front-matter cleanly.'],
          ['Orphan Heading', 'Stranded section title sitting alone on the bottom line of a page while its text starts on the next page.'],
          ['Keep With Next', 'Paragraph rule gluing a heading permanently to its opening body paragraph across page breaks.']
        ],
        branches: [
          ['Outline System', ['H1/H2/H3 Styles', '1-Click Auto TOC', 'Roman vs Arabic Pages']],
          ['Tables & Figures', ['Auto Captions', 'Right-Align Numbers', 'Landscape Sections']],
          ['Typography', ['1.15–1.5 Line Space', 'Consistent Margins', 'Keep-With-Next']],
          ['PDF Polish', ['Clickable Bookmarks', 'Alt-Text Images', 'Print Margin Proof']]
        ],
        realLife: [
          'Updating a 45-page BA dissertation Table of Contents + List of Figures cleanly in 2 seconds before final submission.',
          'Putting Roman numerals (`i, ii, iii`) on Abstract/TOC pages and starting Arabic `1, 2, 3` strictly on Chapter 1 via Section Breaks.',
          'Preventing wide 10-column Census tables from squishing by placing just that page in Landscape via Section Breaks.'
        ],
        mistakes: [
          'Typing spaces or pressing Enter 15 times to push chapters onto new pages instead of `Ctrl+Enter` Page Break (breaks horribly when edited!).',
          'Highlighting heading text manually and making it "Bold + 16pt" instead of applying `Heading 1` Style.'
        ],
        practicalGoals: [
          'Format a 5-page multi-chapter sample paper using `H1/H2/H3` Styles + Auto Table of Contents + Page Breaks.',
          'Insert 1 crisp right-aligned Data Table + 1 Figure with automatic numbered Captions and Cross-References.',
          'Export a clean searchable PDF verifying clickable sidebar Bookmarks and zero orphan headings.'
        ],
        expectedOutputs: [
          'Style-Driven Auto-TOC Report Template',
          'Formatted Table & Captions Sample',
          'Accessible Bookmarked PDF Export'
        ],
        quizzes: [
          { q: 'Why apply built-in `Heading 1` / `Heading 2` Styles instead of manually bolding and enlarging chapter titles?', opts: ['Enables 1-click Auto Table of Contents, clickable PDF outlines, and instant global style updates', 'Makes files 10x heavier', 'Locks editing', 'Deletes footnotes'], ans: 'A', exp: 'Semantic heading styles drive automated TOCs, navigation panes, and PDF accessibility.', hint: 'Automated outline & TOC.', lvl: 'Beginner' },
          { q: 'Why press `Ctrl+Enter` (Page Break) instead of hitting Enter 14 times to start Chapter 2 on a fresh page?', opts: ['Hitting Enter 14 times pushes Chapter 2 weirdly down into mid-page as soon as you edit earlier text', 'Page Break adds colors', 'Enter key breaks numbers', 'Required for footnotes'], ans: 'A', exp: 'Explicit page breaks keep chapter starts pinned cleanly regardless of earlier edits.', hint: 'Prevent shifting layout.', lvl: 'Beginner' },
          { q: 'Which alignment rule makes multi-row numeric tables (e.g., Population & Budget figures) easiest for readers to compare vertically?', opts: ['Right-align numbers with consistent decimals; left-align text labels', 'Center-align every number', 'Left-align numbers randomly', 'Justify numbers'], ans: 'A', exp: 'Right alignment aligns ones, tens, and decimal places vertically.', hint: 'Align numerical place values.', lvl: 'Beginner' },
          { q: 'What problem does a Document "Section Break (Next Page)" solve?', opts: ['Lets you use Roman numerals (`i, ii`) in front matter, Arabic `1, 2` in Chapter 1, or flip 1 page Landscape for wide tables', 'Splits file into 2 separate docs', 'Deletes headers', 'Turns off spellcheck'], ans: 'A', exp: 'Section breaks isolate headers, page numbering formats, and orientation per section.', hint: 'Per-section numbering & orientation.', lvl: 'Intermediate' },
          { q: 'How do you permanently stop section titles from sitting alone at the very bottom line of a page ("Orphan Heading")?', opts: ['Enable "Keep with Next" inside the Heading Style paragraph formatting', 'Add blank spaces manually', 'Shrink font to 6pt', 'Delete headings'], ans: 'A', exp: '`Keep with Next` forces Word/Docs to move the heading with its opening paragraph automatically.', hint: 'Glue heading to body paragraph.', lvl: 'Intermediate' },
          { q: 'Why enable "Repeat Header Rows" on a 3-page appendix data table?', opts: ['Automatically prints column names at the top of pages 2 and 3 so readers never lose track of columns', 'Duplicates every row 3 times', 'Hides data', 'Locks printing'], ans: 'A', exp: 'Repeating headers preserve table legibility across page boundaries.', hint: 'Multi-page table clarity.', lvl: 'Intermediate' },
          { q: 'Why export a report via "File -> Save/Download as PDF" instead of "Print to Image PDF"?', opts: ['Preserves crisp searchable vector text, clickable TOC hyperlinks, sidebar bookmarks, and screen-reader accessibility', 'Makes PDF unsearchable', 'Adds blurry edges', 'Doubles ink'], ans: 'A', exp: 'Native digital PDF export preserves searchable text and document structure.', hint: 'Searchable structured PDF.', lvl: 'Advanced' },
          { q: 'Why use automatic "Insert Cross-Reference" (`See Table 2`) rather than typing `"See Table 2"` in plain text?', opts: ['If you later insert a new table ahead of it, cross-references auto-update from Table 2 to Table 3 cleanly', 'Makes numbers red', 'Deletes captions', 'Only works in Excel'], ans: 'A', exp: 'Dynamic cross-references prevent embarrassing broken numbering after revisions.', hint: 'Auto-updating figure/table links.', lvl: 'Advanced' },
          { q: 'Which paragraph spacing practice makes long 30-page academic reports far easier on reviewers’ eyes?', opts: ['1.15–1.5 line spacing, generous 1-inch margins, and consistent space-after paragraphs instead of double blank Enter lines', 'Zero margins & 9pt single-spaced wall of text', 'Bright yellow page background', 'Five different fonts'], ans: 'A', exp: 'Clean whitespace and consistent line rhythm improve reading stamina dramatically.', hint: 'Typography comfort & rhythm.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s2_survey_basics',
        title: 'Survey Question Design & Sampling Basics',
        category: 'Research Methods',
        description: 'Write unbiased survey questions, avoid leading wording, design Likert scales & plan clean sampling frames.',
        iconName: 'ClipboardList',
        tools: ['Google Forms / KoboToolbox Intro'],
        whereUsed: ['Field Research', 'NGO Impact Surveys', 'Market & Social Polling'],
        englishChannel: 'Grad Coach / Research Shorts',
        hindiChannel: 'Research Methodology Hindi / StudyIQ',
        searchTopic: 'Survey Questionnaire Design Leading Questions Likert Scale Sampling',
        lessonIds: ['ba_s2_sb1', 'ba_s2_sb2', 'ba_s2_sb3'],
        lessonTitles: [
          'Spotting & Fixing Leading, Double-Barreled & Ambiguous Survey Questions',
          'Designing Clean Scales (Likert, Balanced Options & Mandatory "Prefer Not/NA")',
          'Choosing Probability vs Convenience Sampling & Pilot Testing 5 People First'
        ],
        summaries: [
          'Eliminate double-barreled ("Is transport fast AND cheap?") and loaded questions before fielding forms.',
          'Build balanced 5-point scales and clean categorical buckets that leave zero overlap.',
          'Avoid biased WhatsApp friend-circle sampling mistakes and always pilot-test on 5 real people first.'
        ],
        concepts: [
          '"Do you support improving broken public buses and cutting fares?" is a classic Double-Barreled trap—what if a respondent wants better buses even at higher fares? Split into two clean questions!',
          'Overlapping age brackets (`18–25`, `25–35`) ruin data cleaning because 25-year-olds click randomly into either bucket (`18–24`, `25–34` fixes it!).',
          'Always Pilot Test your Google Form on 5 real respondents before launching to 300 people—they will spot confusing wording in 2 minutes.'
        ],
        whyImportant: 'Prepares students cleanly for Semester 3 formal Research Methodology & SPSS statistical analysis.',
        codeOrFormula: [
          'Double-Barreled Fix:\nBad: "Are classes engaging and well-scheduled?"\nGood: Q1 (Engaging) + Q2 (Schedule timing)',
          'Non-Overlapping Buckets:\n18–24 | 25–34 | 35–44 | 45+ (Mutually Exclusive + Exhaustive!)',
          'Pre-Launch Check: 5-Person Pilot -> Check Skip Logic -> Export CSV Test -> Launch'
        ],
        keyTerms: [
          ['Double-Barreled Question', 'Asking two distinct topics inside one single question with only one answer box.'],
          ['Leading Question', 'Loaded phrasing nudging respondents toward the researcher preferred answer.'],
          ['Mutually Exclusive Buckets', 'Non-overlapping numeric ranges (`18–24`, `25–34`) so every person fits exactly one bin.'],
          ['Pilot Testing', 'Small dry run with 5–10 real users catching confusing wording and form logic errors early.']
        ],
        branches: [
          ['Question Craft', ['Neutral Wording', '1 Idea Per Question', 'Clear Timeframe']],
          ['Answer Scales', ['Balanced Likert 1–5', 'Non-Overlap Bins', 'Include NA / Other']],
          ['Sampling Intro', ['Convenience Bias', 'Stratified Quotas', 'Non-Response Risk']],
          ['Digital Form QA', ['Skip Logic Test', 'Pre-Test 5 People', 'CSV Header Check']]
        ],
        realLife: [
          'Fixing a college canteen survey where `"How often do you eat out?"` had vague answers (`"Often"`, `"Sometimes"`) into crisp numeric counts (`0–1`, `2–4`, `5+ times/week`).',
          'Adding `"Not Applicable"` to a hostel survey so day-scholars do not corrupt hostel satisfaction averages!',
          'Catching that sharing a survey strictly inside an English-honors WhatsApp group misrepresents campus-wide views.'
        ],
        mistakes: [
          'Forcing mandatory answers on sensitive/inapplicable items without an `"N/A"` or `"Prefer not to say"` option (creates junk fake clicks!).',
          'Writing vague frequency labels (`"Frequently"`, `"Rarely"`) that mean completely different things to different people.'
        ],
        practicalGoals: [
          'Diagnose and rewrite 6 flawed (leading, double-barreled, overlapping) survey questions cleanly.',
          'Build a crisp 10-question Google Form with non-overlapping buckets, balanced Likert, and skip/NA logic.',
          'Pilot-test on 3 peers, inspect the exported CSV columns, and log 2 improvements.'
        ],
        expectedOutputs: [
          'Flawed-to-Clean Question Rewrite Sheet',
          '10-Question Field-Ready Google Form',
          'Pilot Feedback & CSV Schema Check'
        ],
        quizzes: [
          { q: 'Why is `"Do you find local libraries clean and well-stocked?"` a flawed Double-Barreled question?', opts: ['Mixes cleanliness and book stock together—a respondent finding it spotless yet poorly stocked cannot answer accurately', 'Too short', 'Uses adjectives', 'Libraries have no books'], ans: 'A', exp: 'Ask one clear attribute per question so answers remain interpretable.', hint: 'Two distinct ideas in one question.', lvl: 'Beginner' },
          { q: 'Which set of income/age response brackets is Mutually Exclusive (cleanly designed)?', opts: ['`18–25`, `25–30`, `30–40`', '`18–24`, `25–34`, `35–44`, `45+`', '`Under 20`, `20–30`, `25+`', '`Young`, `Old`'], ans: 'B', exp: 'Clean gaps (`24` ends before `25`) prevent boundary ambiguity.', hint: 'No shared boundary numbers.', lvl: 'Beginner' },
          { q: 'Why provide a `"Not Applicable / Prefer Not to Say"` option on optional/sensitive demographic items instead of forcing everyone into Yes/No?', opts: ['Prevents respondents from picking random junk answers just to submit the form', 'Makes CSV wider', 'Reduces sample size deliberately', 'Required by Excel'], ans: 'A', exp: 'Forced inaccurate answers silently poison dataset validity.', hint: 'Avoid forced junk data.', lvl: 'Beginner' },
          { q: 'Identify the Leading Question below:', opts: ['"How satisfied or dissatisfied are you with bus punctuality?"', '"Don’t you agree that reckless campus parking rules unfairly punish students?"', '"How many minutes was your commute today?"', '"Which ward do you live in?"'], ans: 'B', exp: 'Loaded words ("reckless", "unfairly") steer respondents emotionally toward agreement.', hint: 'Loaded emotional framing.', lvl: 'Intermediate' },
          { q: 'Why replace vague choices (`"Rarely"`, `"Often"`) with concrete anchors (`"0–1 days/week"`, `"2–4 days/week"`)?', opts: ['Different people interpret `"Often"` wildly differently; concrete counts standardize responses objectively', 'Words cost extra bytes', 'Google Forms bans adjectives', 'Shorter labels'], ans: 'A', exp: 'Behavioral frequency anchors ensure shared interpretation across respondents.', hint: 'Standardized objective anchors.', lvl: 'Intermediate' },
          { q: 'Why is exporting and inspecting the Google Sheet / CSV output *during* a 5-person Pilot Test critical BEFORE full launch?', opts: ['Catches broken skip logic, messy checkbox comma strings, and long question text headers early', 'Deletes test rows forever', 'Converts text to charts', 'Changes URL'], ans: 'A', exp: 'Dry-run CSV inspection prevents painful post-collection data cleaning nightmares.', hint: 'Test end-to-end data pipeline.', lvl: 'Intermediate' },
          { q: 'A student sends a campus-opinion survey solely to 80 friends in one hostel block and claims `"85% of the entire university believes X"`. What error is this?', opts: ['Convenience / Selection Bias generalizing non-representative friends to the whole population', 'Random sampling', 'Likert skew', 'Margin of error 0%'], ans: 'A', exp: 'Convenience samples cannot legitimately generalize to wider diverse populations.', hint: 'Non-representative sample bias.', lvl: 'Advanced' },
          { q: 'Why avoid `Checkboxes (Select All)` when a single Mutually Exclusive Radio choice works cleanly?', opts: ['Checkboxes pack multi-selected values into messy comma strings (`"Bus, Walk, Metro"`) harder to tabulate cleanly', 'Checkboxes cannot submit', 'Radio buttons allow 5 clicks', 'CSS breaks'], ans: 'A', exp: 'Use single-select radio for mutually exclusive questions and reserve multi-select strictly when truly multi-valued.', hint: 'Cleaner tabulation structure.', lvl: 'Advanced' },
          { q: 'What ethical briefing belongs right at the top intro block of any student research survey?', opts: ['Purpose of study, approximate completion time (e.g., 3 min), voluntary participation & how responses stay anonymous/confidential', 'Demanding Aadhaar & phone number', 'Hiding researcher name', 'Fake prize promises'], ans: 'A', exp: 'Informed consent & anonymity norms protect human participants ethically.', hint: 'Informed voluntary consent.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s2_editorial',
        title: 'Content Writing, Op-Eds & Editorial Structure',
        category: 'Writing & Media',
        description: 'Write engaging feature leads, inverted-pyramid articles, book/policy reviews & punchy copy that readers finish.',
        iconName: 'PenTool',
        tools: ['Google Docs', 'Hemingway / Editorial Rubric'],
        whereUsed: ['Media & Journalism', 'Digital Publishing', 'Think-Tank Blogs'],
        englishChannel: 'Poynter / Economist Writing',
        hindiChannel: 'The Lallantop / Journalism India',
        searchTopic: 'Feature Writing Inverted Pyramid Op Ed Journalism Writing Skills',
        lessonIds: ['ba_s2_ed1', 'ba_s2_ed2', 'ba_s2_ed3'],
        lessonTitles: [
          'News vs Feature Leads: Inverted Pyramid & Hooking Readers in 20 Words',
          'Writing Balanced Op-Eds: Claim, Vivid Scene, Data & Steelman Counterpoint',
          'Line-Editing Mastery: Cutting Adjectives, Concrete Nouns & Strong Verbs'
        ],
        summaries: [
          'Distinguish fast inverted-pyramid news reporting from vivid scene-setting feature storytelling.',
          'Blend human grounding scenes with verified public stats into compelling 700-word opinion columns.',
          'Tighten flabby first drafts into rhythmic, concrete prose worthy of publication.'
        ],
        concepts: [
          'In Inverted Pyramid news writing, the single most critical Who-What-Where-When-Why fact sits in Sentence 1 so hurried readers still get the story even if they stop after paragraph 2.',
          'Great Op-Eds pair ONE vivid human or concrete scene ("At 6:30 AM outside Dadar depot...") with broader structural statistics so readers both *feel* and *understand* why an issue matters.',
          'Cut weak `"very + adjective"` pairings (`"very angry"` -> `"furious"`; `"walked very slowly"` -> `"shuffled"`).'
        ],
        whyImportant: 'Prepares BA graduates directly for journalism, content strategy, publishing, PR, and editorial internships.',
        codeOrFormula: [
          'Inverted Pyramid: [Headline] -> [Lead: Core News] -> [Key Facts/Quotes] -> [Background Context]',
          'Op-Ed Arc:\n1. Concrete Hook -> 2. Clear Argument Nut-Graf -> 3. Evidence + Counterpoint -> 4. Forward Close',
          'Edit Rule: Cut 15% of Draft 1 word count without losing a single concrete fact or image!'
        ],
        keyTerms: [
          ['Inverted Pyramid', 'News structure placing essential facts first and background context descending by importance.'],
          ['Nut-Graf', 'The pivotal paragraph in a feature/op-ed explaining cleanly "Why this story matters right now".'],
          ['Show Don’t Tell', 'Anchoring abstract claims in concrete scenes, sensory details, and specific verbs.'],
          ['Steelman', 'Addressing the smartest, strongest version of the opposing viewpoint before answering it.']
        ],
        branches: [
          ['Story Leads', ['Hard News 5W1H', 'Anecdotal Hook', 'Sharp Nut-Graf']],
          ['Op-Ed Craft', ['Human + Macro Data', 'Steelman View', 'Memorable Closer']],
          ['Editorial Polish', ['Concrete Verbs', 'Vary Sentence Length', 'Trim 15% Fluff']],
          ['Publishing Hygiene', ['Fact-Check Every Proper Noun', 'Fair Headlines', 'Clear Attribution']]
        ],
        realLife: [
          'Pitching and publishing a crisp 650-word campus/city op-ed cleanly with verified local figures.',
          'Tightening a rambling 1,000-word draft down to a sharp 750-word column with strong rhythm.',
          'Replacing `"Many people suffer from traffic delays"` with `"Commuters along Ring Road lose 52 minutes daily between two signals."`'
        ],
        mistakes: [
          'Burying the actual point in Paragraph 6 after 400 words of warm-up throat-clearing.',
          'Relying on breathless adjectives (`"shocking"`, `"unbelievable"`) instead of letting verified facts earn emotion.'
        ],
        practicalGoals: [
          'Write both a 60-word Hard-News Inverted Pyramid lead AND an Anecdotal Feature Hook on the same event.',
          'Draft a complete 500–650 word Op-Ed containing hook, nut-graf, 2 cited data points, and 1 steelman paragraph.',
          'Perform a surgical 15% Line-Edit trimming weak adverbs/clichés from Draft 1.'
        ],
        expectedOutputs: [
          'Dual News vs Feature Lead Exercise',
          'Structured 600-Word Cited Op-Ed',
          'Line-Edited Final Draft Comparison'
        ],
        quizzes: [
          { q: 'Why does Hard-News writing use the "Inverted Pyramid" structure?', opts: ['Puts critical Who-What-Where-When-Why facts first so busy readers get the core story immediately', 'Saves the big twist for the last sentence', 'Requires three-corner margins', 'Hides key quotes'], ans: 'A', exp: 'Front-loading core facts respects reader attention and allows easy bottom-up print trimming.', hint: 'Essential facts upfront.', lvl: 'Beginner' },
          { q: 'What is the "Nut-Graf" inside a feature article or op-ed?', opts: ['The concise paragraph zooming out from an opening hook to state clearly why the story matters now', 'Final bibliography', 'Author photo caption', 'Headline font'], ans: 'A', exp: 'The nut-graf bridges storytelling hook to broader thesis/significance.', hint: 'Core significance paragraph.', lvl: 'Beginner' },
          { q: 'Which edit demonstrates "Show, Don’t Tell" strongest?', opts: ['"The exam hall was very tense."', '"Three students tapped pens silently while staring at the wall clock two minutes before bell."', '"Stress existed in the room."', '"People felt worried."'], ans: 'B', exp: 'Specific observable behavior conveys tension vividly without telling readers what to feel.', hint: 'Concrete observable detail.', lvl: 'Beginner' },
          { q: 'What is "Throat-Clearing" that good editors cut from Draft 1 introductions?', opts: ['Two generic warm-up paragraphs ("Throughout history humans have communicated...") written before the real point starts', 'Fact footnotes', 'Short punchy leads', 'Direct quotes'], ans: 'A', exp: 'Cutting warm-up paragraphs lets articles start immediately with momentum.', hint: 'Cut slow generic openings.', lvl: 'Intermediate' },
          { q: 'Why does varying sentence length (following two long explanatory sentences with a sharp 5-word punch) improve prose?', opts: ['Creates natural cadence and emphasizes crucial takeaways cleanly for readers', 'Confuses grammar tools', 'Violates academic rules', 'Reduces clarity'], ans: 'A', exp: 'Rhythmic variation prevents monotonous robotic reading.', hint: 'Pacing & emphasis rhythm.', lvl: 'Intermediate' },
          { q: 'How does "Steelmanning" an opposing policy view strengthen an Op-Ed?', opts: ['Engaging the strongest version of disagreement builds deep reader trust and makes your rebuttal convincing', 'Repeats weak insults', 'Proves you have no opinion', 'Deletes statistics'], ans: 'A', exp: 'Knocking down weak caricatures convinces nobody; answering strong objections persuades thoughtful readers.', hint: 'Strongest fair counterpoint.', lvl: 'Intermediate' },
          { q: 'In Digital Content Writing, why avoid deceptive "Clickbait Headlines" (`"You Won’t Believe What Happened..."`) for serious brands?', opts: ['Short-term clicks collapse long-term reader trust and search credibility when body content disappoints', 'Clickbait uses shorter words', 'Browsers ban question marks', 'SEO hates titles'], ans: 'A', exp: 'Curiosity paired with honest payoff sustains audience trust.', hint: 'Curiosity without deception.', lvl: 'Advanced' },
          { q: 'Before publishing an article quoting a local official or interviewee, what editorial verification step prevents legal/factual trouble?', opts: ['Confirm exact spelling of names, titles, dates, numbers, and keep accurate notes/recording of quoted words', 'Guess spelling close enough', 'Modify quotes to sound fancier', 'Skip attribution'], ans: 'A', exp: 'Precision on proper nouns, stats, and verbatim quotes protects journalistic credibility.', hint: 'Exact factual accuracy.', lvl: 'Advanced' },
          { q: 'When an editor tells a young writer "Murder your darlings," what does that famous advice mean?', opts: ['Cut even a clever poetic sentence you love if it slows down or distracts from the article’s main focus', 'Delete all adjectives', 'Stop writing essays', 'Change fonts daily'], ans: 'A', exp: 'Every sentence must serve the reader and central piece, not writer vanity.', hint: 'Serve story focus over ego.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s2_visual_sheets',
        title: 'Visual Data Summaries & Storyboards in Sheets',
        category: 'Data & Design',
        description: 'Build clean multi-series comparisons, conditional heat-tables, sparklines & Flourish/Sheets visual stories for humanities.',
        iconName: 'PieChart',
        tools: ['Google Sheets / Flourish Free'],
        whereUsed: ['Data Journalism', 'Think-Tank Reports', 'NGO Dashboards'],
        englishChannel: 'Datawrapper Academy / Storytelling with Data',
        hindiChannel: 'Codebasics / Learn More',
        searchTopic: 'Data Storytelling Google Sheets Flourish Charts Data Journalism',
        lessonIds: ['ba_s2_vs1', 'ba_s2_vs2', 'ba_s2_vs3'],
        lessonTitles: [
          'Conditional Formatting Heat-Tables & Mini Sparklines in Google Sheets',
          'Building Interactive Scroll/Map Visuals with Flourish or Datawrapper',
          'Annotated Visual Storytelling: Callouts, Direct Labels & Zero Chartjunk'
        ],
        summaries: [
          'Highlight high/low regional disparities visually inside tables using subtle color scales and `SPARKLINE`.',
          'Turn state/district tables into clean interactive web charts and choropleth maps without writing code.',
          'Replace cramped legends with direct line labels and explanatory callout notes.'
        ],
        concepts: [
          'In Data Journalism and NGO reports, readers hate deciphering 8 tiny colored boxes inside a bottom legend—Direct Labeling puts `"Kerala"`, `"Bihar"`, `"National Avg"` right next to the end of each line!',
          'Tools like Datawrapper and Flourish let BA students build New York Times-grade interactive charts and India state maps cleanly with zero programming.',
          'Subtle heat-map shading guides eyes instantaneously to best/worst cells inside summary tables.'
        ],
        whyImportant: 'Visual data storytelling makes BA policy, sociology, media, and economics portfolios shine immediately.',
        codeOrFormula: [
          '=SPARKLINE(B2:F2, {"charttype","line";"color","#0284c7";"linewidth",2})',
          'Direct Label Rule: Place series name directly at line end -> Delete redundant legend box!',
          'Choropleth Warning: Always map Rates/Percentages (%) — NEVER raw population counts — onto geographic maps!'
        ],
        keyTerms: [
          ['Direct Labeling', 'Placing category names straight beside bars or line ends to cut eye-jumping to legends.'],
          ['`SPARKLINE`', 'Compact inline mini-chart inside a single spreadsheet cell showing 5–10 year trend shape.'],
          ['Choropleth Map', 'Shaded geographic region map (must display normalized rates/% rather than raw headcounts!).'],
          ['Chartjunk', 'Unnecessary 3D tilt, heavy black grids, shadows, and decorative gradients cluttering comprehension.']
        ],
        branches: [
          ['Smart Tables', ['Heat Scale Fill', 'Inline SPARKLINE', 'Clean Rounding']],
          ['No-Code Viz', ['Datawrapper', 'Flourish Interactive', 'Geo Maps Rate Rule']],
          ['Direct Clarity', ['Direct End Labels', 'Event Annotations', 'Muted Gridlines']],
          ['Editorial Fit', ['Mobile Preview', 'Colorblind Safe', 'Source Caption']]
        ],
        realLife: [
          'Adding inline `=SPARKLINE()` mini trendlines next to 28 state rows in a compact 1-page NGO table.',
          'Annotating a dip directly on a 2010–2024 tourism trend chart with `"2020–21 Pandemic Shock"`.',
          'Publishing an interactive state-wise literacy Flourish chart embedded cleanly into a digital portfolio.'
        ],
        mistakes: [
          'Coloring an India state map by raw total school count (simply duplicates a population map!) instead of schools per 10,000 children.',
          'Using 3D tilted pie charts that distort front slices bigger than rear slices.'
        ],
        practicalGoals: [
          'Add 1-row `SPARKLINE` trends and subtle conditional formatting onto a 10-state indicator sheet.',
          'Publish one clean interactive Bar/Line or Map visual using Datawrapper/Flourish (or Sheets annotated chart).',
          'Add 2 contextual event callouts + direct line labels removing legend clutter.'
        ],
        expectedOutputs: [
          'Sparkline & Heat-Table Sheet',
          'Annotated Rate-Normalized Visual',
          'Clean Portfolio Visual Story Export'
        ],
        quizzes: [
          { q: 'Why MUST a geographic Choropleth (shaded state/district map) display a normalized Rate/% (e.g., doctors per 10k) rather than raw totals?', opts: ['Raw totals just reproduce a population map—huge populous states always appear darkest even when underserved per person', 'Maps forbid big numbers', 'Colors break on integers', 'Small districts vanish'], ans: 'A', exp: 'Area maps distort wildly unless values are normalized per population or area.', hint: 'Avoid accidental population maps.', lvl: 'Beginner' },
          { q: 'How does "Direct Labeling" improve multi-line trend charts?', opts: ['Places labels right next to each line end so readers never bounce eyes back and forth to a separate legend box', 'Hides units', 'Adds 3D effects', 'Shrinks text'], ans: 'A', exp: 'Direct labeling lowers cognitive load dramatically.', hint: 'Eliminate legend hunting.', lvl: 'Beginner' },
          { q: 'What does `=SPARKLINE(B2:G2)` create inside Google Sheets?', opts: ['A crisp miniature trend chart fitting right inside a single summary cell alongside numbers', 'Flashing neon border', 'Password lock', 'Audio chime'], ans: 'A', exp: 'Sparklines pair compact trend shape directly beside detailed tabular figures.', hint: 'Cell-sized mini chart.', lvl: 'Beginner' },
          { q: 'What is "Chartjunk" according to information design pioneer Edward Tufte?', opts: ['3D extrusions, heavy dark gridlines, clip-art backgrounds, and useless decoration that obscure real data', 'Source footnotes', 'Axis units', 'Clear titles'], ans: 'A', exp: 'Removing non-data ink lets the actual pattern stand out effortlessly.', hint: 'Maximize data-ink clarity.', lvl: 'Intermediate' },
          { q: 'Why annotate historical shock points (`"2020 Lockdown"`, `"2016 Policy Shift"`) directly onto a multi-year trend line?', opts: ['Explains sharp spikes or dips right where the viewer wonders "Why did it drop there?"', 'Replaces axis numbers', 'Makes PNG heavier', 'Distracts readers'], ans: 'A', exp: 'Contextual annotations turn raw geometry into genuine historical/policy storytelling.', hint: 'Explain spikes in-place.', lvl: 'Intermediate' },
          { q: 'When using Conditional Formatting color scales on a table, why choose a soft sequential palette (light to medium blue) over jarring traffic-light neon red/green across every row?', opts: ['Dark neon fills kill text contrast and overwhelm eyes visually', 'Blue prints without ink', 'Red crashes Excel', 'Green hides zeros'], ans: 'A', exp: 'Soft readable fills preserve crisp text legibility across dense tables.', hint: 'Legible contrast over loud neon.', lvl: 'Intermediate' },
          { q: 'If 8 categories have nearly identical values around 24%–26%, why prefer a clean Dot Plot or Sorted Horizontal Bar over a Pie Chart?', opts: ['Pie slices look virtually indistinguishable around 25%; aligned bars/dots show small real gaps clearly', 'Pie charts hold max 3 slices', 'Dots have no numbers', 'Bars sort automatically'], ans: 'A', exp: 'Common baseline positions make tiny comparative differences readable.', hint: 'Angle judgment vs position judgment.', lvl: 'Advanced' },
          { q: 'Before publishing an interactive Flourish/Datawrapper chart for a digital news article, why inspect it on a 375px phone screen?', opts: ['Mobile readers make up >70% of web traffic; overlapping labels or cramped 6-column charts break on phones', 'Desktops never show SVGs', 'Phones invert colors', 'Links break on laptops'], ans: 'A', exp: 'Mobile responsiveness ensures broad real-world readability.', hint: 'Mobile-first reader reality.', lvl: 'Advanced' },
          { q: 'Why keep numeric precision cleanly rounded (`42.3%` or `₹14.2 Cr`) on executive visuals rather than `42.31894%`?', opts: ['Readers absorb 1-decimal numbers rapidly while keeping exact raw precision safely in appendix/CSV', 'Rounding hides big errors', 'Long decimals crash browsers', 'Saves 1 KB'], ans: 'A', exp: 'Sensible rounding keeps visual scan effortless while appendix tables retain raw auditability.', hint: 'Readable precision on display.', lvl: 'Advanced' }
        ]
      })
    ]
  },
  {
    semesterNumber: 3,
    semesterLabel: 'Semester 3',
    subtitle: 'Empirical Social Research: Statistics Fundamentals, Survey Methodology, SPSS Software, Public Speaking, Media Ethics & Civic Storytelling',
    modules: [
      buildCompactCourse({
        id: 'deg_ba_y2_stats',
        title: 'Statistics Fundamentals & Data Interpretation',
        category: 'Research Methods',
        description: 'Master descriptive statistics, standard deviation, normal distribution, correlation vs causation & p-values clearly.',
        iconName: 'BarChart3',
        tools: ['Excel / JASP / Jamovi', 'Calculator'],
        whereUsed: ['Sociology & Economics', 'Survey Polling', 'Policy Evaluation'],
        englishChannel: 'StatQuest / CrashCourse Statistics',
        hindiChannel: 'StudyIQ / Khan Academy Hindi',
        searchTopic: 'Statistics Fundamentals Mean SD Correlation P Value Social Science',
        lessonIds: ['deg_ba_y2_st1', 'deg_ba_y2_st2', 'deg_ba_y2_st3'],
        lessonTitles: [
          'Central Tendency, Dispersion (IQR & Standard Deviation) & Distribution Shapes',
          'Confidence Intervals, Margin of Error & Hypothesis Testing Logic (p-Value)',
          'Correlation (`r`) vs Causation & Spotting Confounding Variables'
        ],
        summaries: [
          'Pair averages with Spread (SD / IQR) so two wildly unequal classrooms do not look identical.',
          'Understand what "95% Confidence, ±3% Margin of Error" genuinely means in public election/social polls.',
          'Stop jumping from `"X correlates with Y"` straight to `"X causes Y"` without checking hidden confounders!'
        ],
        concepts: [
          'Saying `"Average score is 60"` hides everything if Class A scored `[58, 60, 62]` (tiny SD!) while Class B scored `[10, 60, 100]` (massive SD!). Always report Spread alongside Center.',
          'Ice cream sales and drowning rates correlate strongly every summer—not because ice cream causes drowning, but because hot summer weather is a Confounding Variable driving both!',
          'Statistical significance (`p < 0.05`) is NOT automatic Practical Significance—with 100,000 rows, a tiny useless 0.1% shift can look `"p < 0.001"`!'
        ],
        whyImportant: 'Gives BA scholars empirical armor for reading, criticizing, and authoring quantitative social research.',
        codeOrFormula: [
          'Spread Pairings:\nSymmetric Data -> Mean + Standard Deviation (`AVERAGE`, `STDEV.S`)\nSkewed Data -> Median + Interquartile Range (IQR = Q3 - Q1)',
          '95% CI ≈ Sample_Prop ± 1.96 * sqrt(p*(1-p)/n)\n(Poll n ≈ 1,000 -> Margin of Error ≈ ±3.1%)',
          'Spurious Trap: Corr(X, Y) != X -> Y (Always check Confounder Z & Reverse Causality!)'
        ],
        keyTerms: [
          ['Standard Deviation', 'Typical spread distance of values around the sample Mean.'],
          ['Margin of Error (±)', 'Expected sampling uncertainty range around a survey estimate (shrinks as `sqrt(n)` grows).'],
          ['p-Value', 'Probability of seeing data at least this extreme *if* the Null Hypothesis (zero real effect) were true.'],
          ['Confounding Variable', 'Hidden third factor influencing both X and Y, creating a fake causal illusion.']
        ],
        branches: [
          ['Describe Data', ['Mean/SD vs Med/IQR', 'Normal Curve', 'Z-Score Outliers']],
          ['Sampling Error', ['Margin of Error', '95% Confidence Int.', 'Sample Size n']],
          ['Inference Core', ['Null Hypothesis H0', 'p-Value Plain Truth', 'Stat vs Practical Sig']],
          ['Causal Skepticism', ['Correlation != Cause', 'Confounders Z', 'Reverse Causality']]
        ],
        realLife: [
          'Reading a pre-election survey properly (`44% vs 42%, ±3% MoE` = Statistical Tie, not a clear lead!).',
          'Catching reverse causality: `"Cities with more police have higher crime"`—crime levels prompt hiring police, not the reverse!',
          'Using Median + IQR cleanly when summarizing skewed district household wealth.'
        ],
        mistakes: [
          'Saying `"p = 0.03 means 97% chance my theory is 100% true"` (false interpretation of conditional p-values!).',
          'Reporting `"45% vs 43%"` as a decisive victory when Margin of Error is `±3.5%`!'
        ],
        practicalGoals: [
          'Compute Mean, Median, SD, and IQR on a skewed 30-district dataset in Excel/Sheets.',
          'Evaluate 3 real poll headlines for sample size, statistical ties within Margin of Error, and practical vs statistical significance.',
          'Diagram 3 Confounder & Reverse-Causality traps from everyday social headlines.'
        ],
        expectedOutputs: [
          'Spread & Skew Summary Sheet',
          'Polling Margin-of-Error Audit',
          'Causal Fallacy & Confounder Map'
        ],
        quizzes: [
          { q: 'A pre-poll of 1,000 voters shows Candidate A at 46% and Candidate B at 44%, with a ±3% Margin of Error. Correct interpretation?', opts: ['Candidate A guaranteed to win', 'Statistical tie within the ±3% sampling margin of error', 'Candidate B won', 'Poll failed math'], ans: 'B', exp: 'True support bands overlap comfortably (`43%–49%` vs `41%–47%`).', hint: 'Overlapping uncertainty intervals.', lvl: 'Beginner' },
          { q: 'Why report Spread (Standard Deviation or IQR) alongside every Average?', opts: ['Two groups with identical Means (e.g., 50) can have vastly different inequality/spread around that center', 'Means are illegal alone', 'SD increases average', 'Removes outliers'], ans: 'A', exp: 'Dispersion reveals consistency vs wide polarization hidden by a single average.', hint: 'Consistency vs wide spread.', lvl: 'Beginner' },
          { q: 'Why do ice cream sales and sunburn hospitalizations rise sharply together every May?', opts: ['Hot summer weather acts as a Confounding Variable driving both simultaneously (Correlation ≠ Causation)', 'Ice cream causes sunburns', 'Hospitals sell ice cream', 'Excel sorting bug'], ans: 'A', exp: 'Confounding third factors frequently link unrelated trends.', hint: 'Third hidden variable.', lvl: 'Beginner' },
          { q: 'Why does quadrupling a survey sample size from `n = 400` to `n = 1,600` only cut Margin of Error in HALF (not to one-fourth)?', opts: ['Sampling error scales inversely with the *square root* of sample size (`1 / sqrt(n)`)', 'People lie more in big surveys', 'Survey software slows down', 'Excel rounds down'], ans: 'A', exp: 'Diminishing returns follow `sqrt(n)` scaling in standard random sampling.', hint: 'Square-root sample scaling.', lvl: 'Intermediate' },
          { q: 'With 2,00,000 rows, a tiny 0.08-point difference scores `p = 0.001`. Should a policymaker spend ₹50 Cr on it automatically?', opts: ['No—huge samples make trivial meaningless differences "statistically significant"; always check Practical Effect Size!', 'Yes, p < 0.05 proves huge real benefit', 'Delete half the rows', 'Run pie chart'], ans: 'A', exp: 'Distinguish `p-value` (detectability) from Effect Size (real-world importance).', hint: 'Statistical vs practical magnitude.', lvl: 'Intermediate' },
          { q: 'A study finds towns with more fire engines suffer far higher fire damage. What explains this cleanly?', opts: ['Confounding severity / Reverse Causality: bigger dangerous fires summon more fire engines!', 'Fire engines start fires', 'Statistics is broken', 'Data deleted'], ans: 'A', exp: 'Underlying fire scale drives both variables.', hint: 'Severity drives both.', lvl: 'Intermediate' },
          { q: 'What is the TRUE definition of `p = 0.04` in a hypothesis test?', opts: ['Assuming the Null Hypothesis (zero real effect) is true, there is a 4% chance random sampling alone yields data this extreme or more', '96% probability the alternative hypothesis is definitely proven forever', '4% of participants lied', 'Test error = 4%'], ans: 'A', exp: 'p-values measure data compatibility under the Null model, not direct hypothesis truth probability.', hint: 'Conditional on Null being true.', lvl: 'Advanced' },
          { q: 'If you run 20 separate statistical tests at `alpha = 0.05` across random noise until 1 flashes `"p < 0.05"` and publish only that 1, what error occurred?', opts: ['p-Hacking / Multiple Comparisons false positive (expect ~1 fluke in 20 by pure chance!)', 'Perfect discovery', 'Type II Miss', 'Clean Bonferroni'], ans: 'A', exp: 'Testing many hypotheses without multiple-comparison correction inflates false positives sharply.', hint: 'Multiple-testing fluke.', lvl: 'Advanced' },
          { q: 'Why use Median + IQR instead of Mean + SD when comparing skewed district incomes?', opts: ['Both Median and IQR resist extreme upper-tail billionaire distortion cleanly', 'IQR deletes negative numbers', 'SD cannot work in Excel', 'Means require computers'], ans: 'A', exp: 'Order-based quartiles keep both center and spread robust against outliers.', hint: 'Robust center + robust spread.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'deg_ba_y2_survey',
        title: 'Survey Design & Research Methodology',
        category: 'Research Methods',
        description: 'Design end-to-end social studies: research questions, probability vs non-probability sampling, interviews & research ethics.',
        iconName: 'BookOpen',
        tools: ['Research Protocol Template', 'KoboToolbox / Forms'],
        whereUsed: ['Sociology & Policy Fieldwork', 'NGO Evaluations', 'BA Thesis'],
        englishChannel: 'Grad Coach / Research Methodology',
        hindiChannel: 'Research Methodology Hindi / StudyIQ',
        searchTopic: 'Research Methodology Sampling Stratified Snowball Qualitative Interviews',
        lessonIds: ['deg_ba_y2_sur1', 'deg_ba_y2_sur2', 'deg_ba_y2_sur3'],
        lessonTitles: [
          'Framing Researchable Questions & Operationalizing Abstract Concepts',
          'Probability Sampling (Simple, Stratified, Cluster) vs Purposive/Snowball',
          'Semi-Structured Interview Guides, Informed Consent & Ethical Fieldwork'
        ],
        summaries: [
          'Narrow sweeping topics ("Poverty in India") into sharp, measurable, ethical research questions.',
          'Match sampling technique honestly to study goals—Random/Stratified for generalization vs Purposive/Snowball for hard-to-reach groups.',
          'Conduct respectful semi-structured interviews with open-ended probes and strict respondent privacy.'
        ],
        concepts: [
          '"Is digital education good?" is unresearchable; operationalizing it into measurable dimensions (completion rates, rural broadband access, test score change among 1st-year BA students) creates a real study!',
          'Stratified Random Sampling divides population into key strata (Urban/Rural, Ward) first so small minorities aren’t accidentally skipped by pure random luck.',
          'In qualitative interviews, open questions ("Walk me through how you prepared for...") yield rich stories, whereas closed Yes/No questions kill conversation.'
        ],
        whyImportant: 'Provides the backbone methodological rigor expected across all Year 2/3 social science research.',
        codeOrFormula: [
          'Operationalization Chain:\nAbstract Concept ("Civic Engagement") -> Observable Indicators (Ward meeting attendance, Local ballot voting, RTI filings)',
          'Sampling Fit:\nGeneralize % to District -> Stratified/Cluster Random | Deep Lived Experience -> Purposive / Snowball',
          'Ethics Pillars: Informed Consent + Voluntary Opt-Out + Anonymized Pseudonyms + Secure Storage'
        ],
        keyTerms: [
          ['Operationalization', 'Turning abstract concepts ("empowerment", "access") into concrete observable survey indicators.'],
          ['Stratified Sampling', 'Dividing population into homogenous strata first, then sampling randomly within each stratum.'],
          ['Snowball Sampling', 'Purposive chain-referral sampling ideal for hidden/specialized populations where no master list exists.'],
          ['Social Desirability Bias', 'Respondents giving socially respectable answers rather than embarrassing truths unless privacy is assured.']
        ],
        branches: [
          ['Design Scope', ['Narrow Research Q', 'Operationalize Terms', 'Quant vs Qual Fit']],
          ['Sampling Plan', ['Simple & Stratified', 'Multi-Stage Cluster', 'Purposive & Snowball']],
          ['Field Instruments', ['Semi-Structured Guide', 'Probing Open Qs', 'Field Notes']],
          ['Research Ethics', ['Informed Consent', 'Pseudonym Privacy', 'Harm Minimization']]
        ],
        realLife: [
          'Using Stratified Sampling across 4 income wards so wealthy central residents don’t dominate a municipal water survey.',
          'Using Snowball Sampling ethically to interview gig-economy delivery riders when no central public directory exists.',
          'Fixing `"Why didn’t you vote?"` (accusatory!) into `"What factors affected your ability to cast a vote this cycle?"`.'
        ],
        mistakes: [
          'Asking judgmental `"Why didn’t you..."` interview questions that trigger defensive shutdowns.',
          'Storing audio recordings and participant full names unencrypted in public shared folders.'
        ],
        practicalGoals: [
          'Operationalize 2 abstract social concepts into 4 concrete measurable survey/observation indicators.',
          'Select and justify the right Sampling Strategy for 3 distinct field scenarios.',
          'Write a 6-question Semi-Structured Interview Guide + Informed Consent script.'
        ],
        expectedOutputs: [
          'Operationalization & Indicator Map',
          'Sampling Strategy Matrix',
          'Consent + Interview Protocol'
        ],
        quizzes: [
          { q: 'What does "Operationalizing" an abstract concept like "Economic Resilience" mean in research design?', opts: ['Defining concrete measurable indicators (e.g., emergency savings months, income diversification) to observe it reliably', 'Writing a poetic essay', 'Choosing a bigger font', 'Running SPSS without data'], ans: 'A', exp: 'Operationalization bridges abstract theory to measurable observation.', hint: 'Abstract -> measurable indicators.', lvl: 'Beginner' },
          { q: 'Why use Stratified Random Sampling when surveying a college where 15% are Science and 85% are Arts?', opts: ['Guarantees the 15% Science group is proportionally represented rather than skipped by small-sample random luck', 'Eliminates all error', 'Costs zero time', 'Replaces surveys'], ans: 'A', exp: 'Stratifying ensures subgroup representation precision.', hint: 'Guarantee subgroup representation.', lvl: 'Beginner' },
          { q: 'When is Non-Probability "Snowball Sampling" legitimately useful in social research?', opts: ['Reaching specialized or hard-to-locate populations (e.g., migrant street vendors) lacking any central phone directory', 'Predicting national election vote share %', 'Calculating national GDP', 'Replacing census'], ans: 'A', exp: 'Referral chains access hidden networks where sampling frames don’t exist, though results shouldn’t be falsely generalized.', hint: 'Hard-to-reach populations.', lvl: 'Beginner' },
          { q: 'What is "Social Desirability Bias" in face-to-face surveys on hygiene, voting, or reading habits?', opts: ['Respondents over-report admired behaviors or hide embarrassing habits to look good to the interviewer', 'Survey link expires', 'SPSS crashes', 'Print fades'], ans: 'A', exp: 'Self-administered anonymous forms or neutral non-judgmental phrasing reduce desirability distortion.', hint: 'Looking good to interviewer.', lvl: 'Intermediate' },
          { q: 'In a Semi-Structured Interview Guide, which opener yields richer qualitative detail?', opts: ['"Did you like the training? Yes/No"', '"Walk me through a typical workday after completing the training—what changed first?"', '"Wasn’t the trainer great?"', '"Rate 1 to 5"'], ans: 'B', exp: 'Narrative `"Walk me through..."` questions elicit detailed lived experiences.', hint: 'Open narrative prompt.', lvl: 'Intermediate' },
          { q: 'Why separate Cluster Sampling from Stratified Sampling conceptually?', opts: ['Stratified samples *every* subgroup; Cluster Sampling randomly picks *whole clusters* (e.g., 10 villages out of 200) to keep field travel affordable', 'Both are identical', 'Cluster ignores geography', 'Stratified picks 1 village'], ans: 'A', exp: 'Cluster sampling cuts physical fieldwork travel across vast areas while adjusting standard errors.', hint: 'Travel-efficient whole-group clusters.', lvl: 'Intermediate' },
          { q: 'When interviewing vulnerable communities, why NEVER promise "I will get the government to fix your pension" just to gain consent?', opts: ['Creates unethical false expectations and coercive inducement; be transparent that research aims to document & inform policy without false personal guarantees', 'Speeds up audio recording', 'Required by APA', 'Saves paper'], ans: 'A', exp: 'Honest expectation-setting prevents harm and respects participant autonomy.', hint: 'Avoid coercive false promises.', lvl: 'Advanced' },
          { q: 'What is "Theoretical Saturation" when deciding when to stop conducting qualitative interviews?', opts: ['Point where consecutive new interviews repeat existing themes cleanly with zero significant new insights emerging', 'Exactly 10 people always', 'Running out of battery', '500 interviews minimum'], ans: 'A', exp: 'Qualitative sample size ends at informational saturation rather than fixed statistical quotas.', hint: 'Diminishing new thematic insight.', lvl: 'Advanced' },
          { q: 'Why protect qualitative interview transcripts by replacing names with `Participant_04` AND storing the master ID key offline separately?', opts: ['Even if a laptop or folder leaks, sensitive personal stories stay unlinked from real identities', 'SPSS forbids names', 'Faster typing', 'Saves 2 KB'], ans: 'A', exp: 'Pseudonymizing + separating linking keys safeguards participant confidentiality.', hint: 'Decouple identity keys.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'deg_ba_y2_spss',
        title: 'SPSS / Jamovi Quantitative Analysis',
        category: 'Research Software',
        description: 'Run empirical social-science tests cleanly: variable coding, missing values, Crosstabs Chi-Square, t-tests & ANOVA.',
        iconName: 'Layers',
        tools: ['SPSS / Jamovi (Free Open Alternative)'],
        whereUsed: ['Social Science Labs', 'BA/MA Research Dissertations', 'Market & Policy Research'],
        englishChannel: 'Andy Field / QuantPsych',
        hindiChannel: 'SPSS Hindi Tutorials / Research Adda',
        searchTopic: 'SPSS Chi Square T Test ANOVA Variable View Output Interpretation',
        lessonIds: ['deg_ba_y2_spss1', 'deg_ba_y2_spss2', 'deg_ba_y2_spss3'],
        lessonTitles: [
          'Variable View Setup: Nominal/Ordinal/Scale Coding & Reverse-Scoring Items',
          'Categorical Associations: Crosstabs, Row/Col % & Chi-Square Test',
          'Comparing Group Means: Independent t-Test, One-Way ANOVA & Reporting Tables'
        ],
        summaries: [
          'Set Measurement Levels (Nominal, Ordinal, Scale), explicit Missing codes (`-99`), and clean value labels first.',
          'Test associations between two categorical survey columns (`District × Scheme Awareness`) using Chi-Square.',
          'Compare numeric outcomes across 2 groups (t-Test) or 3+ groups (One-Way ANOVA) with clean APA reporting.'
        ],
        concepts: [
          'Coding `"Male=1, Female=2"` does NOT make Gender a numeric Scale you can average (`Mean Gender = 1.48` makes zero sense!)—always tag it `Nominal` in Variable View!',
          'Code explicit missing values (`99` or `-99` for `"Prefer Not to Say"`) in SPSS/Jamovi so software never accidentally averages `99` into respondents’ actual monthly hours!',
          'Match the test to variable types: Category × Category -> Chi-Square; Binary Group × Scale Score -> Independent t-Test; 3+ Groups × Scale Score -> ANOVA.'
        ],
        whyImportant: 'Moves BA researchers smoothly from raw survey spreadsheets into publishable statistical test tables.',
        codeOrFormula: [
          'Test Selector Map:\nCat vs Cat -> Chi-Square (X^2)\n2 Groups vs Numeric -> Independent t-Test\n3+ Groups vs Numeric -> One-Way ANOVA',
          'Reverse Score 5-Pt Scale:\nCOMPUTE item_rev = 6 - item_raw.',
          'APA Reporting Format:\nt(98) = 2.45, p = .016 | Chi-Square: X^2(2, N=120) = 8.42, p = .015'
        ],
        keyTerms: [
          ['Measurement Level', 'Nominal (categories), Ordinal (ordered ranks), or Scale (true numeric quantities).'],
          ['Crosstabs + Chi-Square', 'Tests whether two categorical variables have a statistically significant association.'],
          ['Independent t-Test / ANOVA', 'Compares mean numeric scores across 2 independent groups (`t`) or 3+ groups (`F` ANOVA).'],
          ['Reverse Coding', 'Flipping negatively worded Likert items (`6 - score`) before summing a composite index.']
        ],
        branches: [
          ['Data Setup', ['Nominal/Ordinal/Scale', 'Value Labels', 'Explicit -99 Missing']],
          ['Data Hygiene', ['Reverse-Score Items', 'Composite Reliability', 'Outlier Check']],
          ['Core Tests', ['Crosstabs Chi-Square', 'Independent t-Test', 'One-Way ANOVA']],
          ['Reporting', ['APA Table Format', 'Effect Size (Cramer/d)', 'Plain Language Takeaway']]
        ],
        realLife: [
          'Checking whether Urban vs Rural respondents differ significantly in Digital Banking adoption using Crosstabs + Chi-Square.',
          'Comparing mean test score improvements across 3 teaching methods (`Traditional`, `Hybrid`, `Lab-First`) with One-Way ANOVA.',
          'Catching a `-99` missing code left unflagged that spiked average family size to `24.6`!'
        ],
        mistakes: [
          'Running a `t-Test` or `Mean` on Nominal category codes (`1=North, 2=South, 3=East`).',
          'Forgetting to reverse-score negatively phrased Likert questions (`"This portal is confusing"`) before summing satisfaction scores!'
        ],
        practicalGoals: [
          'Configure a clean Variable View schema (Nominal, Ordinal, Scale + Value Labels + Missing `-99`).',
          'Run a Crosstabs Chi-Square test comparing two demographic/policy categories cleanly.',
          'Execute an Independent t-Test or 3-Group ANOVA in Jamovi/SPSS/Excel and write a 3-line APA summary.'
        ],
        expectedOutputs: [
          'Cleanly Coded Variable Schema',
          'Crosstabs & Chi-Square Output Interpretation',
          'Group Mean Test & APA Result Note'
        ],
        quizzes: [
          { q: 'You coded City as `1 = Delhi, 2 = Pune, 3 = Jaipur`. What Measurement Level MUST you assign in SPSS/Jamovi Variable View?', opts: ['Scale (Numeric)', 'Nominal (Unordered Categories)', 'Ordinal', 'Currency'], ans: 'B', exp: 'Arbitrary numeric codes for city labels hold no numerical rank or quantity.', hint: 'Category label code.', lvl: 'Beginner' },
          { q: 'If someone skips Income and you enter `-99` WITHOUT defining `-99` under Missing Values in SPSS, what happens?', opts: ['SPSS computes Mean Income including `-99` as real money, ruining averages!', 'SPSS deletes the row automatically', 'Prints red alert', 'Nothing happens'], ans: 'A', exp: 'Sentinel missing codes must be declared so software excludes them cleanly from stats.', hint: 'Undeclared sentinel corruption.', lvl: 'Beginner' },
          { q: 'Which test compares whether Gender (`Male`/`Female`) is associated with Voting Preference (`Yes`/`No`)?', opts: ['Crosstabs with Chi-Square (`X^2`)', 'One-Way ANOVA', 'Linear Regression', 'Paired t-Test'], ans: 'A', exp: 'Chi-Square evaluates independence between two categorical variables.', hint: 'Category × Category test.', lvl: 'Beginner' },
          { q: 'Why run a One-Way ANOVA (`F`) instead of 6 separate t-Tests when comparing mean scores across 4 Income Brackets?', opts: ['Running multiple pairwise t-Tests inflates Familywise False-Positive Error (`alpha`); ANOVA tests all groups in one controlled omnibus test', 't-Tests only work on dates', 'ANOVA ignores sample size', 'Excel forbids 4 groups'], ans: 'A', exp: 'Multiple unadjusted comparisons compound Type I false positives; use ANOVA + post-hoc (`Tukey`).', hint: 'Control Type I error inflation.', lvl: 'Intermediate' },
          { q: 'A 5-point satisfaction survey includes 4 positive items (`5=Great`) and 1 negative item (`"Wait times were terrible"`, `5=Strongly Agree`). Before summing total score, what MUST you do?', opts: ['Reverse-score the negative item (`6 - raw_score`) so higher numbers consistently mean higher satisfaction', 'Multiply by 10', 'Leave as-is', 'Delete item #1'], ans: 'A', exp: 'Consistent polarity is mandatory before summing multi-item composites.', hint: 'Align item direction (`6 - x`).', lvl: 'Intermediate' },
          { q: 'In Crosstabs comparing Unequal Groups (200 Urban vs 50 Rural), should you inspect Row/Column Percentages or only Raw Counts?', opts: ['Inspect Percentages along the explanatory group dimension so unequal totals don’t fool your eye', 'Only raw counts', 'Only fonts', 'Ignore totals'], ans: 'A', exp: 'Percentages normalize uneven base counts fairly.', hint: 'Compare normalized %.', lvl: 'Intermediate' },
          { q: 'In an Independent t-Test table, Levene’s Test for Equality of Variances shows `p = 0.008 (< 0.05)`. Which row of SPSS output do you read?', opts: ['"Equal variances NOT assumed" (Welch adjusted t-test row)', '"Equal variances assumed"', 'Delete variable', 'Switch to Chi-Square'], ans: 'A', exp: 'Significant Levene p < 0.05 signals unequal spreads -> read Welch row (`Equal variances not assumed`).', hint: 'Welch unequal-variance row.', lvl: 'Advanced' },
          { q: 'Why report Effect Size (Cohen `d` or Cramer `V`) alongside `p < 0.05` in modern APA social research?', opts: ['`p` shows statistical detectability (strongly tied to sample `n`); Effect Size shows how practically large the real group difference is', 'Doubles word count', 'Replaces charts', 'Hides sample size'], ans: 'A', exp: 'APA 7th strongly emphasizes reporting effect sizes + confidence intervals alongside p-values.', hint: 'Magnitude of real effect.', lvl: 'Advanced' },
          { q: 'Why save an SPSS `.sps` Syntax script or Jamovi/R code log rather than clicking menu buttons blindly?', opts: ['Creates an exact, reproducible audit trail so you can re-run cleaning & tests cleanly if 5 new surveys arrive', 'Hides p-values', 'Runs slower', 'Deletes charts'], ans: 'A', exp: 'Scripted syntax guarantees reproducibility and instant re-execution.', hint: 'Reproducible analysis trail.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s3_public_speaking',
        title: 'Debate, Rhetoric & Public Speaking',
        category: 'Communication',
        description: 'Build persuasive speech structure (Ethos, Pathos, Logos), handle hostile Q&A calmly & debate respectfully.',
        iconName: 'Mic',
        tools: ['Speech Cue Cards', 'Timer Recording'],
        whereUsed: ['MUN / Debate Societies', 'Teaching & Advocacy', 'Leadership Panels'],
        englishChannel: 'TED-Ed Rhetoric / Vinh Giang',
        hindiChannel: 'Drishti IAS Mock Interview / StudyIQ',
        searchTopic: 'Public Speaking Rhetoric Ethos Pathos Logos Debate Skills',
        lessonIds: ['ba_s3_ps1', 'ba_s3_ps2', 'ba_s3_ps3'],
        lessonTitles: [
          'Classical Rhetoric in Modern Practice: Ethos, Pathos & Logos',
          'Voice Control, Intentional Pauses, Signposting & Stage Presence',
          'Rebuttal Discipline & Handling Tough Panel / Audience Cross-Questioning'
        ],
        summaries: [
          'Balance credibility (Ethos), human empathy (Pathos), and hard evidence (Logos) in persuasive talks.',
          'Eliminate rapid `"um/like"` filler habits using confident 1.5-second pauses and vocal variety.',
          'Refute opponents’ best argument respectfully on substance ("Two points fail here...") rather than personal attacks.'
        ],
        concepts: [
          'Speakers rush and say `"uhhh"` because silence feels scary in their own head—to listeners, a clean 1.5-second Pause sounds poised, thoughtful, and authoritative!',
          'Logos (data) proves your point; Pathos (human story) makes audiences care; Ethos (fairness & preparation) makes them trust you.',
          'In Panel/Debate Q&A, never dodge tough questions—acknowledge valid concern first ("That cost worry is fair—here is why..."), then answer sharply in 30 seconds.'
        ],
        whyImportant: 'Transforms shy written competence into magnetic courtroom, boardroom, civil-service, and seminar confidence.',
        codeOrFormula: [
          'Rhetoric Triad:\nEthos (Credibility & Fairness) + Logos (Verified Evidence) + Pathos (Human Stakes)',
          'Speech Arc: Concrete Hook (20s) -> Clear 3-Point Roadmap -> Evidence + Story -> Strong Echo Close',
          'Tough Q&A Formula: Acknowledge -> Bridge -> Core Answer (30s) -> Stop Cleanly!'
        ],
        keyTerms: [
          ['Ethos / Pathos / Logos', 'Persuasive balance of speaker credibility, emotional resonance, and logical evidence.'],
          ['Power Pause', 'Intentional 1–2 second silence replacing `"um/uh"` fillers and letting key numbers land.'],
          ['Pivot / Bridge', 'Respectful transition acknowledging a question concern before delivering your key factual point.'],
          ['Ad Hominem Fallacy', 'Attacking the speaker’s personality or motives instead of addressing their actual argument.']
        ],
        branches: [
          ['Persuasion', ['Ethos Trust', 'Human Pathos', 'Evidence Logos']],
          ['Vocal Craft', ['Replace Uh with Pause', 'Pitch & Pace Shift', 'Eye Contact Zones']],
          ['Debate Logic', ['Spot Fallacies', 'Rebut Strongest Pt', 'Zero Personal Attack']],
          ['Panel Q&A', ['Listen Fully First', 'Bridge Calmly', 'Concise 30s Close']]
        ],
        realLife: [
          'Delivering a poised 4-minute MUN/policy committee speech without staring down at memorized paper.',
          'Refuting an opponent point smoothly during a college debate using verified fiscal data rather than raised voice.',
          'Handling a tricky UPSC/internship panel question smoothly with structured "Two reasons..." framing.'
        ],
        mistakes: [
          'Writing a word-for-word essay script and reciting it robotically like reading a phonebook.',
          'Rambling on for 2 minutes in Q&A after already answering the question (stop cleanly!).'
        ],
        practicalGoals: [
          'Outline a 3-minute persuasive speech on 3 bulleted cue cards (never full-sentence script!).',
          'Record a 90-second smartphone practice clip eliminating filler words via intentional pauses.',
          'Draft 3 respectful evidence-backed rebuttals to tough objections on your chosen policy topic.'
        ],
        expectedOutputs: [
          '3-Card Cue Outline (Ethos/Pathos/Logos)',
          'Self-Reviewed 90-Sec Recording Audit',
          '3-Point Structured Q&A Rebuttal Sheet'
        ],
        quizzes: [
          { q: 'Why do experienced speakers pause deliberately for 1.5 seconds after delivering a critical statistic?', opts: ['Gives listeners brain time to absorb the weight of the number and avoids `"um/uh"` filler habits', 'Shows you forgot next words', 'Saves microphone battery', 'Shortens speech'], ans: 'A', exp: 'Intentional silence signals confidence and amplifies key points.', hint: 'Let key insights land.', lvl: 'Beginner' },
          { q: 'What is the "Ad Hominem" fallacy to avoid completely in serious debates?', opts: ['Attacking an opponent’s character/background instead of refuting their evidence or logic', 'Using Latin terms', 'Asking for statistics', 'Summarizing points'], ans: 'A', exp: 'Credible persuasion dismantles arguments, never people.', hint: 'Attack argument, not person.', lvl: 'Beginner' },
          { q: 'Why use brief bulleted Cue Cards instead of memorizing a 600-word verbatim essay script?', opts: ['Natural conversational delivery recovers easily if interrupted without freezing mid-sentence', 'Cue cards look colorful', 'Essays cannot be spoken', 'Microphones require cards'], ans: 'A', exp: 'Internalizing structure + bulleted anchors creates adaptable poised delivery.', hint: 'Adaptable conversational flow.', lvl: 'Beginner' },
          { q: 'In Aristotle’s Rhetoric Triad, combining human stakes ("Pathos") with hard evidence ("Logos") and fair tone ("Ethos") achieves what?', opts: ['Audiences trust you, understand the proof logically, and genuinely care enough to act', 'Proves stats unnecessary', 'Turns speeches into poetry', 'Eliminates Q&A'], ans: 'A', exp: 'All three pillars reinforce durable persuasion.', hint: 'Trust + logic + care.', lvl: 'Intermediate' },
          { q: 'If an audience member asks an aggressive biased question, what is the strongest composed response?', opts: ['Stay calm, briefly separate the underlying valid concern, and answer directly with calm facts', 'Yell louder to assert dominance', 'Walk off stage', 'Mock questioner'], ans: 'A', exp: 'Composure under pressure instantly wins audience respect (Ethos!).', hint: 'Calm factual authority.', lvl: 'Intermediate' },
          { q: 'How does "Signposting" ("There are two reasons this bill falls short: first..., second...") help during live talks?', opts: ['Organizes listeners’ attention cleanly so key points remain memorable afterwards', 'Doubles speaking speed', 'Hides lack of data', 'Replaces visuals'], ans: 'A', exp: 'Numbered structure acts as mental coat-hooks for listeners.', hint: 'Mental coat-hooks for listeners.', lvl: 'Intermediate' },
          { q: 'Why watch 90 seconds of your own recorded rehearsal video (even though watching yourself feels awkward at first)?', opts: ['Quickly reveals unconscious habits (swaying, rushed ending, monotone, looking at ceiling) invisible from inside', 'Prepares YouTube upload', 'Fixes microphone', 'Writes script'], ans: 'A', exp: 'Self-video feedback corrects physical and vocal habits fastest.', hint: 'Objective self-feedback.', lvl: 'Advanced' },
          { q: 'Why end every speech with a crisp, pre-crafted Closing Sentence instead of trailing off with `"So yeah, thank you, that’s basically it"`?', opts: ['Recency effect leaves audiences remembering your final cadence; end strong on your core takeaway!', 'Audience hates thank-yous', 'Microphones cut off', 'Saves 5 seconds'], ans: 'A', exp: 'Strong endings cement central message impact.', hint: 'Protect closing momentum.', lvl: 'Advanced' },
          { q: 'In competitive debate rebuttals, why prioritize attacking the opponent’s **Core Premise** rather than nitpicking a trivial minor typo?', opts: ['Collapsing the foundational assumption undermines their whole case cleanly within limited speaking time', 'Typos take too long', 'Judges forbid dates', 'Trivial nitpicks earn 0 points'], ans: 'A', exp: 'Strategic prioritization targets load-bearing arguments.', hint: 'Target load-bearing claims.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s3_media_ethics',
        title: 'Media Law, Journalism Ethics & Digital Rights',
        category: 'Media & Law',
        description: 'Understand defamation vs fair comment, privacy, copyright/Fair Dealing, source protection & RTI public transparency.',
        iconName: 'ShieldCheck',
        tools: ['RTI Draft Template', 'Creative Commons Guide'],
        whereUsed: ['Journalism & Digital Media', 'Public Advocacy', 'Content Publishing'],
        englishChannel: 'Poynter / Creative Commons',
        hindiChannel: 'Finology Legal / Sansad TV',
        searchTopic: 'Journalism Ethics Defamation Fair Use RTI Act India Media Law',
        lessonIds: ['ba_s3_me1', 'ba_s3_me2', 'ba_s3_me3'],
        lessonTitles: [
          'Copyright, Creative Commons & Fair Dealing for Students & Creators',
          'Defamation Risks, Right of Reply, Privacy & Fact Verification Standards',
          'Using India’s RTI Act (Right to Information) for Empirical Civic Reporting'
        ],
        summaries: [
          'Stop grabbing random Google Images—use public domain, Creative Commons with attribution, or clean Fair Dealing.',
          'Protect yourself legally and ethically via verified documents, privacy restraint, and timely Right of Reply.',
          'File clean, targeted RTI applications requesting specific public documents and data cleanly.'
        ],
        concepts: [
          'Finding an image on Google Images does NOT make it "free to reuse"—always filter by Creative Commons license (Unsplash/Wikimedia Commons) and credit photographers properly!',
          'Before publishing investigative criticism of an institution or official, reputable journalists ALWAYS give timely **Right of Reply** and document every factual claim.',
          'The RTI Act empowers any citizen/student researcher to ask targeted factual record questions (`"Provide sanctioned vs filled teacher posts 2020–2025"`)—never vague `"Why?"` essays.'
        ],
        whyImportant: 'Essential legal & ethical toolkit for BA Journalism, Political Science, Sociology, and Digital Creators.',
        codeOrFormula: [
          'Attribution Format (CC-BY):\n"[Work Title]" by [Creator], licensed under CC BY 4.0 [Link]',
          'Strong RTI Question Rule:\nAsk for Existing Records ("Copies of inspection logs Jan–Mar 2025") -> Avoid open "Why did officer fail?"',
          'Pre-Publish Legal Gate: Documented Fact? + Right of Reply Offered? + Public Interest Privacy Check?'
        ],
        keyTerms: [
          ['Creative Commons (CC)', 'Standardized creator licenses (`CC-BY`, `CC0`) granting legal reuse permission with clear credit rules.'],
          ['Defamation', 'Publishing false unverified statements harming reputation without legal truth/fair-comment privilege.'],
          ['Right of Reply', 'Contacting subjects ahead of publication to allow response and verify factual accuracy fairly.'],
          ['RTI Application', 'Statutory citizen request seeking existing government records held by public authorities.']
        ],
        branches: [
          ['Copyright', ['Not Free on Google', 'CC-BY / CC0', 'Fair Criticism']],
          ['Legal Ethics', ['Truth & Public Interest', 'Right of Reply', 'Victim Privacy']],
          ['Digital Hygiene', ['AI Deepfake Notice', 'No Doxxing', 'Correction Logs']],
          ['RTI Reporting', ['Specific Records', 'Clear Time Period', 'First Appeal Flow']]
        ],
        realLife: [
          'Sourcing crisp Wikimedia `CC-BY-SA` heritage photos cleanly with proper creator credit for an online magazine.',
          'Drafting a sharp 4-point RTI asking a Municipal Corporation for actual road repair tender spends vs sanctioned budgets.',
          'Blinding identifying minor victim names/schools strictly to protect vulnerable individuals ethically.'
        ],
        mistakes: [
          'Putting `"Credit: Google Images"` under copyrighted news photos (offers zero legal protection!).',
          'Filing rambling 3-page emotional RTI letters asking `"Why is corruption happening?"` instead of specific record copies.'
        ],
        practicalGoals: [
          'Audit 5 media clips/images identifying proper CC-BY attribution vs copyright violations.',
          'Draft a realistic 3-question Citizen RTI Application targeting specific public records.',
          'Apply a 6-point Pre-Publish Ethics & Right-of-Reply checklist to a sample campus investigative story.'
        ],
        expectedOutputs: [
          'Legal Image Attribution Guide',
          'Drafted Record-Specific RTI Request',
          'Investigative Ethics Sign-Off Checklist'
        ],
        quizzes: [
          { q: 'Does writing `"Image Credit: Google Images"` or `"No copyright infringement intended"` legally permit reusing a copyrighted photo?', opts: ['Yes always', 'No—you need explicit permission, Creative Commons/public-domain licensing, or valid statutory fair dealing', 'Only on Mondays', 'Only in PDFs'], ans: 'B', exp: 'Disclaimers never replace genuine copyright permission or valid license terms.', hint: 'Google is a search index, not a license.', lvl: 'Beginner' },
          { q: 'What is the core ethical and legal purpose of offering "Right of Reply" before publishing serious allegations?', opts: ['Ensures fairness, catches factual misunderstandings early, and strengthens legal good-faith defense', 'Delays story 5 years', 'Lets subject write the headline', 'Eliminates research'], ans: 'A', exp: 'Seeking response prevents one-sided factual errors before publication.', hint: 'Fairness & factual check.', lvl: 'Beginner' },
          { q: 'Which RTI question is properly framed to receive clear official records rather than getting rejected as vague?', opts: ['"Why are roads bad in our city?"', '"Provide ward-wise sanctioned budget and completion dates for road repairs in Ward 4 from Apr 2024 to Mar 2025"', '"Who is honest?"', '"Give all files ever created"'], ans: 'B', exp: 'RTI covers existing held records; specify exact topic, location, and date window.', hint: 'Specific existing records + dates.', lvl: 'Beginner' },
          { q: 'Under a `CC-BY-NC` (Creative Commons Attribution Non-Commercial) photo license, what can a student blog vs a paid ad agency do?', opts: ['Non-commercial student essay may reuse with clear attribution; commercial ad campaign cannot without paid license', 'Anyone can sell T-shirts with it', 'Attribution is optional', 'Cannot be viewed online'], ans: 'A', exp: '`BY` mandates attribution; `NC` prohibits commercial exploitation without separate permission.', hint: 'Attribution + Non-Commercial.', lvl: 'Intermediate' },
          { q: 'Why do ethical media codes strictly forbid publishing names, photos, or school details of juvenile victims or sexual-assault survivors?', opts: ['Prevents lifelong stigma, secondary trauma, and direct statutory/privacy violations', 'Saves ink', 'Juveniles cannot read', 'Faster loading'], ans: 'A', exp: 'Minimizing harm protects vulnerable individuals’ dignity and safety.', hint: 'Harm minimization & legal privacy.', lvl: 'Intermediate' },
          { q: 'If an online publication makes a factual numerical mistake (wrong year or figure), what builds maximum public trust?', opts: ['Promptly fix the error AND add a transparent Editor Correction Note explaining what changed', 'Silently edit and pretend nothing happened', 'Delete entire website', 'Blame reader'], ans: 'A', exp: 'Transparent corrections demonstrate institutional accountability.', hint: 'Transparent correction accountability.', lvl: 'Intermediate' },
          { q: 'Why can a satirical cartoon or brief movie clip critique qualify under "Fair Dealing / Criticism" whereas re-uploading an entire paid documentary fails?', opts: ['Fair dealing covers limited transformative critique/reporting proportional to purpose—never wholesale market substitution', 'Cartoons have no copyright', 'Documentaries are public', 'Only text is copyrighted'], ans: 'A', exp: 'Proportionality and non-substitution govern fair dealing exceptions.', hint: 'Limited transformative critique.', lvl: 'Advanced' },
          { q: 'When receiving official data via an RTI response, what quick editorial check ensures you report it accurately?', opts: ['Verify column units, whether totals cover full year or partial quarter, and cross-check any footnotes carefully', 'Assume every column is %', 'Round numbers randomly', 'Publish unread'], ans: 'A', exp: 'Administrative tables frequently omit caveats unless checked carefully.', hint: 'Verify administrative units & periods.', lvl: 'Advanced' },
          { q: 'What is "Source Confidentiality" in investigative reporting, and what risk arises with unverified anonymous quotes?', opts: ['Protecting whistleblower identity when justified while independently corroborating their claims with documents—never letting anonymous sources launch cheap personal attacks', 'Never checking any facts', 'Inventing fake quotes', 'Selling email lists'], ans: 'A', exp: 'Anonymous sources demand *higher* independent documentary verification, not lower.', hint: 'Higher verification for unnamed sources.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s3_civic_story',
        title: 'Civic Data Dashboards & Policy Infographics',
        category: 'Data & Design',
        description: 'Combine Census/RBI datasets, Flourish/Canva design & crisp narrative copy into shareable public-interest explainers.',
        iconName: 'Globe',
        tools: ['Canva / Flourish', 'Google Sheets'],
        whereUsed: ['Think-Tanks', 'Digital Media Desks', 'Development Sector NGOs'],
        englishChannel: 'Vox / Datawrapper',
        hindiChannel: 'The Lallantop / StudyIQ',
        searchTopic: 'Policy Infographic Design Public Data Explainer Canva Flourish',
        lessonIds: ['ba_s3_cs1', 'ba_s3_cs2', 'ba_s3_cs3'],
        lessonTitles: [
          'Scoping a Public-Interest Explainer: Question -> 3 Key Stats -> Visual Hook',
          'Building Clean Scrollable / Social Carousels Without Crowding Text',
          'Publishing Verified Data Explainers with Transparent Methodology Notes'
        ],
        summaries: [
          'Anchor complex policy debates in 3 sharp verified human-scale statistics.',
          'Design clean 5-slide social/web explainers keeping one chart or statistic per frame.',
          'Attach clickable source links & simple methodology notes so readers inspect numbers easily.'
        ],
        concepts: [
          'Citizens tune out 50-page municipal PDFs—a crisp 5-panel visual explainer highlighting 3 verified numbers (`"Only 18% of stormwater drains mapped..."`) sparks informed civic action immediately.',
          'Follow strict visual hierarchy: Big Headline Number -> 1-Line Context -> Clean Chart -> Source.',
          'Always distinguish clearly between Fact (observed indicator) and Interpretation (your policy takeaway).'
        ],
        whyImportant: 'Bridges BA social insight with modern digital communication jobs across NGOs, think-tanks, and media startups.',
        codeOrFormula: [
          'Explainer Card Blueprint:\nTop: Action Claim | Center: 1 Hero Stat or Clean Chart | Bottom: Source + Year',
          'Data Hygiene: Max 1 Chart per Card | Consistent Color Meaning Across All 5 Cards',
          'Fact vs Opinion Check: Data states "Wait times rose 22%"; Analysis argues "Why & What Fixes It"'
        ],
        keyTerms: [
          ['Hero Statistic', 'One anchor number scaled clearly with plain context (`"1 in 5 households..."`).'],
          ['Color Consistency', 'Using exact same color (e.g., Blue = Urban, Amber = Rural) across every chart in an explainer.'],
          ['Methodology Box', 'Short transparent note detailing data year, sample source, and any adjustments made.'],
          ['Civic Accessibility', 'Translating dense policy jargon ("fiscal deficit slippages") into plain everyday citizen impacts.']
        ],
        branches: [
          ['Story Scoping', ['1 Core Question', '3 Verified Stats', 'Plain Jargon']],
          ['Visual Cards', ['Consistent Palette', 'Mobile Legibility', 'Whitespace Balance']],
          ['Transparency', ['Clickable Sources', 'Year & Units', 'Fact vs View']],
          ['Portfolio Fit', ['Canva / PDF Pack', 'Web Embed Link', 'LinkedIn Post']]
        ],
        realLife: [
          'Turning a dense 80-page State Economic Survey chapter into a crystal-clear 5-card LinkedIn explainer.',
          'Using consistent color coding across 4 comparative charts so readers never re-learn the palette.',
          'Translating abstract percentage changes into human ratios (`"₹18 out of every ₹100 spent goes to..."`).'
        ],
        mistakes: [
          'Cramming 4 separate charts and 200 words onto a single Instagram/LinkedIn square slide.',
          'Swapping chart colors mid-deck (making Urban blue on Slide 2 and orange on Slide 4!).'
        ],
        practicalGoals: [
          'Extract 3 verified public indicators from an official survey/ministry release cleanly.',
          'Build a 5-card Civic Explainer Deck keeping consistent colors, 1 visual/card, and plain headlines.',
          'Include a concise transparent Sources & Methodology footer card.'
        ],
        expectedOutputs: [
          'Verified 3-Stat Explainer Outline',
          '5-Card Color-Consistent Civic Deck',
          'Transparent Source & Method Footer'
        ],
        quizzes: [
          { q: 'Why keep exact same category colors (e.g., Public = Teal, Private = Slate) across ALL slides of an explainer?', opts: ['Readers only learn the color key once and scan subsequent charts effortlessly', 'Canva deletes mismatched colors', 'Prints cheaper', 'Required by HTTP'], ans: 'A', exp: 'Consistent visual encoding prevents cognitive friction across multi-chart stories.', hint: 'Consistent color language.', lvl: 'Beginner' },
          { q: 'How can you make `"₹42,000 Cr"` feel immediately intuitive to ordinary citizens in a civic explainer?', opts: ['Pair total figure with human scale (`"~₹1,200 per resident annually"` or `"14% of total city budget"`)', 'Write all 11 zeros in bold', 'Convert to Bitcoin', 'Hide the number'], ans: 'A', exp: 'Per-person or budget-share framing gives massive public budgets tangible scale.', hint: 'Human-scale framing.', lvl: 'Beginner' },
          { q: 'What separates Fact from Policy Recommendation in a credible public explainer?', opts: ['State observed verified data transparently first, then clearly label proposed solutions as analytical recommendations', 'Mix slogans inside official numbers', 'Omit source years', 'Change axes visually'], ans: 'A', exp: 'Clear boundaries build trust even with skeptical readers across perspectives.', hint: 'Separate data from advocacy.', lvl: 'Beginner' },
          { q: 'Why limit a social/web infographic panel to ONE clear chart or Hero Number instead of three?', opts: ['Mobile viewers skim fast; crowded multi-chart cards shrink labels illegible', 'PDFs reject 2 charts', 'Software limits slides', 'Readers hate colors'], ans: 'A', exp: 'One clear visual per frame preserves phone readability and focus.', hint: 'Mobile scan clarity.', lvl: 'Intermediate' },
          { q: 'When summarizing complex bureaucratic terms like `"Capital Expenditure Outlay"` for general readers, best habit is:', opts: ['Translate clearly (`"Spending on long-term assets like bridges, schools, and metro lines"`)', 'Repeat acronym CAPEX 10 times without explaining', 'Add Latin', 'Skip explanation'], ans: 'A', exp: 'Accessible plain-language definitions widen civic understanding.', hint: 'Plain-language translation.', lvl: 'Intermediate' },
          { q: 'Why add a small `"Sources & Notes"` final card or footer with exact publication dates?', opts: ['Lets journalists, professors, and fellow citizens verify your figures independently', 'Fills empty box', 'Slows loading', 'Hides headline'], ans: 'A', exp: 'Open sourcing protects credibility against fact-check skepticism.', hint: 'Verifiable open sourcing.', lvl: 'Intermediate' },
          { q: 'If official datasets stop in 2022 while current news focuses on 2025, how should your infographic handle the gap?', opts: ['Label `"Latest Available Official Data: 2022"` clearly instead of quietly pretending it shows 2025', 'Change label to 2025', 'Guess 2025 numbers', 'Hide years'], ans: 'A', exp: 'Honest date labeling prevents accidental misinformation.', hint: 'Explicit vintage transparency.', lvl: 'Advanced' },
          { q: 'What typography habit ensures clean hierarchy on infographic cards?', opts: ['Max 2 clean typefaces (bold sans headline + readable body) with clear size contrast between stat, headline, and source', '5 decorative script fonts', 'All italic text', 'Low-contrast gray on light blue'], ans: 'A', exp: 'Disciplined type hierarchy guides reading sequence naturally.', hint: 'Clean hierarchy & contrast.', lvl: 'Advanced' },
          { q: 'Why test your completed 5-card civic explainer on a friend outside your major for 30 seconds?', opts: ['If an outsider misreads the main point or chart unit immediately, refine clarity before publishing!', 'Friends rewrite data', 'Increases likes algorithmically', 'Deletes captions'], ans: 'A', exp: 'Fresh-eyes testing catches jargon and visual ambiguity immediately.', hint: 'Outsider comprehension test.', lvl: 'Advanced' }
        ]
      })
    ]
  }
];
