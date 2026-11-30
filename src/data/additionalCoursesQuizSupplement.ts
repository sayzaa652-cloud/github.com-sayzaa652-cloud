import { QuizQuestion } from '../types';

const mcq = (
  id: string,
  question: string,
  opts: [string, string, string, string],
  correctIdx: number,
  explanation: string,
  hint = 'Review the lesson Concept Notes and Mind Map.'
): QuizQuestion => ({
  id,
  question,
  options: opts.map((text, idx) => ({
    id: (['A', 'B', 'C', 'D'][idx]) as 'A' | 'B' | 'C' | 'D',
    text
  })),
  correctAnswer: (['A', 'B', 'C', 'D'][correctIdx]) as 'A' | 'B' | 'C' | 'D',
  explanation,
  hint
});

const tf = (
  id: string,
  question: string,
  isTrue: boolean,
  explanation: string,
  hint = 'Think carefully about the basic concept explained in this lesson.'
): QuizQuestion => ({
  id,
  question: `True or False: ${question}`,
  options: [
    { id: 'A', text: 'True' },
    { id: 'B', text: 'False' }
  ],
  correctAnswer: isTrue ? 'A' : 'B',
  explanation,
  hint
});

export const ADDITIONAL_QUIZ_SUPPLEMENT: Record<string, QuizQuestion[]> = {
  // MODULE 1: BASIC COMPUTER SKILLS
  comp_1: [
    tf('comp1_q4', 'In the IPO model, saving a completed marksheet onto a hard drive or cloud drive is the Storage step.', true, 'Input enters data, Process computes it, Output displays it, and Storage saves it for future access.'),
    mcq('comp1_q5', 'Which example correctly matches Raw Data → Meaningful Information?', ['Report Card → Random Numbers', '78, 84, 91 → Calculated Average 84.3% on Marksheet', 'Monitor → Keyboard', 'Password → Screen'], 1, 'Individual unlabelled marks are raw data; calculating and organizing them into a marksheet creates meaningful information.')
  ],
  comp_2: [
    tf('comp2_q4', 'Deleting old photos and videos frees up RAM so your laptop stops running out of active memory.', false, 'Photos and videos live in permanent Storage (SSD/HDD), not RAM. Closing unused apps frees RAM.'),
    mcq('comp2_q5', 'Which pair correctly matches each component to the desk analogy?', ['RAM = Active study desk, SSD = Bookshelf', 'CPU = Bookshelf, RAM = Power cable', 'SSD = Temporary desk, RAM = Printer', 'Monitor = CPU, ALU = Mouse'], 0, 'RAM holds currently open work temporarily like a desk; SSD keeps saved files safely like a bookshelf.')
  ],
  comp_3: [
    tf('comp3_q4', 'A touchscreen acts as both an Input device (detecting finger taps) and an Output device (displaying visuals).', true, 'Touchscreens receive touch input and display visual output on the same glass surface.'),
    mcq('comp3_q5', 'Which device produces a physical paper copy (hard copy) of your project report?', ['Webcam', 'Printer', 'Microphone', 'Barcode Scanner'], 1, 'A printer outputs digital documents onto physical paper.')
  ],
  comp_4: [
    tf('comp4_q4', 'Hardware can work useful tasks on its own without any System or Application Software installed.', false, 'Hardware needs System Software (OS) and Application Software instructions to perform tasks.'),
    mcq('comp4_q5', 'Which category best describes Windows 11, macOS, and Android?', ['Input Hardware', 'System Software (Operating System)', 'Spreadsheet Files', 'Physical Cables'], 1, 'Operating Systems are System Software that coordinate hardware and run apps.')
  ],
  comp_5: [
    tf('comp5_q4', 'The Operating System manages CPU time, memory (RAM), files, and hardware drivers behind the scenes.', true, 'An OS acts as the bridge between user apps and physical hardware.'),
    mcq('comp5_q5', 'In Windows, which tool helps you see running apps and safely close a frozen program?', ['Paint', 'Task Manager (Ctrl + Shift + Esc)', 'Calculator', 'Recycle Bin'], 1, 'Task Manager displays CPU/RAM usage and lets you end unresponsive apps.')
  ],
  comp_6: [
    tf('comp6_q4', 'A file extension like .pdf or .xlsx tells the computer which app should open that file.', true, 'File extensions identify the file format so the OS opens it with the right software.'),
    mcq('comp6_q5', 'Which folder and file naming habit makes exam revision easiest?', ['Saving everything on Desktop as "new1", "doc2"', 'Using subject folders and clear names like "Physics_Optics_Notes.pdf"', 'Deleting extensions from filenames', 'Putting all files in Recycle Bin'], 1, 'Clear subject folders and descriptive filenames make notes quick to locate.')
  ],
  comp_7: [
    tf('comp7_q4', 'Pressing Ctrl + Z inside a document reverses or undoes your most recent accidental edit or deletion.', true, 'Ctrl + Z is the universal Undo shortcut in almost all editors and file managers.'),
    mcq('comp7_q5', 'Which shortcut saves your current document immediately?', ['Ctrl + S', 'Ctrl + P', 'Alt + F4', 'Ctrl + X'], 0, 'Ctrl + S saves your document right away so work is not lost.')
  ],
  comp_8: [
    tf('comp8_q4', 'Chrome and Firefox are Search Engines, while Google and Bing are Web Browsers.', false, 'It is the reverse: Chrome/Firefox/Edge are Web Browsers (software), while Google/Bing are Search Engines (websites).'),
    mcq('comp8_q5', 'Which keyboard shortcut quickly bookmarks a useful study website in most desktop browsers?', ['Ctrl + D', 'Ctrl + X', 'Ctrl + P', 'Alt + Tab'], 0, 'Ctrl + D saves the current webpage to your browser bookmarks.')
  ],
  comp_9: [
    tf('comp9_q4', 'When emailing 30 classmates at once, putting their addresses in BCC keeps everyone’s personal email hidden from each other.', true, 'BCC (Blind Carbon Copy) protects recipient email privacy.'),
    mcq('comp9_q5', 'Which email Subject line is best when emailing a teacher about leave?', ['"(no subject)"', '"URGENT READ NOW"', '"Leave Request – 14 Oct – Roll No. 24"', '"I am sick tomorrow please give leave sir thank you"'], 2, 'A good Subject line is short, polite, and gives key details (purpose, date, roll number).')
  ],
  comp_10: [
    tf('comp10_q4', 'Bank staff or exam officials legitimately ask for your OTP over phone calls to verify your account.', false, 'Never share an OTP or PIN with anyone—real banks and officials never ask for OTPs.'),
    mcq('comp10_q5', 'Which password habit offers the strongest protection?', ['Reusing "12345678" everywhere', 'Using a long, unique passphrase plus Two-Factor Authentication (2FA)', 'Writing your password on your profile bio', 'Using only your first name'], 1, 'Unique long passphrases combined with 2FA block most account hijacking attacks.')
  ],

  // MODULE 2: AI BASICS & RESPONSIBLE AI
  ai_1: [
    tf('ai1_q4', 'Spam filters, voice assistants, and video recommendations are all everyday examples of Artificial Intelligence.', true, 'Modern apps use AI pattern recognition for spam filtering, speech, and recommendations.'),
    mcq('ai1_q5', 'What mainly distinguishes AI software from a basic pocket calculator?', ['Calculators use batteries while AI never uses electricity', 'Calculators follow fixed arithmetic formulas, while AI learns patterns from data', 'AI cannot process numbers', 'Calculators are smarter than humans'], 1, 'AI models learn patterns from data to handle tasks like language, vision, and prediction.')
  ],
  ai_2: [
    tf('ai2_q4', 'Generative AI is a specialized branch inside Deep Learning and Machine Learning that can create new text, code, or images.', true, 'AI → Machine Learning → Deep Learning → Generative AI form nested layers.'),
    mcq('ai2_q5', 'Which AI layer focuses specifically on predicting whether a student email is spam vs normal based on past examples?', ['Machine Learning classification', 'Screen brightness setting', 'USB storage', 'Printer driver'], 0, 'Machine Learning learns from labeled examples to classify new inputs.')
  ],
  ai_3: [
    tf('ai3_q4', 'Chatbots like Large Language Models truly think and verify facts the same way human teachers do.', false, 'LLMs predict the next most likely token based on training patterns—they do not inherently verify truth.'),
    mcq('ai3_q5', 'What does "Garbage In, Garbage Out" mean when training an AI model?', ['AI cleans your computer trash folder', 'Poor, biased, or messy training data produces inaccurate AI predictions', 'AI always outputs perfect answers regardless of data', 'Computers do not need data'], 1, 'Training data quality directly determines AI accuracy and fairness.')
  ],
  ai_4: [
    tf('ai4_q4', 'Generative AI can summarize notes, explain difficult concepts with analogies, and generate practice quizzes.', true, 'Summarizing, explaining, and creating practice questions are core strengths of GenAI.'),
    mcq('ai4_q5', 'Which task is Generative AI NOT reliable for without human checking?', ['Brainstorming essay outlines', 'Providing unverified legal or medical facts without checking original sources', 'Translating simple paragraphs', 'Creating flashcards from your notes'], 1, 'Always verify factual claims, medical guidance, and citations against trusted sources.')
  ],
  ai_5: [
    tf('ai5_q4', 'Research-focused AI tools that provide clickable source links are safer for academic fact-finding than plain unverified chat.', true, 'Tools with citations let you verify facts directly against original sources.'),
    mcq('ai5_q5', 'Why should students be cautious with "Free AI Essay Writer" apps that promise one-click homework?', ['They charge no money', 'Submitting unedited AI output causes plagiarism issues and weakens your own learning', 'They always use too much RAM', 'They delete your keyboard'], 1, 'Using AI to write whole assignments bypasses learning and risks academic penalties.')
  ],
  ai_6: [
    tf('ai6_q4', 'Adding your grade level, topic, and output format (Constraints) helps an AI give much clearer answers.', true, 'Role + Context + Task + Constraints dramatically improves response relevance.'),
    mcq('ai6_q5', 'Which prompt is structured best for studying Physics?', ['"physics"', '"Act as an Intermediate Physics tutor. Explain Newton’s 2nd Law in 5 simple bullet points with a cricket example."', '"do my homework fast"', '"give everything about science"'], 1, 'The second prompt specifies Role, Audience/Context, Task, and Format Constraints.')
  ],
  ai_7: [
    tf('ai7_q4', 'An AI hallucination always looks messy or uncertain so students can spot it easily.', false, 'Hallucinations are dangerous precisely because the AI writes false facts in a confident, polished tone.'),
    mcq('ai7_q5', 'What is the safest 2-step rule when an AI cites a textbook page number or historical date?', ['Copy it blindly into your project', 'Cross-check it against your actual textbook or an official educational site', 'Ask the exact same prompt twice and trust it', 'Turn off your monitor'], 1, 'Always verify dates, quotes, formulas, and citations against authoritative sources.')
  ],
  ai_8: [
    tf('ai8_q4', 'It is safe to paste your Aadhaar number, bank OTP, or private home address into public AI chatbots.', false, 'Never share personal, financial, or sensitive identity details with public AI tools.'),
    mcq('ai8_q5', 'Which pillar of Responsible AI means keeping a real human responsible for final decisions in healthcare or grading?', ['Human Oversight', 'Algorithmic Speed', 'Dark Mode', 'Auto-Save'], 0, 'Human Oversight ensures people—not unchecked machines—make critical final judgments.')
  ],
  ai_9: [
    tf('ai9_q4', 'Asking AI to quiz you and give Socratic hints builds stronger exam memory than having AI write your answers.', true, 'Active recall and guided problem solving strengthen long-term memory.'),
    mcq('ai9_q5', 'How can you use AI effectively after making a mistake on a math problem?', ['Delete the problem', 'Show your step-by-step attempt and ask AI where your reasoning first went wrong', 'Ask AI only for the final letter answer', 'Ignore the topic'], 1, 'Diagnosing the exact step where a mistake occurred helps you fix the underlying gap.')
  ],
  ai_10: [
    tf('ai10_q4', 'In an AI-assisted study workflow, the student remains the "pilot" who directs prompts, verifies facts, and owns the learning.', true, 'You are always in charge of prompting, verifying accuracy, and understanding the material.'),
    mcq('ai10_q5', 'Which sequence represents a complete, responsible AI learning workflow?', ['Copy → Paste → Submit', 'Clear Prompt → Verify Facts → Practice & Self-Test', 'Share Private Data → Skip Reading → Guess', 'Ignore Textbooks → Trust Every Citation'], 1, 'Prompt clearly, verify sources, and actively test your own understanding.')
  ],

  // MODULE 3: ENGLISH COMMUNICATION
  eng_1: [
    tf('eng1_q4', 'An Adjective describes a Noun (like "bright student"), while an Adverb often describes a Verb (like "studied carefully").', true, 'Adjectives modify nouns/pronouns; adverbs modify verbs, adjectives, or other adverbs.'),
    mcq('eng1_q5', 'In the sentence "She speaks clearly during presentations", what part of speech is "clearly"?', ['Noun', 'Adverb', 'Preposition', 'Conjunction'], 1, '"Clearly" describes how she speaks (modifying the verb "speaks"), so it is an adverb.')
  ],
  eng_2: [
    tf('eng2_q4', 'The sentence "Yesterday I go to the library" uses the correct past tense verb.', false, '"Yesterday" refers to the past, so it must be "Yesterday I went to the library".'),
    mcq('eng2_q5', 'Choose the grammatically correct sentence for a daily habit:', ['She study every morning.', 'She studies every morning.', 'She studying every morning.', 'She studied tomorrow.'], 1, 'Third-person singular ("She") in Simple Present tense takes "-s/-es" ("studies").')
  ],
  eng_3: [
    tf('eng3_q4', 'Learning new words inside full sample sentences helps you remember how to use them naturally.', true, 'Context and collocations teach both meaning and natural grammar usage.'),
    mcq('eng3_q5', 'Which word is a more formal academic replacement for "find out" in a science report?', ['Investigate / Discover', 'Hang out', 'Look at', 'Mess around'], 0, '"Investigate" or "Discover" fits formal academic and lab writing cleanly.')
  ],
  eng_4: [
    tf('eng4_q4', 'Speaking in short, clear sentences at a steady pace is better than rushing fast to sound fluent.', true, 'Clarity and calm pacing make speakers much easier to understand and sound more confident.'),
    mcq('eng4_q5', 'What is a natural 4-part structure for a student self-introduction?', ['Age → Favorite Movie → Address → Goodbye', 'Name → Study Stream/Course → Key Interest → Future Goal', 'Marks only → Complaints → Silence', 'All hobbies from childhood'], 1, 'Name, academic stream, genuine interest, and goal form a crisp, confident intro.')
  ],
  eng_5: [
    tf('eng5_q4', 'Good listeners try to translate every single word individually instead of listening for main ideas and signal words.', false, 'Focusing on main ideas and signal cues ("however", "firstly") prevents getting stuck on one unfamiliar word.'),
    mcq('eng5_q5', 'Which phrase in a lecture signals that an important contrast or exception is coming next?', ['"For example"', '"However / On the other hand"', '"In addition"', '"First of all"'], 1, '"However" and "On the other hand" alert listeners to a contrasting point.')
  ],
  eng_6: [
    tf('eng6_q4', 'Scanning means reading a passage quickly just to locate a specific date, name, or number.', true, 'Skimming checks the overall gist; Scanning hunts for specific facts or keywords.'),
    mcq('eng6_q5', 'Where is the main idea (Topic Sentence) of an academic paragraph most commonly placed?', ['In the first or second sentence', 'Hidden inside footnotes only', 'Never in the paragraph', 'Only in the page number'], 0, 'Academic paragraphs usually open with a Topic Sentence stating the main point.')
  ],
  eng_7: [
    tf('eng7_q4', 'Writing one clear idea per paragraph with short active sentences makes essays and emails much easier to read.', true, 'Focused paragraphs prevent confusing walls of text.'),
    mcq('eng7_q5', 'Which transition word best shows a logical result or conclusion?', ['"Therefore"', '"Meanwhile"', '"Although"', '"Unless"'], 0, '"Therefore" connects a reason to its logical conclusion.')
  ],
  eng_8: [
    tf('eng8_q4', 'Putting entire paragraphs of tiny text on a PowerPoint slide is recommended so you can read directly off the screen.', false, 'Slides should follow the 6×6 rule with short visual bullets while you speak to the audience.'),
    mcq('eng8_q5', 'What are the 3 core parts of a strong short presentation?', ['Title only → Jokes → Exit', 'Hook/Opening → 3 Clear Key Points → Memorable Takeaway', 'Read 50 lines → Say sorry → Sit down', 'Skip introduction → Fast formulas'], 1, 'A clear Hook, 3 structured points, and a crisp Takeaway keep listeners engaged.')
  ],
  eng_9: [
    tf('eng9_q4', 'In the STAR interview method, the "R" stands for the Result or positive outcome you achieved.', true, 'STAR stands for Situation, Task, Action, and Result.'),
    mcq('eng9_q5', 'If an interviewer asks a factual question you truly do not know, what is the best response?', ['Make up a fake answer confidently', 'Stay calm, admit honestly what you do not know yet, and explain how you would find or approach it', 'Stay silent for 2 minutes', 'Argue with the interviewer'], 1, 'Honesty paired with problem-solving mindset earns far more respect than bluffing.')
  ],
  eng_10: [
    tf('eng10_q4', 'Practicing 10 minutes a day with voice feedback and reviewing your grammar corrections builds speaking confidence over time.', true, 'Consistent short daily speaking practice reinforces correct patterns quickly.'),
    mcq('eng10_q5', 'Which habit makes AI Voice Practice most effective?', ['Only clicking Listen and never speaking out loud', 'Speaking full answers aloud, checking grammar corrections, and repeating the corrected sentence', 'Setting speed to 3x immediately', 'Ignoring pronunciation feedback'], 1, 'Speaking aloud and repeating corrected sentences trains muscle memory and fluency.')
  ],

  // MODULE 4: PRODUCTIVITY TOOLS
  xl_1: [
    tf('xl1_q4', 'In an Excel worksheet, columns are labeled with letters (A, B, C) and rows are labeled with numbers (1, 2, 3).', true, 'Every cell address combines Column Letter + Row Number, like B4.'),
    mcq('xl1_q5', 'Where do you check or edit the exact formula stored inside a selected Excel cell?', ['Recycle Bin', 'Formula Bar', 'Scroll Bar', 'Taskbar'], 1, 'The Formula Bar displays the underlying formula or raw text of the active cell.')
  ],
  xl_2: [
    tf('xl2_q4', 'Every formula in Excel or Google Sheets must start with an equals sign (=).', true, 'Without "=", Excel treats what you type as plain text instead of calculating it.'),
    mcq('xl2_q5', 'Which formula correctly counts how many numeric scores are entered in cells C2 through C10?', ['=ADD(C2:C10)', '=COUNT(C2:C10)', '=TOTAL(C2:C10)', '=NUMBER(C2:C10)'], 1, '=COUNT(range) counts cells containing numbers in that range.')
  ],
  xl_3: [
    tf('xl3_q4', 'In =IF(B2>=35, "Pass", "Fail"), a student who scores 35 gets "Pass".', true, '">= 35" means greater than or equal to 35, so 35 evaluates to True ("Pass").'),
    mcq('xl3_q5', 'If cell B2 has Marks Obtained (84) and C2 has Max Marks (100), which formula gives the percentage ratio?', ['=B2/C2 (formatted as %)', '=B2+C2', '=C2-B2', '=SUM(B2*C2)'], 0, 'Dividing Obtained by Max (=B2/C2) and applying Percentage formatting shows 84%.')
  ],
  xl_4: [
    tf('xl4_q4', 'Filtering a table permanently deletes the hidden rows from your Excel file.', false, 'Filtering only hides non-matching rows temporarily so you can focus—no data is deleted.'),
    mcq('xl4_q5', 'Which chart type is best for showing how monthly expenses changed over 12 months?', ['Line Chart', 'Pie Chart with 12 tiny slices', 'Blank Table', 'WordArt'], 0, 'Line charts clearly display trends and changes across time.')
  ],
  wd_5: [
    tf('wd5_q4', 'Exporting a finished report as a .pdf preserves your fonts and layout when opened on another computer or phone.', true, 'PDF locks layout formatting across devices, unlike editable .docx files.'),
    mcq('wd5_q5', 'Which keyboard shortcut inserts a clean new Page Break instead of pressing Enter 15 times?', ['Ctrl + Enter', 'Ctrl + B', 'Ctrl + Z', 'Ctrl + D'], 0, 'Ctrl + Enter starts a clean new page without messy empty lines.')
  ],
  ppt_6: [
    tf('ppt6_q4', 'The 6×6 rule recommends keeping slides concise—around 6 bullet lines max and about 6 words per line.', true, 'Short bullets keep slides readable and prevent audiences from tuning out.'),
    mcq('ppt6_q5', 'Why is high color contrast (like dark text on a light background) important in slide design?', ['It uses more ink', 'It ensures audiences at the back of the classroom can read every word easily', 'It makes file sizes huge', 'It disables animations'], 1, 'Strong contrast makes text readable even on dim classroom projectors.')
  ],
  prod_7: [
    tf('prod7_q4', 'Setting a shared Google Drive link to "Viewer" lets classmates read your notes without accidentally editing or deleting them.', true, 'Least-privilege permissions ("Viewer") protect your original document from accidental edits.'),
    mcq('prod7_q5', 'What is a major benefit of storing important study projects in Cloud Storage (Drive / OneDrive)?', ['Your computer battery charges faster', 'Files stay backed up and accessible across laptop and phone even if a device breaks', 'Files disappear after 1 hour', 'Internet is never needed to upload'], 1, 'Cloud storage keeps backups safe and synced across your devices.')
  ],

  // MODULE 5: GENERAL KNOWLEDGE & CURRENT AFFAIRS
  gk_1: [
    tf('gk1_q4', 'The Constitution of India came into full force on 26 January 1950, celebrated as Republic Day.', true, 'It was adopted on 26 Nov 1949 and enforced on 26 Jan 1950.'),
    mcq('gk1_q5', 'Which branch of India’s government interprets laws and protects Fundamental Rights?', ['Executive', 'Judiciary (Supreme Court & High Courts)', 'Legislature', 'Election Commission'], 1, 'The Judiciary interprets laws and safeguards constitutional rights.')
  ],
  gk_2: [
    tf('gk2_q4', 'Inflation means the general price of everyday goods rises over time, so the same ₹100 buys slightly less.', true, 'Inflation lowers purchasing power when prices rise faster than income.'),
    mcq('gk2_q5', 'What does GDP (Gross Domestic Product) measure for a country?', ['Total population', 'Total monetary value of final goods and services produced within the country in a period', 'Number of banks only', 'Total rainfall'], 1, 'GDP measures the size of a nation’s economic production.')
  ],
  gk_3: [
    tf('gk3_q4', 'Chandrayaan-3 made India the first country to land safely near the lunar south pole region.', true, 'ISRO’s Chandrayaan-3 Vikram lander achieved a historic soft landing near the Moon’s south pole in 2023.'),
    mcq('gk3_q5', 'What is the primary scientific goal of ISRO’s Aditya-L1 mission?', ['Exploring Mars craters', 'Studying the Sun and solar weather from the Sun-Earth L1 point', 'Deep ocean drilling', 'Launching Wi-Fi cables'], 1, 'Aditya-L1 is India’s dedicated solar observatory stationed near Lagrange Point 1.')
  ],
  gk_4: [
    tf('gk4_q4', 'Himalayan rivers like the Ganga and Brahmaputra are perennial because they receive water from both melting snow/glaciers and rain.', true, 'Unlike seasonal peninsular rivers, Himalayan rivers flow year-round.'),
    mcq('gk4_q5', 'Which river originates in the Western Ghats (Nashik) and is the longest Peninsular river in India?', ['Godavari', 'Yamuna', 'Sutlej', 'Indus'], 0, 'The Godavari ("Dakshin Ganga") is the longest river of Peninsular India.')
  ],
  gk_5: [
    tf('gk5_q4', 'Receiving money through UPI requires entering your UPI PIN.', false, 'You ONLY enter your UPI PIN when SENDING money—receiving money never requires a PIN!'),
    mcq('gk5_q5', 'Why does starting to save even small amounts early matter because of compound interest?', ['Interest is earned on both your original savings and previously earned interest over time', 'Banks double money overnight', 'Compound interest shrinks savings', 'Inflation stops completely'], 0, 'Compound interest grows exponentially over longer time periods.')
  ],
  gk_6: [
    tf('gk6_q4', 'Connecting news headlines back to basic Constitution, Economy, or Geography concepts helps you remember current affairs longer.', true, 'Linking facts to core concepts turns scattered headlines into lasting understanding.'),
    mcq('gk6_q5', 'What should you do when you see a sensational breaking claim forwarded on social media?', ['Forward it immediately to 10 groups', 'Verify it against at least two trusted news outlets or official government releases', 'Assume all caps means it is true', 'Believe it if it has an emoji'], 1, 'Cross-checking with official and credible sources prevents spreading misinformation.')
  ],

  // MODULE 6: STREAM-SPECIFIC
  mpc_1: [
    tf('mpc1_q4', 'In programming, an If/Else statement lets a computer choose different actions depending on whether a condition is true or false.', true, 'Conditional branching powers decision-making inside software algorithms.'),
    mcq('mpc1_q5', 'Which programming construct repeats a set of steps automatically until a goal is met?', ['A Loop (for / while)', 'A Printer', 'A Comment line', 'A Wallpaper'], 0, 'Loops repeat instructions cleanly without rewriting code over and over.')
  ],
  mpc_2: [
    tf('mpc2_q4', 'Data visualization helps scientists and engineers spot patterns, outliers, and trends faster than scanning raw tables.', true, 'Graphs and plots reveal relationships immediately in experimental datasets.'),
    mcq('mpc2_q5', 'Which Python libraries are widely used in Science and Engineering for math arrays and data tables?', ['NumPy and Pandas', 'Notepad and Paint', 'Calculator and Clock', 'ZIP and RAR'], 0, 'NumPy handles fast numerical arrays; Pandas handles structured data tables.')
  ],
  mpc_3: [
    tf('mpc3_q4', 'Building real mini-projects on GitHub helps showcase your practical engineering skills alongside exam marks.', true, 'Portfolios and projects prove hands-on problem-solving ability to colleges and employers.'),
    mcq('mpc3_q5', 'Which tech career specializes in protecting networks, servers, and user accounts from hackers?', ['Cybersecurity Analyst / Engineer', 'Graphics Animator only', 'Typist', 'Hardware Cashier'], 0, 'Cybersecurity professionals defend systems, monitor threats, and secure applications.')
  ],
  bipc_1: [
    tf('bipc1_q4', 'Electronic Health Records (EHRs) keep patient prescriptions, allergies, and lab reports organized across clinic visits.', true, 'Digital records reduce lost paper files and dangerous prescription errors.'),
    mcq('bipc1_q5', 'How does Telemedicine directly benefit patients living in rural or remote areas?', ['It replaces all hospitals permanently', 'It connects patients to specialist doctors remotely via secure video consultation', 'It prints medicine out of phones', 'It eliminates medical tests'], 1, 'Telemedicine bridges geographic distance with timely specialist guidance.')
  ],
  bipc_2: [
    tf('bipc2_q4', 'AI medical imaging systems should replace human doctors completely without doctor review.', false, 'Medical AI acts as a decision-support assistant—qualified doctors always inspect scans and make the diagnosis.'),
    mcq('bipc2_q5', 'In medical diagnostics, what is a key advantage of AI scan-screening software?', ['It highlights suspicious areas on X-rays or MRIs quickly so radiologists can prioritize urgent cases', 'It performs surgery without doctors', 'It replaces vaccines', 'It deletes patient privacy'], 0, 'AI triage speeds up review of critical scans while keeping clinicians in control.')
  ],
  bipc_3: [
    tf('bipc3_q4', 'Bioinformatics combines biology with computer databases and algorithms to study DNA, RNA, and proteins.', true, 'Bioinformatics makes it possible to analyze billions of genetic base pairs rapidly.'),
    mcq('bipc3_q5', 'Which field uses genomic databases like NCBI to compare viral sequences and speed up vaccine design?', ['Bioinformatics', 'Civil Surveying', 'Typography', 'Mechanical Welding'], 0, 'Bioinformatics tools compare DNA/protein sequences for medicine and vaccine discovery.')
  ],
  comm_1: [
    tf('comm1_q4', 'UPI (Unified Payments Interface) allows instant bank-to-bank transfers using a mobile app and UPI ID.', true, 'UPI enables real-time digital payments directly between bank accounts.'),
    mcq('comm1_q5', 'What does FinTech (Financial Technology) mainly do for small businesses and students?', ['Makes paper ledgers heavier', 'Uses software apps for instant payments, digital bookkeeping, budgeting, and banking', 'Removes accounting rules', 'Stops online receipts'], 1, 'FinTech modernizes payments, accounting, and financial services with software.')
  ],
  comm_2: [
    tf('comm2_q4', 'Business dashboards combine sales, expenses, and inventory charts so managers can spot trends quickly.', true, 'Visual dashboards translate raw transaction rows into actionable insights.'),
    mcq('comm2_q5', 'How does AI demand forecasting help a retail business?', ['It predicts future customer demand so the store avoids running out of stock or over-buying', 'It hides profits from owners', 'It stops customers from buying', 'It deletes tax records'], 0, 'Accurate forecasting improves inventory planning and reduces wasted stock.')
  ],
  comm_3: [
    tf('comm3_q4', 'Profitable e-commerce requires tracking unit economics—product cost, shipping, returns, and marketing—not just total sales.', true, 'High revenue means little if shipping, returns, and ad costs exceed profit margins.'),
    mcq('comm3_q5', 'Which metric shows the percentage of online store visitors who actually complete a purchase?', ['Conversion Rate', 'Font Size', 'Page Margin', 'Screen Brightness'], 0, 'Conversion Rate measures how effectively visitors turn into paying customers.')
  ]
};
