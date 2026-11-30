import { AdditionalSkillLesson, QuizQuestion } from '../types';

export interface LessonEnrichmentPayload {
  summary?: string;
  keyPoints?: string[];
  contentSections?: AdditionalSkillLesson['contentSections'];
  practicalExerciseDetails: NonNullable<AdditionalSkillLesson['practicalExerciseDetails']>;
  conceptNotes: NonNullable<AdditionalSkillLesson['conceptNotes']>;
  mindMap: NonNullable<AdditionalSkillLesson['mindMap']>;
  youtubeResources: NonNullable<AdditionalSkillLesson['youtubeResources']>;
  quiz: QuizQuestion[];
}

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

export const ENRICHMENTS_MODULES_1_TO_3: Record<string, LessonEnrichmentPayload> = {
  // ================= MODULE 1: BASIC COMPUTER SKILLS =================
  comp_1: {
    contentSections: [
      {
        heading: 'How the IPO Cycle Works Inside Every Machine',
        body: 'Whether you tap a calculator app or submit an online exam form, the computer always follows four steps: Input (you press keys or click), Process (the CPU calculates or compares), Output (the screen shows the answer), and Storage (the file is saved for tomorrow).'
      },
      {
        heading: 'Raw Data vs Meaningful Information',
        body: 'Numbers like "78, 84, 91" alone are raw data—nobody knows what they mean yet. Once a computer calculates their average (84.3%) and attaches your name and subject marksheet, that organized result becomes useful information.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'A computer is a programmable electronic machine that takes raw input data, processes it automatically using instructions, displays useful output, and saves results safely.',
      whyImportant: 'Understanding how computers turn data into information helps you troubleshoot slowdowns, pick the right device for college, and work confidently in digital exams.',
      howItWorks: 'Input devices turn human clicks or typing into binary 0s and 1s. The processor follows step-by-step program rules in memory, then sends readable results to the display or printer.',
      stepByStep: [
        'Input: Enter raw facts using keyboard, mouse, touchscreen, or mic.',
        'Process: CPU fetches program instructions and performs math or logic steps.',
        'Output: Monitor or speakers present clear human-readable results.',
        'Storage: Save completed files permanently on SSD or cloud drive.'
      ],
      keyTerms: [
        { term: 'Data', definition: 'Raw, unprocessed facts, numbers, or letters without context.' },
        { term: 'Information', definition: 'Processed, structured data that carries clear meaning.' },
        { term: 'IPO Model', definition: 'Input → Process → Output cycle at the core of computing.' }
      ],
      realLifeExamples: [
        'ATM machine: Card + PIN (Input) → Bank server checks balance (Process) → Cash & receipt (Output).',
        'College marksheet: Subject scores (Data) → Percentage & Grade calculation → Report Card (Information).'
      ],
      whereUsed: ['Online exams & classrooms', 'Banking & UPI verification', 'Hospital diagnostics', 'Scientific simulations'],
      commonMistakesOrLimitations: [
        'Thinking computers "understand" meaning on their own—they strictly follow human-written instructions.',
        'Forgetting to save processed work into Storage before shutting down.'
      ],
      recap: 'Every computer runs on the IPO cycle—turning raw data into meaningful information via fast electronic processing.'
    },
    mindMap: {
      centralTopic: 'Introduction to Computers',
      branches: [
        { title: 'IPO Cycle', subtopics: ['Input (Keys/Touch)', 'Process (CPU Logic)', 'Output (Screen/Print)', 'Storage (SSD/Cloud)'] },
        { title: 'Data vs Information', subtopics: ['Raw Unorganized Facts', 'Processed Meaningful Output', 'Marksheet Example'] },
        { title: 'Real-Life Uses', subtopics: ['Schools & Exams', 'Banking & ATMs', 'Healthcare Records'] },
        { title: 'Core Limits', subtopics: ['Needs Instructions', 'Garbage In = Garbage Out', 'No Human Judgment'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Trace the Input → Process → Output → Storage cycle on an everyday device.',
      steps: [
        'Pick one everyday digital system (school attendance portal, ATM, or calculator app).',
        'Write down exact Inputs entered by the user.',
        'Describe what Processing rule happens inside (comparison, addition, verification).',
        'Note the Output displayed and what gets saved in Storage.'
      ],
      realLifeTask: 'Write a 4-line IPO breakdown for booking a railway ticket online or paying at a store via QR code.'
    },
    youtubeResources: [
      ytSearch('English', 'Computer Basics: What is a Computer (GCFGlobal Search)', 'GCFGlobal', 'GCFGlobal computer basics what is a computer', 'IPO cycle, data vs information, and computer overview', 1),
      ytSearch('Hindi', 'Basic Computer Fundamentals in Hindi (Search)', 'Beginner Hindi Computer Tutorials', 'basic computer fundamentals IPO model in hindi', 'Beginner explanation in Hindi', 2)
    ],
    quiz: [
      q('comp1_q1', 'What does the "P" stand for in the computer IPO model?', ['Printing', 'Process', 'Power', 'Privacy'], 1, 'IPO stands for Input → Process → Output.'),
      q('comp1_q2', 'A list of unlabelled test numbers "45, 72, 88" is best described as:', ['Information', 'Raw Data', 'Hardware', 'Cloud Backup'], 1, 'Raw numbers without context are Data; once organized into a report card they become Information.'),
      q('comp1_q3', 'Which limitation applies to every standard computer?', ['It cannot do math fast', 'It relies strictly on programmed instructions', 'It cannot store files', 'It only works without electricity'], 1, 'Computers follow exact instructions accurately, rather than thinking independently.')
    ]
  },

  comp_2: {
    contentSections: [
      {
        heading: 'Inside the Brain: CPU (CU + ALU)',
        body: 'The Central Processing Unit (CPU) has two main helpers: the Control Unit (CU) acts like a traffic officer directing data flow, while the Arithmetic Logic Unit (ALU) performs every calculation (+, -, ×, ÷) and comparison (=, >, <).'
      },
      {
        heading: 'Desk vs Cupboard Analogy: RAM vs SSD/HDD',
        body: 'RAM is like your active study desk—super fast to reach while working, but cleared clean when power switches off (volatile). Storage (SSD or HDD) is your bookshelf—files stay safely saved even when the laptop is shut down.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'CPU, RAM, and Storage are the three core internal components that control how fast a computer thinks, multitasks, and keeps files.',
      whyImportant: 'Knowing the difference between RAM and SSD prevents you from buying a slow laptop or losing unsaved homework during a power cut.',
      howItWorks: 'When you open an app, the CPU copies it from slower Storage into ultra-fast RAM so the Control Unit and ALU can work on it instantly.',
      stepByStep: [
        'App rests safely inside permanent Storage (SSD/HDD).',
        'Double-click opens the app: files load into temporary RAM.',
        'CPU Control Unit fetches instructions; ALU computes results.',
        'Click Save: changes copy back from RAM into permanent Storage.'
      ],
      keyTerms: [
        { term: 'CPU (CU + ALU)', definition: 'Central Processing Unit—Control Unit manages flow; ALU runs math and logic.' },
        { term: 'RAM', definition: 'Random Access Memory—fast temporary workspace cleared on power off.' },
        { term: 'SSD vs HDD', definition: 'Solid State Drive (fast flash chips) vs Hard Disk Drive (spinning magnetic platter).' }
      ],
      realLifeExamples: [
        'Opening 15 browser tabs smoothly depends on RAM (8GB–16GB).',
        'Keeping 2,000 PDF notes and photos saved relies on Storage (512GB SSD).'
      ],
      whereUsed: ['Comparing laptop/phone specs', 'Upgrading slow computers', 'Understanding unsaved data loss'],
      commonMistakesOrLimitations: [
        'Confusing 8GB RAM with 512GB Storage—deleting photos frees Storage, NOT RAM.',
        'Assuming closing the lid saves unsaved files permanently to SSD.'
      ],
      recap: 'CPU thinks, RAM holds active open work temporarily, and SSD/HDD stores files permanently.'
    },
    mindMap: {
      centralTopic: 'CPU, RAM & Storage',
      branches: [
        { title: 'CPU (The Brain)', subtopics: ['Control Unit (Traffic Flow)', 'ALU (Math & Logic)', 'Clock Speed (GHz)'] },
        { title: 'RAM (Temporary Desk)', subtopics: ['Volatile Memory', 'Holds Open Apps', 'Enables Multitasking'] },
        { title: 'Permanent Storage', subtopics: ['SSD (Fast, No Moving Parts)', 'HDD (Spinning Disk)', 'Non-Volatile'] },
        { title: 'Buying Tips', subtopics: ['8GB+ RAM Recommended', 'SSD Boots Much Faster', 'Save Often!'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Inspect real hardware specs on your computer or smartphone.',
      steps: [
        'Open Settings → About Phone / System → About on your device.',
        'Record the Processor (CPU) name, Installed RAM (GB), and Total/Free Storage (GB).',
        'Note whether your laptop uses SSD or HDD (if checking on PC).'
      ],
      realLifeTask: 'Compare two student laptops online and explain in 2 lines why an SSD + 8GB RAM model feels faster than an HDD + 4GB RAM model.'
    },
    youtubeResources: [
      ytSearch('English', 'CPU, RAM and Hard Drive Explained Simply (Search)', 'GCFGlobal / PowerCert', 'CPU RAM SSD difference explained for beginners', 'Clear visual comparison of processor, memory, and storage', 1),
      ytSearch('Hindi', 'RAM vs ROM vs SSD Explained in Hindi (Search)', 'Hindi Tech Learning', 'RAM vs ROM vs Hard Disk SSD explained in hindi', 'Beginner hardware explanation in Hindi', 2)
    ],
    quiz: [
      q('comp2_q1', 'Which part of the CPU actually performs addition, subtraction, and comparisons?', ['Hard Drive', 'ALU (Arithmetic Logic Unit)', 'Monitor', 'Power Supply'], 1, 'The ALU executes arithmetic and logical operations inside the CPU.'),
      q('comp2_q2', 'What happens to data sitting ONLY in RAM if electricity suddenly goes out?', ['It stays forever', 'It is lost because RAM is volatile', 'It moves to CPU automatically', 'It prints out'], 1, 'RAM is volatile temporary workspace—always save files to SSD/HDD.'),
      q('comp2_q3', 'If you want your computer to boot up and launch apps much faster, which storage is better?', ['Floppy Disk', 'SSD (Solid State Drive)', 'DVD', 'Paper Tape'], 1, 'SSDs have no moving parts and read/write several times faster than mechanical HDDs.')
    ]
  },

  comp_3: {
    contentSections: [
      {
        heading: 'How Humans Talk to Computers (Input vs Output)',
        body: 'Input devices translate human actions (key presses, voice, scanned pages) into digital signals going IN to the computer. Output devices convert digital signals back OUT into sight, sound, or printed paper.'
      },
      {
        heading: 'Dual-Purpose Devices',
        body: 'A smartphone touchscreen acts as BOTH Input (detects your finger tap) and Output (displays video and text).'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Peripherals are external or built-in hardware devices that send commands into a computer (Input) or deliver results back to you (Output).',
      whyImportant: 'Knowing device roles helps you set up mics, webcams, printers, and external projectors smoothly during class presentations.',
      howItWorks: 'Sensors inside input gear encode light, motion, or sound into binary; output screens and speakers decode binary back into pixels, ink, or sound waves.',
      stepByStep: [
        'Ask: Is information moving FROM human TO computer? → Input.',
        'Ask: Is information moving FROM computer TO human? → Output.',
        'Check both directions for devices like Touchscreens or Headsets with Mic.'
      ],
      keyTerms: [
        { term: 'Input Device', definition: 'Sends signals into the computer (Keyboard, Mouse, Mic, Scanner, Webcam).' },
        { term: 'Output Device', definition: 'Presents processed results (Monitor, Printer, Speakers, Projector).' },
        { term: 'I/O Dual Device', definition: 'Handles both input and output (Touchscreen, USB Drive).' }
      ],
      realLifeExamples: [
        'QR barcode scanner at a supermarket sends product code IN (Input).',
        'Receipt thermal printer prints your bill OUT (Output).'
      ],
      whereUsed: ['Online classes (Webcam + Mic + Speakers)', 'Exam printing & scanning', 'Supermarket billing'],
      commonMistakesOrLimitations: [
        'Calling a Scanner an output device (it scans paper IN to digital, so it is Input; a Printer puts digital OUT onto paper).'
      ],
      recap: 'Input sends info IN (Keyboard, Mouse, Scanner); Output brings results OUT (Monitor, Printer, Speaker).'
    },
    mindMap: {
      centralTopic: 'Input & Output Devices',
      branches: [
        { title: 'Input (IN to PC)', subtopics: ['Keyboard & Mouse', 'Microphone & Webcam', 'Flatbed / QR Scanner'] },
        { title: 'Output (OUT to User)', subtopics: ['Monitor / Screen', 'Inkjet & Laser Printer', 'Speakers & Projector'] },
        { title: 'Dual I/O Gear', subtopics: ['Touchscreen', 'Headset with Mic', 'Interactive Smartboard'] },
        { title: 'Everyday Examples', subtopics: ['Supermarket Billing', 'Online Viva Setup', 'Document Scanning'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Classify real hardware peripherals around your home or college lab.',
      steps: [
        'Look at your phone, laptop, or desktop setup.',
        'List 4 Input features (e.g., mic, camera, touchscreen sensor, keyboard).',
        'List 4 Output features (e.g., screen, earpiece speaker, printer, vibration motor).'
      ],
      realLifeTask: 'Explain why a Scanner + Printer combo machine performs both Input and Output roles.'
    },
    youtubeResources: [
      ytSearch('English', 'Input and Output Devices Explained for Beginners (Search)', 'Computer Basics Tutorials', 'input and output devices of computer examples beginners', 'Clear comparison of scanners, printers, monitors, and peripherals', 1),
      ytSearch('Hindi', 'Input and Output Devices in Hindi (Search)', 'Hindi Computer Classes', 'input and output devices of computer in hindi', 'Beginner explanation in Hindi', 2)
    ],
    quiz: [
      q('comp3_q1', 'Which of the following converts printed paper notes INTO a digital PDF on your computer?', ['Printer', 'Scanner', 'Monitor', 'Speaker'], 1, 'A Scanner sends images from paper into the computer, making it an Input device.'),
      q('comp3_q2', 'A classroom projector displaying slides on a wall is an:', ['Input Device', 'Output Device', 'CPU Register', 'RAM Chip'], 1, 'Projectors send visual output from the computer onto a screen.'),
      q('comp3_q3', 'Why is a smartphone touchscreen called a dual I/O device?', ['It needs Wi-Fi', 'It detects finger touches (Input) and shows graphics (Output)', 'It stores photos', 'It uses a battery'], 1, 'Touchscreens receive tap inputs and show visual outputs on the same surface.')
    ]
  },

  comp_4: {
    contentSections: [
      {
        heading: 'Touch vs Code: Hardware & Software',
        body: 'Hardware is anything physical you can touch (screen, keyboard, motherboard). Software is the invisible set of written programs telling hardware what to do.'
      },
      {
        heading: 'System Software vs Application Software',
        body: 'System Software (Windows, Android, macOS, Linux) keeps the computer alive and manages hardware. Application Software (Chrome, MS Word, Excel, WhatsApp) runs on top of the OS to help you finish specific tasks.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Hardware is physical machine parts; Software is digital instructions split into System Software (manages the device) and Application Software (helps the user).',
      whyImportant: 'Knowing whether a problem is Hardware (loose cable, cracked screen) or Software (crashed app, missing driver) saves time and repair money.',
      howItWorks: 'You open an Application (like Word) → the Application asks System Software (Windows) → Windows talks to Hardware (Keyboard, SSD, Monitor).',
      stepByStep: [
        'Layer 1 (Bottom): Physical Hardware chips & screen.',
        'Layer 2 (Middle): System Software (OS + device drivers) bridges hardware.',
        'Layer 3 (Top): Application Software (Browsers, Word, Games) serves the student.'
      ],
      keyTerms: [
        { term: 'Hardware', definition: 'Tangible electronics—CPU, RAM, monitor, battery, keyboard.' },
        { term: 'System Software', definition: 'Operating System & utilities that run hardware (Windows, Android, Linux).' },
        { term: 'Application Software', definition: 'Task-specific user programs (Chrome, Excel, VS Code, Zoom).' }
      ],
      realLifeExamples: [
        'Hardware = Guitar body & strings; Software = Musical notes you play.',
        'Android (System Software) allows WhatsApp and YouTube (Application Software) to run.'
      ],
      whereUsed: ['Device troubleshooting', 'Installing safe software', 'Choosing study apps'],
      commonMistakesOrLimitations: [
        'Installing applications meant for Windows (.exe) onto Android phones—applications must match the Operating System.'
      ],
      recap: 'Hardware is physical equipment; System Software runs the machine; Application Software helps users complete tasks.'
    },
    mindMap: {
      centralTopic: 'Hardware vs Software',
      branches: [
        { title: 'Hardware (Physical)', subtopics: ['CPU & Motherboard', 'Keyboard & Monitor', 'Battery & Cables'] },
        { title: 'System Software', subtopics: ['Windows / macOS / Linux', 'Android / iOS', 'Device Drivers'] },
        { title: 'Application Software', subtopics: ['Chrome / Edge', 'MS Word & Excel', 'Zoom & VS Code'] },
        { title: '3-Layer Stack', subtopics: ['App → OS → Hardware', 'Must Match OS Type', 'Troubleshoot Safely'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Audit the software layers running on your primary study device.',
      steps: [
        'Write down the name & version of your Operating System (System Software).',
        'List 5 Application programs installed on it and group them (Study, Browser, Communication).',
        'Match each app to one Hardware component it depends on (e.g., Zoom → Webcam & Mic).'
      ],
      realLifeTask: 'Diagnose: If audio stops working in YouTube AND Zoom, is it likely an app setting or a System audio/hardware mute?'
    },
    youtubeResources: [
      ytSearch('English', 'Hardware vs Software Basics (GCFGlobal Search)', 'GCFGlobal', 'hardware vs software system application software beginners', 'Beginner breakdown of OS vs apps vs physical parts', 1),
      ytSearch('Hindi', 'Hardware and Software Difference in Hindi (Search)', 'Hindi Computer Basics', 'hardware and software difference system application software hindi', 'Clear Hindi explanation with examples', 2)
    ],
    quiz: [
      q('comp4_q1', 'Which of the following is an example of System Software?', ['Google Chrome', 'Microsoft Windows 11', 'Adobe Reader', 'Calculator App'], 1, 'Windows 11 is an Operating System (System Software) managing all hardware and apps.'),
      q('comp4_q2', 'MS Excel, Spotify, and Chrome belong to which category?', ['Hardware', 'Firmware only', 'Application Software', 'Optical Storage'], 2, 'Task-focused tools used directly by people are Application Software.'),
      q('comp4_q3', 'Can Application Software normally run on a blank computer with NO Operating System installed?', ['Yes, always', 'No, it needs System Software to manage hardware', 'Only if unplugged', 'Only on printers'], 1, 'Applications rely on the Operating System to talk to CPU, memory, and screens.')
    ]
  },

  comp_5: {
    contentSections: [
      {
        heading: 'What an Operating System Does Every Second',
        body: 'Your OS (Windows, macOS, Linux, Android) shares CPU time between open apps, protects folders, shows icons on the Desktop, and connects printers and Wi-Fi cleanly.'
      },
      {
        heading: 'Essential Windows Navigation Tools',
        body: 'Use the Start Menu to search any app quickly, pin daily study tools to the Taskbar, and open Task Manager (Ctrl + Shift + Esc) safely if a frozen program stops responding.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'An Operating System (OS) is the master manager program that boots up your computer, displays the Desktop, and coordinates every app, file, and accessory.',
      whyImportant: 'Knowing OS basics lets you switch windows rapidly, check Wi-Fi/battery settings, install updates safely, and unfreeze stuck apps without panicking.',
      howItWorks: 'When you power on, firmware loads the OS kernel into RAM, builds the Desktop & Taskbar GUI, and waits for mouse or keyboard commands.',
      stepByStep: [
        'Press the Windows key (Start Menu) and type an app name instead of hunting through icons.',
        'Use the Taskbar to switch between open windows or check clock, sound, and Wi-Fi.',
        'Open Settings (Win + I) to adjust screen brightness, display resolution, and updates.',
        'Press Ctrl + Shift + Esc if a frozen app needs "End Task" in Task Manager.'
      ],
      keyTerms: [
        { term: 'GUI', definition: 'Graphical User Interface—icons, buttons, and windows you click visually.' },
        { term: 'Taskbar', definition: 'Bottom bar holding pinned apps, open windows, Wi-Fi, sound, and clock.' },
        { term: 'Task Manager', definition: 'Utility showing running apps and CPU/RAM usage so frozen apps can be closed.' }
      ],
      realLifeExamples: [
        'Switching between a lecture PDF and Notepad cleanly using the Taskbar.',
        'Closing a frozen browser tab in Task Manager without restarting the whole laptop.'
      ],
      whereUsed: ['Desktop & laptop computers', 'Smartphones (Android/iOS)', 'College computer labs'],
      commonMistakesOrLimitations: [
        'Forcing power-off by holding the power button every time an app freezes—try Task Manager first to avoid corrupting unsaved work.'
      ],
      recap: 'The OS manages hardware and files behind a friendly Desktop, Start Menu, Taskbar, and Task Manager.'
    },
    mindMap: {
      centralTopic: 'Operating Systems & Desktop',
      branches: [
        { title: 'Core OS Roles', subtopics: ['Memory & CPU Sharing', 'File Security', 'Device Drivers'] },
        { title: 'Desktop Workspace', subtopics: ['Start Menu Search', 'Taskbar & Pinned Apps', 'System Tray (Wi-Fi/Sound)'] },
        { title: 'Popular OS Types', subtopics: ['Windows & macOS', 'Linux (Open Source)', 'Android & iOS'] },
        { title: 'Safety & Control', subtopics: ['Settings (Win + I)', 'Task Manager', 'Clean Shut Down'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Navigate system settings and inspect running apps cleanly.',
      steps: [
        'Press Start (or open System Settings) and check your current OS edition and screen resolution.',
        'Open Calculator and Notepad side by side on screen.',
        'Pin your most-used study browser or PDF reader to the Taskbar (PC) or Home dock (Phone).'
      ],
      realLifeTask: 'Practice opening Settings with Win + I and locating System → Display to adjust night-light / eye comfort.'
    },
    youtubeResources: [
      ytSearch('English', 'Windows Basics & Desktop Navigation (Kevin Stratvert Search)', 'Kevin Stratvert', 'Windows 11 beginners guide desktop taskbar settings Kevin Stratvert', 'Step-by-step OS desktop and settings walkthrough', 1),
      ytSearch('Hindi', 'Operating System Basics in Hindi (Search)', 'Hindi Computer Tutorials', 'operating system and windows basics for beginners in hindi', 'Beginner explanation in Hindi', 2)
    ],
    quiz: [
      q('comp5_q1', 'Which bar at the bottom of Windows shows open apps, pinned tools, Wi-Fi, and clock?', ['Address Bar', 'Taskbar', 'Formula Bar', 'Scroll Bar'], 1, 'The Taskbar houses Start, pinned/open apps, and the system tray.'),
      q('comp5_q2', 'Which utility lets you check CPU/RAM usage and close an unresponsive app safely?', ['Paint', 'Task Manager', 'Recycle Bin', 'Screensaver'], 1, 'Task Manager (Ctrl + Shift + Esc) shows active processes and lets you end frozen tasks.'),
      q('comp5_q3', 'Why should you use the OS "Shut down" menu instead of pulling the plug?', ['To erase all files', 'So the OS saves state and closes disk writes cleanly', 'To speed up monitor brightness', 'To delete Wi-Fi passwords'], 1, 'Proper shutdown finishes disk writes cleanly and prevents file corruption.')
    ]
  },

  comp_6: {
    contentSections: [
      {
        heading: 'Folders as Digital Filing Cabinets',
        body: 'Keeping 200 downloads loose on your Desktop makes finding exam notes stressful. Organize files into clear folders like College → Class 12 → Physics → Notes using descriptive names (Physics_Optics_Notes.pdf instead of doc1.pdf).'
      },
      {
        heading: 'Understanding File Extensions (.pdf, .docx, .xlsx, .zip)',
        body: 'The letters after the dot tell your computer which app opens the file: .pdf (universal read-only documents), .docx (editable Word file), .xlsx (Excel spreadsheet), .jpg/.png (images), and .zip (compressed bundle of files).'
      }
    ],
    conceptNotes: {
      whatIsIt: 'File and folder management is organizing digital documents into structured folders with clear names and recognizing file types from their extensions.',
      whyImportant: 'Clean folders save hours during exam revision and prevent submitting the wrong file extension for college assignments.',
      howItWorks: 'The OS tracks a directory tree (Drive → Folder → Subfolder → File.ext). When you double-click a file, the extension tells the OS which app to launch.',
      stepByStep: [
        'Create one root Study folder (e.g., Documents/Study_2026).',
        'Add one subfolder per subject (Maths, Physics, English).',
        'Rename vague downloads clearly: Date_Subject_Topic.pdf.',
        'Keep .zip files extracted into a normal folder before submitting assignments unless asked for a zip.'
      ],
      keyTerms: [
        { term: 'Directory Tree', definition: 'Hierarchy of parent folders containing subfolders and files.' },
        { term: 'File Extension', definition: 'Suffix after the dot (.pdf, .docx, .xlsx, .png, .zip) showing file format.' },
        { term: '.zip Archive', definition: 'Compressed single package holding multiple files for easy sharing.' }
      ],
      realLifeExamples: [
        'Submitting Resume_Name.pdf instead of editable Resume_v2.docx so formatting never breaks on someone else’s computer.',
        'Compressing 10 lab photos into Lab_Photos.zip to attach inside a single email.'
      ],
      whereUsed: ['Assignment submissions', 'Job resumes & certificates', 'Exam admit card storage'],
      commonMistakesOrLimitations: [
        'Manually renaming "photo.jpg" to "photo.pdf"—changing extension text does NOT convert file format; always use "Export / Save As PDF".'
      ],
      recap: 'Organize study files into subject folders, use clear names, and match extensions (.pdf, .docx, .xlsx, .zip) to the right task.'
    },
    mindMap: {
      centralTopic: 'File & Folder Management',
      branches: [
        { title: 'Folder Hierarchy', subtopics: ['Root Study Folder', 'Subject Subfolders', 'Clear File Naming'] },
        { title: 'Document Formats', subtopics: ['.pdf (Read-Only Portable)', '.docx (Editable Word)', '.pptx (Slides)'] },
        { title: 'Data & Media', subtopics: ['.xlsx (Spreadsheets)', '.png / .jpg (Images)', '.zip (Compressed Bundle)'] },
        { title: 'Safe Habits', subtopics: ['Never Rename Extensions', 'Use Save As / Export', 'Check Recycle Bin'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Build a clean 3-level study folder structure and verify file extensions.',
      steps: [
        'Open File Explorer (PC) or Files app (Phone).',
        'Create a folder named "PathFinder_Study" → inside it create "Notes", "Assignments", and "Certificates".',
        'Move or save one sample file into Notes with a clear name like Subject_Chapter1.pdf.'
      ],
      realLifeTask: 'Audit your Downloads folder and move 5 useful PDFs or images into properly named folders.'
    },
    youtubeResources: [
      ytSearch('English', 'File Management & Extensions Explained (GCFGlobal Search)', 'GCFGlobal / Kevin Stratvert', 'file and folder management file extensions pdf docx beginners', 'How folders and file formats work', 1),
      ytSearch('Hindi', 'File and Folder Management Basics in Hindi (Search)', 'Hindi Computer Tutorials', 'file and folder management file extensions pdf docx in hindi', 'Hindi tutorial on organizing files and extensions', 2)
    ],
    quiz: [
      q('comp6_q1', 'Which file format is best for sending a final resume or notes so layout stays identical on every device?', ['.exe', '.pdf', '.tmp', '.bat'], 1, '.pdf preserves fonts, margins, and layout across phones and computers.'),
      q('comp6_q2', 'What does a .zip file normally contain?', ['Only audio music', 'One or more compressed files bundled together', 'Hardware drivers only', 'Browser history'], 1, 'ZIP archives compress multiple files or folders into one smaller file.'),
      q('comp6_q3', 'If you have a .docx Word essay and need a PDF, what should you do?', ['Rename .docx to .pdf manually', 'Use File → Save As / Export as PDF', 'Delete the file', 'Put it in Recycle Bin'], 1, 'Always use Save As / Export to convert formats properly; renaming letters corrupts opening.')
    ]
  },

  comp_7: {
    contentSections: [
      {
        heading: 'Why Shortcuts Double Your Study Speed',
        body: 'Moving your hand off the keyboard to click Edit → Copy twenty times wastes minutes every session. Keeping fingers on keyboard shortcuts makes editing documents, searching PDFs, and switching study windows effortless.'
      },
      {
        heading: 'Top 8 Everyday Shortcuts',
        body: 'Ctrl+C (Copy), Ctrl+X (Cut/Move), Ctrl+V (Paste), Ctrl+Z (Undo mistake), Ctrl+S (Save immediately), Ctrl+A (Select All), Ctrl+F (Find word on page/PDF), and Alt+Tab (Switch open window).'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Keyboard shortcuts are two- or three-key combinations (using Ctrl or Alt) that execute frequent computer commands instantly without hunting through menus.',
      whyImportant: 'Saves massive time when writing reports, searching 50-page exam PDFs with Ctrl+F, and rescuing accidental deletions with Ctrl+Z.',
      howItWorks: 'Holding Ctrl (or Cmd on Mac) modifies the letter key into a system command—like C for Copy, S for Save, and F for Find.',
      stepByStep: [
        'Hold Ctrl with your pinky/thumb first, tap the letter once, then release both.',
        'Remember Undo (Ctrl+Z) saves you immediately if you accidentally delete a paragraph.',
        'Remember Find (Ctrl+F) jumps directly to any keyword inside websites, Word, Excel, or PDFs.'
      ],
      keyTerms: [
        { term: 'Ctrl+C / Ctrl+V / Ctrl+X', definition: 'Copy / Paste / Cut selected text or files.' },
        { term: 'Ctrl+Z / Ctrl+Y', definition: 'Undo last mistake / Redo undone step.' },
        { term: 'Ctrl+F & Alt+Tab', definition: 'Find keyword inside page/document & switch open apps fast.' }
      ],
      realLifeExamples: [
        'Finding "Ohm’s Law" inside a 90-page Physics textbook PDF in 1 second using Ctrl+F.',
        'Saving essay changes every 5 minutes using Ctrl+S.'
      ],
      whereUsed: ['Word & Google Docs', 'Excel spreadsheets', 'PDF readers & Web browsers'],
      commonMistakesOrLimitations: [
        'Using Cut (Ctrl+X) when you meant Copy (Ctrl+C)—Cut removes the original text or moves the file.',
        'On Mac laptops, replace Ctrl with the Command (⌘) key.'
      ],
      recap: 'Master Ctrl+C, V, X, Z, S, A, F and Alt+Tab to work twice as fast and recover mistakes instantly.'
    },
    mindMap: {
      centralTopic: 'Essential Shortcuts',
      branches: [
        { title: 'Clipboard Actions', subtopics: ['Ctrl+C (Copy)', 'Ctrl+X (Cut/Move)', 'Ctrl+V (Paste)'] },
        { title: 'Safety & Selection', subtopics: ['Ctrl+Z (Undo)', 'Ctrl+S (Save)', 'Ctrl+A (Select All)'] },
        { title: 'Search & Windowing', subtopics: ['Ctrl+F (Find Word)', 'Alt+Tab (Switch Window)', 'Ctrl+W (Close Tab)'] },
        { title: 'Platform Note', subtopics: ['Windows: Ctrl Key', 'Mac: Command (⌘)', 'Practice Daily'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Use 5 keyboard shortcuts in a live browser and document workflow.',
      steps: [
        'Open any educational article or PDF in your browser and press Ctrl + F.',
        'Type a keyword and jump through the highlighted matches.',
        'Open a blank document, type two lines, select all (Ctrl + A), copy (Ctrl + C), paste (Ctrl + V), then undo (Ctrl + Z).'
      ],
      realLifeTask: 'Write your next college assignment paragraph using zero mouse clicks for copying, saving, or undoing.'
    },
    youtubeResources: [
      ytSearch('English', 'Must-Know Keyboard Shortcuts for Beginners (Search)', 'Kevin Stratvert / GCFGlobal', 'essential Windows keyboard shortcuts Ctrl C V F Alt Tab tutorial', 'Practical demo of everyday keyboard shortcuts', 1),
      ytSearch('Hindi', 'Computer Keyboard Shortcuts in Hindi (Search)', 'Hindi Computer Tutorials', 'basic computer keyboard shortcuts ctrl c v z f in hindi', 'Hindi guide to productivity shortcuts', 2)
    ],
    quiz: [
      q('comp7_q1', 'You accidentally deleted an entire paragraph in your assignment. Which shortcut brings it right back?', ['Ctrl + F', 'Ctrl + Z', 'Ctrl + P', 'Alt + F4'], 1, 'Ctrl + Z is Undo—it immediately reverses your last action.'),
      q('comp7_q2', 'Which shortcut opens the search bar to locate a specific word inside a PDF or webpage?', ['Ctrl + F', 'Ctrl + S', 'Ctrl + C', 'Ctrl + N'], 0, 'Ctrl + F stands for Find.'),
      q('comp7_q3', 'What is the difference between Ctrl + C and Ctrl + X?', ['No difference', 'Ctrl + C duplicates while Ctrl + X moves/cuts the original', 'Ctrl + X closes the window', 'Ctrl + C deletes permanently'], 1, 'Copy leaves the original in place; Cut removes the original so it moves on Paste.')
    ]
  },

  comp_8: {
    contentSections: [
      {
        heading: 'How Browsers, URLs & Search Engines Work Together',
        body: 'A Web Browser (Chrome, Edge, Firefox) is the software window you open; a Search Engine (Google, Bing, DuckDuckGo) is a website inside it that indexes billions of pages. Every webpage has a unique address called a URL (Uniform Resource Locator).'
      },
      {
        heading: 'Reading a URL & Checking the Padlock (HTTPS)',
        body: 'Before entering passwords or exam fees, look at the address bar: "https://" (with S = Secure encrypted connection) and the exact domain name (like ncert.nic.in or osmania.ac.in) confirm you are on the real official site—not an impersonator.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Web browsers let you visit websites using URLs, run targeted keyword searches, manage tabs/bookmarks, and verify encrypted HTTPS connections.',
      whyImportant: 'Strong browsing habits help you research reliable academic portals fast while avoiding fake exam or scholarship lookalike websites.',
      howItWorks: 'Typing a URL sends a request through DNS (the internet phonebook) to the website server, which sends HTML pages back over encrypted HTTPS.',
      stepByStep: [
        'Use exact keywords or quotes in search (e.g., "CBSE Class 12 Physics syllabus filetype:pdf").',
        'Check the domain ending (.gov.in, .ac.in, .edu, .org) for trustworthy academic sources.',
        'Verify https:// before typing logins or payments.',
        'Bookmark reliable study portals with Ctrl + D.'
      ],
      keyTerms: [
        { term: 'Web Browser', definition: 'App that loads and displays web pages (Chrome, Edge, Safari, Firefox).' },
        { term: 'URL', definition: 'Exact website address (e.g., https://ncert.nic.in/textbook.php).' },
        { term: 'HTTPS', definition: 'Hypertext Transfer Protocol Secure—encrypts data between your device and the site.' }
      ],
      realLifeExamples: [
        'Comparing ".gov.in" official exam board portal vs spam ad links above it.',
        'Bookmarking Digital Library, Dictionary, and College Portal inside a "Study" bookmark bar.'
      ],
      whereUsed: ['Online admissions & hall tickets', 'Academic research', 'Cloud study portals'],
      commonMistakesOrLimitations: [
        'Clicking the first "Sponsored" search ad instead of the official .gov.in / .ac.in link underneath.',
        'Confusing Chrome (the browser) with Google (the search engine website).'
      ],
      recap: 'Browsers open URLs; Search engines locate pages; HTTPS + official domains (.edu, .gov.in, .ac.in) keep research trustworthy.'
    },
    mindMap: {
      centralTopic: 'Internet & Web Browsers',
      branches: [
        { title: 'Core Tools', subtopics: ['Web Browser (Chrome/Edge)', 'Search Engine (Google/Bing)', 'Tabs & Bookmarks (Ctrl+D)'] },
        { title: 'Anatomy of a URL', subtopics: ['Protocol (https://)', 'Domain (.gov.in / .edu)', 'Page Path (/notes)'] },
        { title: 'Smart Searching', subtopics: ['Specific Keywords', 'Exact Phrases in Quotes', 'Skip Fake Sponsored Ads'] },
        { title: 'Online Trust', subtopics: ['Check HTTPS Padlock', 'Verify Official Domain', 'Close Unused Tabs'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Verify official website URLs and build a clean Study Bookmarks folder.',
      steps: [
        'Open your browser and search for NCERT official textbooks or your state board portal.',
        'Verify the domain ends with .nic.in, .gov.in, or official .ac.in/.edu before clicking.',
        'Press Ctrl + D (or Bookmark button) to save 3 trusted study websites into a folder named "Trusted Study".'
      ],
      realLifeTask: 'Spot the difference between "https://sbi.co.in" (real) and a lookalike misspelled URL like "http://sbi-verify-login.xyz".'
    },
    youtubeResources: [
      ytSearch('English', 'Internet Basics & Web Browsers Explained (GCFGlobal Search)', 'GCFGlobal', 'how web browsers URLs and HTTPS work GCFGlobal beginners', 'Beginner explanation of browsers, URLs, and safe searching', 1),
      ytSearch('Hindi', 'Internet and Web Browser Basics in Hindi (Search)', 'Hindi Computer Learning', 'web browser search engine URL HTTPS explained in hindi', 'Hindi guide to internet fundamentals', 2)
    ],
    quiz: [
      q('comp8_q1', 'What does the "S" in HTTPS stand for?', ['Speed', 'Secure (Encrypted)', 'Server', 'Simple'], 1, 'HTTPS encrypts data sent between your browser and the website server.'),
      q('comp8_q2', 'Which of the following is a Web Browser rather than a Search Engine?', ['Google Search', 'Mozilla Firefox', 'Bing', 'DuckDuckGo'], 1, 'Firefox, Chrome, and Edge are Browsers; Google and Bing are Search Engines.'),
      q('comp8_q3', 'When downloading official government exam forms, which domain suffix is most trustworthy?', ['.xyz', '.gov.in or .nic.in', '.free-download', '.biz'], 1, 'Official Indian government and education portals typically use .gov.in, .nic.in, or .ac.in.')
    ]
  },

  comp_9: {
    contentSections: [
      {
        heading: 'Anatomy of a Clear Formal Email',
        body: 'Unlike WhatsApp chats, emails to teachers, principals, or employers need five clear parts: 1) Short specific Subject line, 2) Polite Greeting ("Dear Sir/Madam" or "Dear Prof. Rao"), 3) Brief Purpose & Details, 4) Polite Closing ("Thank you / Regards"), and 5) Your Full Name & Roll/Class details.'
      },
      {
        heading: 'To vs CC vs BCC',
        body: '"To" holds primary recipients expected to reply. "CC" (Carbon Copy) sends a visible copy to someone who should stay informed (e.g., class advisor). "BCC" (Blind Carbon Copy) hides recipient email addresses from one another to protect privacy.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Email (Electronic Mail) is the standard formal communication channel used by colleges, scholarship offices, and companies worldwide.',
      whyImportant: 'A messy email with no subject or "send me notes asap" makes a poor impression; clean email etiquette earns faster replies and looks professional.',
      howItWorks: 'Your email client sends the message through mail servers to the recipient’s inbox, carrying formatted text and attachments (.pdf, .docx) reliably.',
      stepByStep: [
        'Write a crisp Subject line first (e.g., "Leave Request – 14 Oct – Roll No. 24").',
        'Address the person politely ("Respected Madam / Dear Sir").',
        'Keep body under 3 short paragraphs: Reason → Dates/Details → Request.',
        'Attach any file BEFORE hitting Send, and double-check spelling.'
      ],
      keyTerms: [
        { term: 'Subject Line', definition: 'Short headline summarizing the exact topic of your email.' },
        { term: 'CC (Carbon Copy)', definition: 'Loops in someone for visibility; everyone sees their address.' },
        { term: 'BCC (Blind Carbon Copy)', definition: 'Sends copies privately so recipients cannot see each other’s emails.' }
      ],
      realLifeExamples: [
        'Using BCC when emailing 40 club members so personal email addresses stay private.',
        'Emailing an internship coordinator with Resume_YourName.pdf cleanly attached.'
      ],
      whereUsed: ['College leave & scholarship requests', 'Internship & job applications', 'Sending lab reports'],
      commonMistakesOrLimitations: [
        'Writing the entire message inside the Subject line or leaving the Subject completely blank.',
        'Forgetting to attach the file after typing "Please find attached...".'
      ],
      recap: 'Use clear Subject lines, polite greetings, concise body paragraphs, CC/BCC appropriately, and check attachments before sending.'
    },
    mindMap: {
      centralTopic: 'Email Fundamentals & Etiquette',
      branches: [
        { title: '5 Email Parts', subtopics: ['Clear Subject Line', 'Polite Greeting', 'Concise Body', 'Sign-Off & Name'] },
        { title: 'Recipient Fields', subtopics: ['To (Main Action)', 'CC (Visible Copy)', 'BCC (Private Hidden Copy)'] },
        { title: 'Attachments', subtopics: ['Prefer PDF Format', 'Clear File Names', 'Check Before Sending'] },
        { title: 'Common Errors', subtopics: ['Blank Subject', 'Typing in ALL CAPS', 'Missing Attachment'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Draft a polite, properly structured academic email ready for real use.',
      steps: [
        'Write a specific Subject line for a 2-day medical or competition leave request.',
        'Draft a 3-sentence body explaining dates missed and how you will cover notes.',
        'Include a proper greeting, sign-off, full name, class, and roll number.'
      ],
      realLifeTask: 'Check your own email address—if it is casual slang, practice creating a clean firstname.lastname style professional email for college applications.'
    },
    youtubeResources: [
      ytSearch('English', 'How to Write a Professional Email (For Students Search)', 'English with Lucy / GCFGlobal', 'how to write formal email etiquette subject CC BCC students', 'Clear walkthrough of formal email layout and CC/BCC', 1),
      ytSearch('Hindi', 'Professional Email Writing in Hindi (Search)', 'Hindi Communication Tutorials', 'formal email writing format CC BCC in hindi', 'Hindi guide to professional email writing', 2)
    ],
    quiz: [
      q('comp9_q1', 'You need to email 30 students without revealing anyone’s personal email ID to the group. Which field should you use?', ['To', 'CC', 'BCC', 'Subject'], 2, 'BCC (Blind Carbon Copy) hides recipient email addresses from one another.'),
      q('comp9_q2', 'Which Subject line is BEST when requesting exam doubt help from a teacher?', ['hi', 'URGENT HELP READ NOW!!!!', 'Doubt Clarification Request – Physics Ch. 4 (Class 12)', '(No Subject)'], 2, 'Specific, polite subject lines let teachers know the topic and class immediately.'),
      q('comp9_q3', 'Why is typing an entire email in ALL CAPITAL LETTERS discouraged?', ['It uses more battery', 'It feels like shouting and looks unprofessional', 'It blocks attachments', 'Email servers reject it'], 1, 'ALL CAPS reads as shouting in digital etiquette.')
    ]
  },

  comp_10: {
    contentSections: [
      {
        heading: 'Passphrases & Two-Factor Authentication (2FA)',
        body: 'Passwords like "123456" or your birthday get cracked in seconds. Use long passphrases combining unrelated words, numbers, and symbols (e.g., "BlueTiger!Mango#42"), never reuse the same password on important accounts, and enable 2FA (a second code via authenticator app or SMS).'
      },
      {
        heading: 'Spotting Phishing & OTP Scams',
        body: 'Phishing messages create fake urgency ("Your bank account closes in 2 hours—click link now!") or promise fake lottery prizes. Remember: real banks, scholarship portals, and UPI receivers NEVER ask for your PIN, CVV, or OTP.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Digital safety (cyber hygiene) is protecting your personal accounts, devices, money, and identity against hackers, phishing links, and malware.',
      whyImportant: 'Students frequently face fake scholarship SMS links, WhatsApp impersonation, and hacked Instagram/email accounts—simple habits stop 99% of attacks.',
      howItWorks: 'Attackers rely on weak reused passwords or tricking users into handing over OTPs/logins on fake pages. Long unique passphrases + 2FA + link verification block unauthorized entry.',
      stepByStep: [
        'Use unique, 12+ character passphrases for Email, Banking, and Social accounts.',
        'Turn on 2-Step Verification (2FA) on Google/Email immediately.',
        'Inspect sender email & domain carefully before clicking urgent links.',
        'Never share OTPs, UPI PINs, or remote-access screen codes with strangers.'
      ],
      keyTerms: [
        { term: 'Phishing', definition: 'Fake email, SMS, or WhatsApp message pretending to be trusted to steal logins or money.' },
        { term: '2FA (Two-Factor Auth)', definition: 'Second login lock (OTP/Authenticator app) stopping hackers even if they guess your password.' },
        { term: 'Malware', definition: 'Harmful software disguised inside pirated apps or shady email attachments.' }
      ],
      realLifeExamples: [
        'Receiving an SMS "Electricity will disconnect tonight—call this personal mobile number" → Classic Phishing scam.',
        'Getting a 2FA login alert on your phone when someone far away tries your password → Blocks hack instantly.'
      ],
      whereUsed: ['Email & Cloud Drive security', 'UPI & NetBanking safety', 'Social media account protection'],
      commonMistakesOrLimitations: [
        'Downloading cracked/pirated PDFs or software ".exe/.apk" files—they often bundle hidden password-stealing malware.'
      ],
      recap: 'Strong unique passphrases + 2FA + skepticism toward urgent links and OTP requests keep your digital life safe.'
    },
    mindMap: {
      centralTopic: 'Digital Safety & Cyber Hygiene',
      branches: [
        { title: 'Strong Passwords', subtopics: ['12+ Char Passphrases', 'Unique Per Site', 'Never Share Passwords'] },
        { title: '2FA Lock', subtopics: ['Password + Phone Code', 'Blocks Stolen Logins', 'Enable on Email First'] },
        { title: 'Spotting Phishing', subtopics: ['Fake Urgent Threats', 'Misspelled URLs', 'Never Share OTP/PIN'] },
        { title: 'Device Hygiene', subtopics: ['Keep OS Updated', 'Avoid Pirated APKs', 'Lock Screen Timeout'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Audit and strengthen your personal email & account security today.',
      steps: [
        'Check whether 2-Step Verification (2FA) is turned ON for your main Gmail/email account.',
        'Practice inventing a strong 14-character passphrase you can remember easily without personal birthdates.',
        'Inspect 3 promotional/spam emails and spot clues like mismatched sender addresses.'
      ],
      realLifeTask: 'Remember the golden UPI rule: You NEVER enter your UPI PIN to RECEIVE money—PIN is ONLY for SENDING money.'
    },
    youtubeResources: [
      ytSearch('English', 'Phishing, Passwords & 2FA Explained for Beginners (Search)', 'GCFGlobal / Google Safety', 'phishing scams strong passwords 2FA explained for students', 'Clear beginner guide to staying safe online', 1),
      ytSearch('Hindi', 'Cyber Safety & Phishing Awareness in Hindi (Search)', 'Cyber Awareness Hindi', 'cyber security phishing OTP scam awareness in hindi', 'Hindi digital safety guide', 2)
    ],
    quiz: [
      q('comp10_q1', 'Someone sends a QR code saying "Scan and enter your UPI PIN to receive ₹2,000 prize money." What should you do?', ['Scan immediately', 'Refuse and block—UPI PIN is only for sending money, never receiving', 'Share your bank OTP too', 'Forward to friends'], 1, 'Entering a UPI PIN ALWAYS deducts money from your account—never do it to receive funds.'),
      q('comp10_q2', 'Why is Two-Factor Authentication (2FA) essential on your primary email?', ['It slows typing speed', 'Even if someone steals your password, they still need the second code', 'It replaces Wi-Fi', 'It deletes old messages'], 1, '2FA adds a second barrier beyond just a password.'),
      q('comp10_q3', 'Which password is strongest?', ['rahul1999', 'password123', 'GreenRiver!Kite#84', '11223344'], 2, 'Long passphrases mixing random words, symbols, uppercase/lowercase, and numbers resist guessing.')
    ]
  },

  // ================= MODULE 2: AI BASICS & RESPONSIBLE AI =================
  ai_1: {
    contentSections: [
      {
        heading: 'What Makes AI Different from a Regular Program?',
        body: 'Normal software follows fixed rules written line by line ("if price > 500, apply 10% discount"). Artificial Intelligence goes further: it spots patterns from examples so it can recognize speech, translate languages, or suggest videos intelligently.'
      },
      {
        heading: 'Narrow AI Today vs Sci-Fi Movies',
        body: 'Real-world AI today is "Narrow AI"—amazing at specific tasks like translating Hindi to English or spotting spam, NOT conscious robots with human feelings or emotions.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Artificial Intelligence (AI) is computer software designed to perform tasks usually requiring human intelligence—such as recognizing speech, understanding language, spotting patterns, and recommending choices.',
      whyImportant: 'AI powers the tools you already use daily (search, maps, translation) and is reshaping nearly every college major and career path.',
      howItWorks: 'Instead of a programmer hardcoding every possible situation, AI systems analyze thousands or billions of examples to learn statistical patterns.',
      stepByStep: [
        'Collect large real-world examples (photos, text, voice clips).',
        'Train an AI model to spot repeating patterns.',
        'Receive new user input (e.g., voice command "Set alarm for 6 AM").',
        'Predict the most useful action or reply.'
      ],
      keyTerms: [
        { term: 'Artificial Intelligence', definition: 'Broad field of building smart machines able to learn, reason, or recognize patterns.' },
        { term: 'Narrow AI', definition: 'AI focused on one specific job (chess, translation, voice recognition).' },
        { term: 'Automation vs AI', definition: 'Automation repeats fixed rules; AI adapts using learned data patterns.' }
      ],
      realLifeExamples: [
        'Google Maps estimating traffic jams faster than fixed time charts.',
        'Face Unlock on your phone recognizing your face in different lighting.',
        'YouTube subtitles automatically transcribing spoken English.'
      ],
      whereUsed: ['Smartphones & voice assistants', 'Education & language learning', 'Medical imaging', 'Navigation & banking fraud alerts'],
      commonMistakesOrLimitations: [
        'Believing AI "thinks and feels" like a human—AI has zero consciousness, empathy, or real-world common sense.'
      ],
      recap: 'AI spots data patterns to help with real tasks like translation, recommendations, and navigation—it is smart Narrow software, not a human mind.'
    },
    mindMap: {
      centralTopic: 'What is Artificial Intelligence?',
      branches: [
        { title: 'Core Idea', subtopics: ['Mimics Intelligent Tasks', 'Learns from Data', 'Narrow AI Focus'] },
        { title: 'AI vs Fixed Code', subtopics: ['Fixed Rules (Calculator)', 'Pattern Learning (Voice/Maps)'] },
        { title: 'Daily Examples', subtopics: ['Maps Traffic Prediction', 'Voice Assistants', 'Spam Email Filters'] },
        { title: 'Key Limits', subtopics: ['No Human Feelings', 'Needs Clean Data', 'Cannot Replace Critical Thinking'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Identify real AI vs non-AI features on your daily smartphone.',
      steps: [
        'Check 5 apps on your phone (e.g., Calculator, Maps, Camera/Gallery, Keyboard, Clock).',
        'Separate simple fixed-rule apps (Calculator, Clock timer) from AI-driven features (Auto-captions, Photo search, Traffic ETA).'
      ],
      realLifeTask: 'Explain in 3 lines to a younger sibling why Google Translate is AI while a basic digital stopwatch is not.'
    },
    youtubeResources: [
      ytSearch('English', 'What is Artificial Intelligence? (CrashCourse / IBM Search)', 'CrashCourse / IBM Technology', 'what is artificial intelligence crashcourse beginners', 'Friendly beginner intro to AI concepts', 1),
      ytSearch('Hindi', 'What is AI Explained Simply in Hindi (Search)', 'Hindi AI Learning', 'what is artificial intelligence explained simply in hindi beginners', 'Easy Hindi explanation of AI', 2)
    ],
    quiz: [
      q('ai1_q1', 'Which statement best describes modern everyday AI (like voice assistants and Maps)?', ['It has human feelings', 'It is Narrow AI built for specific pattern tasks', 'It needs no electricity or data', 'It replaces all human judgment'], 1, 'Today’s AI tools are Narrow AI specialized in tasks like language, vision, or recommendations.'),
      q('ai1_q2', 'Which of these is an everyday example of AI?', ['A mechanical light switch', 'Spam filter sorting junk emails automatically', 'A wooden ruler', 'A standard paper notebook'], 1, 'Spam filters learn patterns across millions of emails to flag junk automatically.'),
      q('ai1_q3', 'Does current AI truly possess human consciousness or personal emotions?', ['Yes, always', 'No—it predicts statistical patterns without feelings', 'Only on weekends', 'Only in calculators'], 1, 'AI models process math and probability; they do not feel emotions or consciousness.')
    ]
  },

  ai_2: {
    contentSections: [
      {
        heading: 'The Nested Circles: AI → ML → Deep Learning → GenAI',
        body: 'Imagine four nested circles like Russian dolls: AI is the largest outer circle (any smart software). Inside AI sits Machine Learning (learning from data). Inside ML sits Deep Learning (multi-layer neural networks). Inside Deep Learning sits Generative AI (creating brand-new text, images, and code).'
      },
      {
        heading: 'NLP & Computer Vision',
        body: 'Natural Language Processing (NLP) lets computers read/write human languages; Computer Vision lets software recognize objects in X-rays, road signs, or photos.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'The AI landscape organizes AI into specialized layers: Machine Learning (ML), Deep Learning (neural nets), Generative AI (GenAI), NLP (language), and Computer Vision (images).',
      whyImportant: 'Tech news and career guides mention ML, Deep Learning, and GenAI constantly—knowing how they fit together stops jargon confusion.',
      howItWorks: 'ML learns patterns from spreadsheets/tables; Deep Learning stacks many artificial neuron layers to process raw images, audio, and language; GenAI uses massive neural models to generate original output.',
      stepByStep: [
        'AI = Overall goal (make computers perform smart tasks).',
        'Machine Learning = Learn rules automatically from training examples.',
        'Deep Learning = Multi-layer neural networks inspired loosely by brain neurons.',
        'Generative AI = Creates new text, essays, music, or images from prompts.'
      ],
      keyTerms: [
        { term: 'Machine Learning', definition: 'Algorithms improving performance on tasks through data experience rather than explicit rules.' },
        { term: 'Deep Learning', definition: 'ML using multi-layer neural networks for complex audio, image, and language data.' },
        { term: 'Generative AI', definition: 'AI that generates brand-new text, images, audio, or code (e.g., ChatGPT, Gemini).' }
      ],
      realLifeExamples: [
        'ML: Bank predicting credit card fraud from past spending.',
        'Computer Vision: Camera scanning a cheque or detecting crop disease.',
        'GenAI: Drafting a study outline or summarizing a chapter.'
      ],
      whereUsed: ['Software & Data Science', 'Healthcare diagnostics', 'Self-driving sensors', 'Content & study tools'],
      commonMistakesOrLimitations: [
        'Thinking AI and ChatGPT are the exact same thing—Generative AI is just ONE branch inside the much bigger AI family.'
      ],
      recap: 'AI is the big umbrella → ML learns from data → Deep Learning uses deep neural nets → GenAI creates new content.'
    },
    mindMap: {
      centralTopic: 'The AI Landscape',
      branches: [
        { title: '1. Artificial Intelligence', subtopics: ['Broad Umbrella Goal', 'Smart Software Systems'] },
        { title: '2. Machine Learning', subtopics: ['Learns From Data', 'Forecasting & Classification'] },
        { title: '3. Deep Learning', subtopics: ['Multi-Layer Neural Nets', 'Complex Audio & Vision'] },
        { title: '4. GenAI & Domains', subtopics: ['Creates Text/Images', 'NLP (Human Language)', 'Computer Vision'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Match real tools cleanly to ML, Computer Vision, NLP, or Generative AI.',
      steps: [
        'Draw 4 nested boxes on paper labeled AI → ML → Deep Learning → Generative AI.',
        'Place one real-world example next to NLP (e.g., Google Translate) and one next to Computer Vision (e.g., Face Unlock).'
      ],
      realLifeTask: 'Compare a weather-forecasting ML model (predicts temperature number) with a Generative AI chatbot (writes a poem).'
    },
    youtubeResources: [
      ytSearch('English', 'AI vs Machine Learning vs Deep Learning vs GenAI (IBM Search)', 'IBM Technology', 'AI vs machine learning vs deep learning vs generative AI IBM Technology', 'Visual nested-circle breakdown', 1),
      ytSearch('Hindi', 'AI vs ML vs Deep Learning in Hindi (Search)', 'Hindi Tech Academy', 'AI vs ML vs deep learning generative AI explained in hindi', 'Clear Hindi breakdown', 2)
    ],
    quiz: [
      q('ai2_q1', 'Which field sits at the outermost umbrella level containing Machine Learning and Deep Learning?', ['Generative AI', 'Artificial Intelligence (AI)', 'SQL Database', 'Spreadsheet'], 1, 'AI is the broad umbrella; ML and Deep Learning are subsets inside it.'),
      q('ai2_q2', 'Teaching a system to recognize traffic signs from dashcam photos belongs mainly to:', ['Computer Vision', 'Spreadsheet Accounting', 'Thermal Printing', 'Audio Mixing'], 0, 'Computer Vision interprets visual images and video.'),
      q('ai2_q3', 'What distinguishes Generative AI from traditional classification ML?', ['GenAI can only add numbers', 'GenAI creates new original text, images, or code', 'GenAI uses zero training data', 'GenAI is a physical cable'], 1, 'Generative AI synthesizes new content rather than only picking a label or number.')
    ]
  },

  ai_3: {
    contentSections: [
      {
        heading: 'Three Stages: Data → Training → Prediction',
        body: 'AI does not memorize answers like a rigid answer-key book. During Training, the model reads massive datasets and adjusts millions of mathematical weights so it gets better at predicting patterns. During Inference (when you ask a question), it applies those learned patterns in milliseconds.'
      },
      {
        heading: 'How Language Models Predict Next Tokens',
        body: 'Large Language Models break sentences into small chunks called tokens. Given "Water boils at ___", the model calculates probabilities and chooses "100°C" because that pattern strongly appeared in science training texts.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'AI models work by learning statistical patterns from huge Training Datasets and predicting the most likely next token, label, or outcome when prompted.',
      whyImportant: 'Knowing that AI predicts probable words—rather than looking up a guaranteed truth table—explains both why it sounds fluent and why it can sometimes make mistakes.',
      howItWorks: 'Garbage In, Garbage Out: balanced, accurate training data builds reliable predictions; messy or biased training data produces flawed predictions.',
      stepByStep: [
        '1. Gather & clean training examples (text, photos, numbers).',
        '2. Model makes a guess and measures error against the right answer.',
        '3. Model adjusts internal weights repeatedly until errors shrink.',
        '4. Deployed model takes user input and predicts the best output token-by-token.'
      ],
      keyTerms: [
        { term: 'Training Dataset', definition: 'Collection of examples used to teach patterns to an AI model.' },
        { term: 'Token', definition: 'Small word or sub-word piece processed by language AI models.' },
        { term: 'Garbage In, Garbage Out', definition: 'Flawed or biased training data leads to flawed AI outputs.' }
      ],
      realLifeExamples: [
        'Phone keyboard autocomplete predicting the next word as you type.',
        'Spam filter improving as millions of users mark junk messages.'
      ],
      whereUsed: ['Chatbots & LLMs', 'Medical screening models', 'Weather & sales forecasting'],
      commonMistakesOrLimitations: [
        'Thinking a language model has a live verified fact-checker built into every word it generates.'
      ],
      recap: 'AI learns patterns from training data by adjusting weights, then predicts tokens or labels probabilistically.'
    },
    mindMap: {
      centralTopic: 'How AI Works',
      branches: [
        { title: '1. Training Data', subtopics: ['Massive Clean Examples', 'Quality Shapes Accuracy', 'Garbage In = Garbage Out'] },
        { title: '2. Learning Patterns', subtopics: ['Measure Guess Error', 'Adjust Model Weights', 'Generalize Rules'] },
        { title: '3. Tokens & Inference', subtopics: ['Words Split to Tokens', 'Predict Next Best Token', 'Milliseconds Response'] },
        { title: '4. Why Verify?', subtopics: ['Probability ≠ Guaranteed Fact', 'Check Textbooks Always'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Observe next-word probability thinking in everyday autocomplete.',
      steps: [
        'Type "The capital of India is " in your phone notes app and check the 3 suggested next words.',
        'Now type "Yesterday I went to " and observe how multiple reasonable continuations exist.',
        'Write 2 sentences explaining why probability predictions can still guess wrong on rare facts.'
      ],
      realLifeTask: 'Explain "Training vs Prediction (Inference)" using a student studying past papers (Training) before sitting an exam (Prediction).'
    },
    youtubeResources: [
      ytSearch('English', 'How Large Language Models Work Simply (Search)', 'IBM Technology / Fireship', 'how large language models predict next word tokens explained simply', 'Clear explanation of tokens, training, and prediction', 1),
      ytSearch('Hindi', 'How AI and Machine Learning Models Train in Hindi (Search)', 'Hindi AI Tutorials', 'how AI works training data machine learning in hindi', 'Beginner explanation in Hindi', 2)
    ],
    quiz: [
      q('ai3_q1', 'In a language model, how are sentences broken down for processing?', ['Pixels', 'Tokens (words/sub-words)', 'Copper wires', 'Zip files'], 1, 'Language models split text into tokens and predict the most likely next token.'),
      q('ai3_q2', 'What does "Garbage In, Garbage Out" mean in AI?', ['Computers clean trash automatically', 'Poor-quality training data produces unreliable AI outputs', 'Delete your Recycle Bin daily', 'AI runs only on garbage power'], 1, 'An AI model is only as trustworthy as the quality of the data used to train it.'),
      q('ai3_q3', 'Why can a fluent AI chatbot still state an incorrect date or formula?', ['Because it generates probable word patterns rather than verifying truth like a textbook', 'Because the monitor is dusty', 'Because keyboards are broken', 'Because PDFs are encrypted'], 0, 'Probability-based text generation prioritizes plausible phrasing, so facts must be verified.')
    ]
  },

  ai_4: {
    contentSections: [
      {
        heading: 'What Generative AI Can Create',
        body: 'Unlike older software that only searched or calculated, Generative AI produces brand-new outputs from plain English instructions: explanations at your grade level, study flashcards, summary bullet points, practice quizzes, code snippets, and conceptual diagrams.'
      },
      {
        heading: 'Best Study Uses vs Bad Uses',
        body: 'Great use: "Quiz me on 5 Newton’s Laws questions one by one and explain my mistakes." Bad use: "Write my entire homework essay so I copy-paste without reading."'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Generative AI refers to AI models capable of creating original text, images, audio, summaries, or computer code based on user instructions (prompts).',
      whyImportant: 'Used wisely, GenAI saves study time by simplifying tough concepts, translating ideas, and generating endless practice exercises.',
      howItWorks: 'Trained on massive text, image, and code libraries, GenAI combines learned concepts to synthesize fresh outputs tailored to your prompt.',
      stepByStep: [
        'Decide your learning goal (summarize, simplify, translate, or quiz).',
        'Give the source material or topic name cleanly.',
        'Read the output critically and rewrite ideas in your own words.'
      ],
      keyTerms: [
        { term: 'Text Generation', definition: 'Drafting explanations, emails, study notes, or quizzes from prompts.' },
        { term: 'Summarization', definition: 'Condensing long readings into crisp key takeaways.' },
        { term: 'Multimodal GenAI', definition: 'Models handling text, images, voice, and documents together.' }
      ],
      realLifeExamples: [
        'Summarizing a 3-page science article into 5 easy-English bullets before revising the full chapter.',
        'Turning messy lecture notes into self-test flashcards.'
      ],
      whereUsed: ['Personal tutoring & revision', 'Language translation', 'Brainstorming project ideas', 'Coding help'],
      commonMistakesOrLimitations: [
        'Copy-pasting generated essays blindly without understanding—this hurts exam writing and counts as plagiarism.'
      ],
      recap: 'Generative AI creates new text, summaries, quizzes, and visuals—use it as a study partner, not a copy-paste shortcut.'
    },
    mindMap: {
      centralTopic: 'Generative AI Capabilities',
      branches: [
        { title: 'Text & Study', subtopics: ['Easy Explanations', 'Summaries & Notes', 'Practice Quizzes'] },
        { title: 'Creative & Visual', subtopics: ['Concept Illustrations', 'Presentation Outlines', 'Audio & Voice'] },
        { title: 'Coding & Math', subtopics: ['Step-by-Step Hints', 'Bug Explanation', 'Formula Practice'] },
        { title: 'Smart Rules', subtopics: ['Learn Actively', 'Verify With Books', 'Avoid Copy-Paste'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Turn one dense textbook paragraph into a crystal-clear study summary.',
      steps: [
        'Pick one paragraph from your Science, Commerce, or History textbook.',
        'Ask an AI assistant: "Explain this in 4 simple sentences for a beginner, with 1 everyday example."',
        'Compare the simplified summary back against your original textbook to confirm zero facts changed.'
      ],
      realLifeTask: 'Build 5 self-test quiz questions from your weakest chapter using GenAI and answer them before checking solutions.'
    },
    youtubeResources: [
      ytSearch('English', 'What is Generative AI? Beginner Guide (IBM Search)', 'IBM Technology', 'what is generative AI explained for beginners IBM Technology', 'Clean overview of text, image, and multimodal GenAI', 1),
      ytSearch('Hindi', 'Generative AI Kya Hai in Hindi (Search)', 'Hindi AI Learning', 'generative AI explained in hindi examples', 'Beginner Hindi guide to Generative AI', 2)
    ],
    quiz: [
      q('ai4_q1', 'Which task is an example of Generative AI?', ['Sorting an Excel column A–Z', 'Generating a fresh 5-question practice quiz from a topic', 'Adding 2 + 2 on a calculator', 'Opening Recycle Bin'], 1, 'Generative AI synthesizes new content such as original quizzes or summaries.'),
      q('ai4_q2', 'What is the healthiest way for a student to use GenAI on homework?', ['Copy-paste the entire answer without reading', 'Ask for hints, step-by-step explanations, and practice examples', 'Share exam passwords with it', 'Skip reading textbooks forever'], 1, 'Using AI for hints and active practice strengthens real exam skill.'),
      q('ai4_q3', 'What does "Multimodal AI" mean?', ['AI that only runs offline', 'AI that understands multiple formats like text, images, and audio', 'AI limited to numbers', 'AI without training'], 1, 'Multimodal models combine text, vision, and voice seamlessly.')
    ]
  },

  ai_5: {
    contentSections: [
      {
        heading: 'Matching the Right AI Tool to the Task',
        body: 'Different AI tools shine at different jobs: Conversational Chatbots (ChatGPT, Gemini, Claude) help brainstorm and explain concepts; Writing & Grammar Assistants polish clarity; Coding Assistants explain bugs; Research Tools cite original papers; Slide/Diagram tools speed up visual prep.'
      },
      {
        heading: 'Privacy Check Before Uploading Files',
        body: 'Never upload sensitive IDs (Aadhaar, bank statements, personal phone numbers, or confidential school documents) into public free AI tools.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'AI tools are specialized software apps built on top of AI models to assist with writing, research, coding, translation, and visual design.',
      whyImportant: 'Using one general tool for everything wastes time—picking the right tool category gives cleaner, more accurate results.',
      howItWorks: 'Specialized apps wrap AI models inside focused workflows: grammar checkers highlight edits inline, research tools search live sources, and voice tutors listen and respond.',
      stepByStep: [
        'Identify your exact task: Explaining? Grammar polishing? Searching citations? Creating diagrams?',
        'Pick a specialized tool category rather than guessing randomly.',
        'Strip personal private details before pasting text.',
        'Review and edit the tool’s suggestions yourself.'
      ],
      keyTerms: [
        { term: 'AI Chatbot', definition: 'Interactive conversational assistant for Q&A, brainstorming, and tutoring.' },
        { term: 'Research Assistant', definition: 'AI search tool that retrieves real source links alongside summaries.' },
        { term: 'Grammar & Writing Assistant', definition: 'Tool focused on clarity, tone, spelling, and sentence flow.' }
      ],
      realLifeExamples: [
        'Using an AI Research tool with source links to verify statistics for a seminar presentation.',
        'Using a Voice Coach tool to practice spoken English interviews.'
      ],
      whereUsed: ['Essay drafting & proofreading', 'Language speaking practice', 'Project presentations'],
      commonMistakesOrLimitations: [
        'Expecting a creative image generator to draw crisp readable text charts—use spreadsheet/presentation tools for exact charts.'
      ],
      recap: 'Match the AI tool category to the task—Chatbots for tutoring, Research tools for citations, Writing tools for polish—and protect personal data.'
    },
    mindMap: {
      centralTopic: 'Understanding AI Tools',
      branches: [
        { title: 'Tutoring & Chat', subtopics: ['Concept Explanations', 'Step-by-Step Hints', 'Brainstorming'] },
        { title: 'Writing & Language', subtopics: ['Grammar Checkers', 'Translation Helpers', 'Voice Conversation'] },
        { title: 'Research & Visuals', subtopics: ['Citation-Backed Search', 'Diagram Creators', 'Coding Assistants'] },
        { title: 'Safe Usage', subtopics: ['No Aadhaar/Bank Info', 'Verify Source Links', 'Keep Your Voice'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Create a personal "Right Tool for the Job" study guide.',
      steps: [
        'List 4 real study tasks: 1) Practicing spoken English, 2) Finding verified statistics, 3) Explaining a Physics doubt, 4) Proofreading an email.',
        'Match each task to the appropriate AI tool category and write 1 safety check for it.'
      ],
      realLifeTask: 'Audit your prompts to make sure no private phone numbers, home addresses, or IDs are ever pasted.'
    },
    youtubeResources: [
      ytSearch('English', 'Best AI Tools & Study Workflows for Students (Search)', 'Ali Abdaal / Student Productivity', 'best AI study tools for students explained safely', 'Overview of chatbots, citation search, and study workflows', 1),
      ytSearch('Hindi', 'Useful AI Tools for Students in Hindi (Search)', 'Hindi Student Tech', 'best AI tools for students study productivity in hindi', 'Beginner AI tools guide in Hindi', 2)
    ],
    quiz: [
      q('ai5_q1', 'Which AI tool type is best when you need verifiable website citations and recent statistics?', ['Image Generator', 'Citation-backed AI Research Assistant', 'Music Synthesizer', 'Offline Calculator'], 1, 'Research assistants search live pages and link back to original sources you can inspect.'),
      q('ai5_q2', 'Before pasting a document into a public AI tool, what should you ALWAYS remove?', ['Chapter headings', 'Personal IDs, passwords, bank info, and private phone numbers', 'Grammar mistakes', 'Mathematical symbols'], 1, 'Protect personal privacy by stripping sensitive personal details first.'),
      q('ai5_q3', 'Why should you avoid using an AI image generator to draw an exact 10-row financial data table?', ['Image generators often scramble numbers and text inside charts; spreadsheets are built for exact data', 'Images use zero colors', 'Excel cannot make charts', 'Tables do not use numbers'], 0, 'Use Excel/Sheets for exact data charts and tables.')
    ]
  },

  ai_6: {
    contentSections: [
      {
        heading: 'The Role + Context + Task + Constraints Formula',
        body: 'Vague prompts ("Explain photosynthesis") give generic answers. Structured prompts tell the AI WHO to act as (Role: Friendly Class 11 tutor), WHO you are (Context: Beginner preparing for boards), WHAT you want (Task: Explain light vs dark reactions in 5 bullets), and HOW to format it (Constraints: Simple English, include 1 analogy).'
      },
      {
        heading: 'Iterate Like a Conversation',
        body: 'If the first answer feels too advanced, reply immediately: "Make step 2 simpler without heavy jargon and give a daily life example."'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Prompt Engineering is writing clear, structured instructions (Role + Context + Task + Format Constraints) so AI gives accurate, level-appropriate help.',
      whyImportant: 'Better prompts turn messy, confusing AI replies into crystal-clear tutoring tailored exactly to your class and learning pace.',
      howItWorks: 'Language models narrow down from billions of possible styles when your prompt specifies audience level, output length, and step-by-step formatting.',
      stepByStep: [
        '1. Role: "Act as a patient high-school tutor."',
        '2. Context: "I am a Class 11 student struggling with chemical balancing."',
        '3. Task: "Explain balancing equations with 2 solved examples."',
        '4. Constraints: "Use easy English, bullet points, and ask me 1 practice question at the end."'
      ],
      keyTerms: [
        { term: 'Prompt', definition: 'Instruction or question you give to an AI model.' },
        { term: 'Role & Context', definition: 'Who the AI should act as and background details about your goal/level.' },
        { term: 'Constraints', definition: 'Limits on length, tone, language simplicity, or format (table/bullets).' }
      ],
      realLifeExamples: [
        'Weak: "Write email to teacher." → Better: "Act as a college mentor. Help me write a polite 4-line email asking Prof. Sharma for 2 days of medical leave."'
      ],
      whereUsed: ['Homework concept clarification', 'Coding debugging', 'Mock interview roleplay'],
      commonMistakesOrLimitations: [
        'Writing one-word vague prompts and expecting mind-reading.',
        'Forgetting to specify your class level ("beginner", "Class 11").'
      ],
      recap: 'Great prompts follow Role + Context + Task + Constraints—and refine with follow-up questions.'
    },
    mindMap: {
      centralTopic: 'Prompt Basics (RCT+C)',
      branches: [
        { title: '1. Role', subtopics: ['Patient Tutor', 'English Coach', 'Career Mentor'] },
        { title: '2. Context', subtopics: ['Class 11/12 Level', 'Goal or Exam Prep', 'What Confuses You'] },
        { title: '3. Task', subtopics: ['Summarize / Compare', 'Step-by-Step Solve', 'Quiz Me'] },
        { title: '4. Constraints', subtopics: ['Simple English', 'Under 150 Words', 'Table or Bullets'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Rewrite a weak vague prompt into a strong Role + Context + Task prompt.',
      steps: [
        'Take a weak prompt like "Explain Ohm’s Law."',
        'Rewrite it using all 4 parts: Role (Physics tutor), Context (Class 12 beginner), Task (Explain + 1 solved numerical), Constraints (Under 120 words, easy English).',
        'Notice how much clearer and more useful the structured prompt is.'
      ],
      realLifeTask: 'Save 3 reusable prompt templates in your phone notes: "Explain Like I’m New", "Quiz Me One by One", and "Review My Draft".'
    },
    youtubeResources: [
      ytSearch('English', 'Prompt Engineering for Beginners (Role Context Task Search)', 'freeCodeCamp / AI Foundations', 'prompt engineering basics role context task for beginners', 'Structured beginner prompting tutorial', 1),
      ytSearch('Hindi', 'Prompt Engineering Basics in Hindi (Search)', 'Hindi AI Learning', 'how to write good AI prompts role context task in hindi', 'Hindi guide to prompting', 2)
    ],
    quiz: [
      q('ai6_q1', 'Which element of a great prompt tells the AI your grade level and learning background?', ['Font Size', 'Context', 'File Extension', 'Taskbar'], 1, 'Context supplies background such as your class level and what you already know.'),
      q('ai6_q2', 'Which prompt will give the clearest beginner study explanation?', ['"Atoms"', '"Explain atoms"', '"Act as a Class 11 chemistry tutor. Explain atomic orbitals in simple English with 1 everyday analogy under 120 words."', '"Help"'], 2, 'Specifying Role, Context, Task, and Constraints produces tailored beginner output.'),
      q('ai6_q3', 'What should you do if an AI explanation uses words that feel too difficult?', ['Quit studying', 'Send a follow-up asking it to simplify without jargon and add an example', 'Delete your account', 'Assume AI cannot simplify'], 1, 'Prompting is conversational—follow up immediately to adjust difficulty.')
    ]
  },

  ai_7: {
    contentSections: [
      {
        heading: 'What Are AI Hallucinations?',
        body: 'Because AI language models predict probable-sounding words, they can sometimes invent a fake historical date, wrong math constant, or non-existent book reference while sounding 100% confident. This confident mistake is called an AI Hallucination.'
      },
      {
        heading: 'The 3-Step Verification Habit',
        body: 'Before trusting any AI fact in an exam or assignment: 1) Check formulas and dates against your official textbook, 2) Click real source URLs directly (do not trust made-up citations), and 3) Re-verify arithmetic calculations yourself.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'An AI Hallucination happens when an AI model confidently generates false, invented, or inaccurate facts, citations, or calculations.',
      whyImportant: 'Blindly trusting an AI hallucination in an exam, lab report, or presentation costs marks and spreads misinformation.',
      howItWorks: 'LLMs optimize for fluent, probable next tokens—not verified truth. When a topic is obscure or ambiguous, the model may "fill in the gap" smoothly with invented details.',
      stepByStep: [
        'Treat every AI answer as a "first draft helper," never the final judge.',
        'Cross-check dates, laws, definitions, and formulas with your textbook or official .gov/.edu site.',
        'Test any AI-provided math step manually with pen and paper.',
        'Open any quoted URL or research paper directly to verify it truly exists.'
      ],
      keyTerms: [
        { term: 'Hallucination', definition: 'Confidently stated false or fabricated information produced by an AI model.' },
        { term: 'Cross-Checking', definition: 'Verifying AI claims against authoritative textbooks or official sources.' },
        { term: 'Citation Check', definition: 'Confirming a quoted book, law section, or website actually exists.' }
      ],
      realLifeExamples: [
        'AI inventing a realistic-looking book title or fake court case number when pushed for extra references.',
        'AI slipping on multi-step unit conversions unless checked carefully.'
      ],
      whereUsed: ['Exam preparation', 'Essay & project citations', 'Medical, legal, and financial queries'],
      commonMistakesOrLimitations: [
        'Assuming polite, detailed grammar means the facts inside are guaranteed true.'
      ],
      recap: 'AI can sound 100% confident while being wrong—always verify numbers, citations, and key facts against trusted books.'
    },
    mindMap: {
      centralTopic: 'AI Hallucinations & Verification',
      branches: [
        { title: 'Why They Happen', subtopics: ['Next-Token Probability', 'Fills Unknown Gaps', 'Confident Tone ≠ Fact'] },
        { title: 'Common Hallucinations', subtopics: ['Fake Book Citations', 'Wrong Historical Dates', 'Slipped Math Steps'] },
        { title: '3-Step Fact Check', subtopics: ['Check Official Textbook', 'Verify Numbers Manually', 'Open Source Links'] },
        { title: 'High-Stakes Caution', subtopics: ['Never Blind-Trust Medical', 'Never Blind-Trust Legal', 'Verify Exam Formulas'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Practice spotting and verifying factual claims inside an AI output.',
      steps: [
        'Pick 3 specific facts from your History, Biology, or Economics chapter (dates, full forms, or laws).',
        'Verify each detail side-by-side against your NCERT/State Board textbook.',
        'Note any difference in wording or precision.'
      ],
      realLifeTask: 'Whenever you ask AI for a quote or website link, practice clicking and verifying the original source before writing it down.'
    },
    youtubeResources: [
      ytSearch('English', 'Why AI Hallucinates & How to Verify (IBM Search)', 'IBM Technology', 'why AI hallucinates large language models explained simply', 'Clear explanation of hallucinations and verification', 1),
      ytSearch('Hindi', 'AI Hallucinations Explained in Hindi (Search)', 'Hindi AI Learning', 'AI hallucination kya hota hai fact checking in hindi', 'Hindi guide to spotting AI mistakes', 2)
    ],
    quiz: [
      q('ai7_q1', 'What is an "AI Hallucination"?', ['Computer monitor flickering', 'AI confidently generating false or invented information', 'A virus deleting RAM', 'A keyboard shortcut'], 1, 'Hallucinations are confident-sounding but inaccurate or fabricated AI outputs.'),
      q('ai7_q2', 'An AI writes a fluent paragraph citing a textbook page and an equation. What should you do before studying it for boards?', ['Memorize it blindly', 'Cross-check the equation and facts against your official textbook', 'Turn off your monitor', 'Assume fluency guarantees accuracy'], 1, 'Always verify exam formulas and citations against authoritative textbooks.'),
      q('ai7_q3', 'Why do hallucinations happen in language models?', ['Because models predict probable text patterns rather than checking a live truth database', 'Because Wi-Fi is wireless', 'Because PDFs are large', 'Because keyboards have 104 keys'], 0, 'Probabilistic word prediction aims for plausible phrasing, which can drift from verified truth.')
    ]
  },

  ai_8: {
    contentSections: [
      {
        heading: 'Four Pillars of Responsible AI',
        body: '1) Fairness & Bias Awareness: If historical data is biased, AI learns that bias unless engineers audit it. 2) Privacy: Protect personal and family data. 3) Transparency & Honesty: Never claim pure AI copy-paste as your own original homework. 4) Human Oversight: Humans stay responsible for final decisions.'
      },
      {
        heading: 'Why AI Dependency Hurts Learning',
        body: 'Just like using a calculator before learning basic multiplication weakens mental math, letting AI think for you stops your own reasoning muscle from growing.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Responsible AI is using and building artificial intelligence fairly, safely, privately, and honestly—keeping humans accountable for decisions.',
      whyImportant: 'Schools, universities, and employers value integrity; plus, biased or careless AI use can harm real people in hiring, loans, or healthcare.',
      howItWorks: 'Engineers test models for hidden bias across groups, protect private training data, and keep humans in the loop—while students use AI transparently as a learning aid.',
      stepByStep: [
        'Bias Check: Ask whose voices or data might be missing from an AI output.',
        'Privacy Check: Never share personal IDs, photos of friends without consent, or passwords.',
        'Academic Honesty: Use AI to understand steps, then write final answers in your own thinking.',
        'Human Judgment: Never outsource important life, health, or ethical choices blindly to software.'
      ],
      keyTerms: [
        { term: 'Algorithmic Bias', definition: 'Unfair skew in AI results caused by imbalanced or prejudiced training data.' },
        { term: 'Data Privacy', definition: 'Keeping personal identity, location, and health info protected from unauthorized exposure.' },
        { term: 'Academic Integrity', definition: 'Honest learning—doing your own thinking and crediting sources properly.' }
      ],
      realLifeExamples: [
        'A hiring AI trained mostly on past male resumes unfairly scoring qualified female candidates lower—shows why bias audits matter.',
        'Deepfake voice scams impersonating relatives—shows why verifying via direct callback matters.'
      ],
      whereUsed: ['School & college honor codes', 'Healthcare & banking AI audits', 'Online safety & deepfake awareness'],
      commonMistakesOrLimitations: [
        'Assuming "AI is neutral math so it can’t be biased"—AI absorbs human biases hidden inside training data.'
      ],
      recap: 'Responsible AI stands on Fairness, Privacy, Honesty, and Human Oversight.'
    },
    mindMap: {
      centralTopic: 'AI Ethics & Responsible AI',
      branches: [
        { title: 'Fairness & Bias', subtopics: ['Data Reflects Past Bias', 'Diverse Training Data', 'Audit Unfair Outputs'] },
        { title: 'Privacy & Safety', subtopics: ['Protect Personal IDs', 'Spot Deepfake Scams', 'No Consentless Photos'] },
        { title: 'Academic Honesty', subtopics: ['Learn Don’t Copy-Paste', 'Avoid Over-Dependency', 'Build Own Reasoning'] },
        { title: 'Human Oversight', subtopics: ['Human Makes Final Call', 'Accountability Matters'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Evaluate everyday AI scenarios using ethical principles.',
      steps: [
        'Scenario A: Uploading a friend’s photo without asking to create an edited AI meme.',
        'Scenario B: Submitting an unedited AI essay as your own assignment.',
        'Write 2 reasons why each violates Responsible AI and describe a respectful alternative.'
      ],
      realLifeTask: 'Write your own 3-rule "Personal AI Study Pledge" covering privacy, verification, and honest learning.'
    },
    youtubeResources: [
      ytSearch('English', 'AI Ethics, Bias & Responsible AI (TED-Ed / CrashCourse Search)', 'TED-Ed / CrashCourse', 'AI ethics algorithmic bias responsible AI students', 'Clear intro to fairness, privacy, and deepfakes', 1),
      ytSearch('Hindi', 'AI Ethics & Deepfake Awareness in Hindi (Search)', 'Hindi Tech Awareness', 'AI ethics bias deepfake safety in hindi', 'Hindi guide to responsible AI', 2)
    ],
    quiz: [
      q('ai8_q1', 'Why can an AI model produce biased or unfair results?', ['Because computers dislike people', 'Because it can learn historical skews present in its training data', 'Because monitors use RGB pixels', 'Because batteries run low'], 1, 'AI models mirror patterns in historical training data, including any human biases inside it.'),
      q('ai8_q2', 'Which habit respects Academic Integrity when studying with AI?', ['Submitting AI text word-for-word as your own essay', 'Asking AI to clarify concepts and solving exercises yourself', 'Using AI during closed-book tests secretly', 'Uploading classmates’ private work'], 1, 'Using AI as a tutor while completing original thinking maintains honesty and builds real skill.'),
      q('ai8_q3', 'If you receive an emotional phone call asking for urgent UPI money that sounds like a friend, what should you do?', ['Send cash immediately', 'Hang up and call your friend’s verified number directly (AI voice clones exist)', 'Share your OTP', 'Turn off 2FA'], 1, 'AI voice cloning scams make direct verification on trusted channels essential.')
    ]
  },

  ai_9: {
    contentSections: [
      {
        heading: '5 High-Impact Study Workflows with AI',
        body: '1) Analogy Builder ("Explain voltage like water pressure in a pipe"). 2) Socratic Doubt Solver ("Give me only Hint 1 first, let me try"). 3) Flashcard & MCQ Generator for active recall. 4) Study Schedule Planner breaking chapters across 7 days. 5) Mistake Reviewer explaining why your practice answer slipped.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Student AI workflows are structured ways to use AI for active recall, analogies, mistake diagnosis, and personalized revision plans.',
      whyImportant: 'Passive reading forgets fast; turning AI into a Socratic quiz partner boosts long-term exam recall dramatically.',
      howItWorks: 'Instead of asking AI for final answers, prompt it to ask YOU questions, give progressive hints, and explain mistakes step-by-step.',
      stepByStep: [
        'Step 1: Read your textbook chapter first to get accurate foundation.',
        'Step 2: Ask AI to test you with 5 beginner-to-medium questions one at a time.',
        'Step 3: Attempt every answer yourself before seeing the explanation.',
        'Step 4: Log mistakes in your revision notebook.'
      ],
      keyTerms: [
        { term: 'Active Recall', definition: 'Testing yourself from memory rather than passively re-reading notes.' },
        { term: 'Socratic Prompting', definition: 'Asking AI for hints and guiding questions rather than giving away the solution.' },
        { term: 'Analogy Learning', definition: 'Connecting an unfamiliar science/commerce idea to an everyday object.' }
      ],
      realLifeExamples: [
        'Revising Class 12 Chemistry reactions by having AI quiz one equation at a time.',
        'Breaking a 10-day pre-board schedule into balanced 45-minute study blocks.'
      ],
      whereUsed: ['Board exam revision', 'Entrance prep quizzes', 'Difficult concept breakthroughs'],
      commonMistakesOrLimitations: [
        'Asking AI to explain everything without ever trying a practice question yourself.'
      ],
      recap: 'Use AI for Active Recall quizzes, step-by-step Socratic hints, and simple analogies—after reading your textbook.'
    },
    mindMap: {
      centralTopic: 'AI for Students & Revision',
      branches: [
        { title: 'Understand Faster', subtopics: ['Everyday Analogies', 'Step-by-Step Hints', 'Jargon Translation'] },
        { title: 'Active Recall', subtopics: ['1-by-1 Quiz Mode', 'Flashcards', 'Mistake Diagnosis'] },
        { title: 'Planning & Focus', subtopics: ['7-Day Revision Plan', 'Break Big Chapters', 'Pomodoro Blocks'] },
        { title: 'Golden Rule', subtopics: ['Textbook First', 'Attempt Before Hint', 'Verify Key Formulas'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Run a complete Active Recall study session on your current school chapter.',
      steps: [
        'Pick one topic you studied this week.',
        'Write a prompt: "Quiz me with 3 multiple-choice questions on [Topic], one at a time. Wait for my answer before explaining."',
        'Review any missed concept against your textbook.'
      ],
      realLifeTask: 'Build a 5-day pre-test revision timetable dividing your toughest subject into 30-minute daily slots.'
    },
    youtubeResources: [
      ytSearch('English', 'How to Study Effectively with AI & Active Recall (Search)', 'Ali Abdaal / Study Tips', 'how to study smarter using AI active recall flashcards', 'Student-focused AI study techniques', 1),
      ytSearch('Hindi', 'AI Se Padhai Kaise Kare — Study Tips in Hindi (Search)', 'Hindi Study Motivation', 'how to use AI for exam study revision in hindi', 'Hindi study workflow guide', 2)
    ],
    quiz: [
      q('ai9_q1', 'Which AI study habit builds the strongest exam memory?', ['Re-reading AI summaries passively 5 times', 'Having AI quiz you one question at a time so you practice Active Recall', 'Skipping all practice problems', 'Memorizing without checking textbooks'], 1, 'Active Recall—forcing your brain to retrieve answers—builds much stronger memory than passive reading.'),
      q('ai9_q2', 'What is Socratic Prompting?', ['Asking AI to write your full essay', 'Asking AI to give small hints so you solve the problem yourself', 'Deleting all notes', 'Asking AI in ALL CAPS'], 1, 'Socratic guidance coaches your reasoning instead of handing over a shortcut.'),
      q('ai9_q3', 'Why should you read your textbook notes before using AI revision quizzes?', ['So you have accurate baseline facts and can spot any AI mistake', 'Because textbooks use paper', 'To fill your desk', 'No reason'], 0, 'Textbook grounding helps you catch hallucinations and connect syllabus terminology.')
    ]
  },

  ai_10: {
    contentSections: [
      {
        heading: 'Putting All AI Skills Together',
        body: 'In real college projects and careers, true AI literacy combines four skills together: 1) Clear structured Prompting (Role + Context + Task), 2) Checking output quality, 3) Fact-checking against reliable sources (no hallucinations), and 4) Responsible, private, honest use.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'AI Mastery means combining structured prompting, critical fact verification, ethical judgment, and personal thinking into one confident workflow.',
      whyImportant: 'Employers and colleges increasingly expect students who can collaborate intelligently with AI while keeping accuracy and human judgment sharp.',
      howItWorks: 'Think like a Pilot, not a Passenger: YOU steer the goal, design the prompt, audit every fact, and sign off on the final work.',
      stepByStep: [
        'Define exact task & audience clearly.',
        'Craft Role + Context + Task + Constraints prompt.',
        'Cross-check facts, numbers, and logic against real sources.',
        'Edit in your own voice with zero private data exposed.'
      ],
      keyTerms: [
        { term: 'Human-in-the-Loop', definition: 'Keeping a thinking human checking, guiding, and approving AI outputs.' },
        { term: 'Pilot Mindset', definition: 'Treating AI as an assistant while you remain the responsible decision-maker.' }
      ],
      realLifeExamples: [
        'Preparing a college science fair presentation: human decides hypothesis & experiments, AI helps outline slides & quiz prep, human verifies every number.'
      ],
      whereUsed: ['Capstone science projects', 'College seminars', 'Future workplace productivity'],
      commonMistakesOrLimitations: [
        'Becoming a passive passenger who stops double-checking AI work.'
      ],
      recap: 'Stay the Pilot: prompt clearly, verify facts strictly, protect privacy, and own your final thinking.'
    },
    mindMap: {
      centralTopic: 'Practical AI Mastery',
      branches: [
        { title: '1. Structured Prompt', subtopics: ['Role + Context', 'Clear Task', 'Format Constraints'] },
        { title: '2. Critical Audit', subtopics: ['Spot Hallucinations', 'Check Textbook Facts', 'Test Calculations'] },
        { title: '3. Ethics & Privacy', subtopics: ['No Sensitive IDs', 'Honest Attribution', 'Check Fairness'] },
        { title: '4. Pilot Mindset', subtopics: ['Human Guides Goal', 'Edit In Own Voice', 'Keep Practicing'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Complete an end-to-end "Prompt → Verify → Refine" mini study project.',
      steps: [
        'Choose an upcoming exam chapter or project topic.',
        'Write a 4-part structured prompt (Role, Context, Task, Constraints) to generate a study checklist.',
        'Verify every bullet against your syllabus textbook, fix 1 detail in your own words, and add 1 real-life example.'
      ],
      realLifeTask: 'Create a 1-page verified revision sheet combining your textbook definitions with 3 practice questions.'
    },
    youtubeResources: [
      ytSearch('English', 'AI Literacy & Critical Thinking for Students (Search)', 'TED-Ed / Google Education', 'AI literacy critical thinking human in the loop students', 'Putting prompting, verification, and ethics together', 1),
      ytSearch('Hindi', 'Complete AI Basics Recap for Students in Hindi (Search)', 'Hindi AI Learning', 'AI literacy prompt checking verification students in hindi', 'Hindi summary of responsible AI workflows', 2)
    ],
    quiz: [
      q('ai10_q1', 'What does "Human-in-the-Loop" mean?', ['Humans never touch computers', 'A human actively guides, verifies, and takes responsibility for AI outputs', 'Looping a video', 'Deleting all files'], 1, 'Keeping a human in the loop ensures accountability and catches mistakes.'),
      q('ai10_q2', 'In the Pilot Mindset, who is responsible for errors in a report assisted by AI?', ['Only the software', 'The human author who submitted it without verifying', 'The keyboard maker', 'The Wi-Fi router'], 1, 'You remain accountable for every word, formula, and citation you submit.'),
      q('ai10_q3', 'Which 3 habits together represent complete AI literacy?', ['Guessing, copying, skipping checks', 'Structured Prompting + Fact Verification + Ethical Privacy', 'Only using ALL CAPS', 'Sharing passwords'], 1, 'Prompting well, verifying rigorously, and staying ethical form the core triad.')
    ]
  },

  // ================= MODULE 3: ENGLISH COMMUNICATION =================
  eng_1: {
    contentSections: [
      {
        heading: 'The 8 Building Blocks of Every English Sentence',
        body: 'Just like brick, cement, and wiring build a house, Parts of Speech build sentences: Nouns name people/places/ideas (Riya, Hyderabad, honesty); Pronouns stand in for nouns (she, they, it); Verbs express actions or states (study, is, think); Adjectives describe nouns (bright student); Adverbs describe verbs/adjectives (speaks clearly, very fast).'
      },
      {
        heading: 'Connectors: Prepositions & Conjunctions',
        body: 'Prepositions show position or time (on the desk, at 9 AM, in India). Conjunctions join words or ideas cleanly (and, but, because, although).'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Parts of Speech are the 8 functional roles words play inside a sentence: Noun, Pronoun, Verb, Adjective, Adverb, Preposition, Conjunction, and Interjection.',
      whyImportant: 'Every grammar error—like confusing "quick" (adjective) with "quickly" (adverb)—becomes easy to spot and fix once you know word roles.',
      howItWorks: 'The exact same word can change role depending on how it works in a sentence (e.g., "study" is a Verb in "I study daily", and a Noun in "That study is helpful").',
      stepByStep: [
        'Find the Action/Being word first → that is the Verb.',
        'Ask "Who or What did it?" → Noun or Pronoun.',
        'Check describing words: describing a Noun = Adjective; describing how/when/where an action happened = Adverb.',
        'Check position/time words (in, on, at) = Prepositions; joining words (and, but, because) = Conjunctions.'
      ],
      keyTerms: [
        { term: 'Noun & Pronoun', definition: 'Naming words (college, book, courage) and replacements (he, she, it, they).' },
        { term: 'Verb', definition: 'Action or state of being (learn, write, is, became).' },
        { term: 'Adjective vs Adverb', definition: 'Adjective describes a Noun ("smart answer"); Adverb modifies a Verb/Adjective ("answered smartly").' }
      ],
      realLifeExamples: [
        '"She writes neatly in her notebook because exams start soon." → Pronoun (She), Verb (writes), Adverb (neatly), Preposition (in), Noun (notebook), Conjunction (because).'
      ],
      whereUsed: ['Error spotting in competitive exams', 'Clear essay writing', 'Confident spoken English'],
      commonMistakesOrLimitations: [
        'Saying "He ran quick" instead of "He ran quickly" (using an adjective where an adverb is needed).',
        'Confusing "in / on / at" for time and place.'
      ],
      recap: 'Find the Verb first, match Nouns/Pronouns, separate Adjectives (describe nouns) from Adverbs (describe actions), and link smoothly with Prepositions & Conjunctions.'
    },
    mindMap: {
      centralTopic: '8 Parts of Speech',
      branches: [
        { title: 'Core Actors', subtopics: ['Noun (Person/Place/Thing)', 'Pronoun (He/She/They)', 'Verb (Action/State)'] },
        { title: 'Describers', subtopics: ['Adjective (Describes Noun)', 'Adverb (How/When/Where)'] },
        { title: 'Connectors', subtopics: ['Preposition (in/on/at/by)', 'Conjunction (and/but/because)'] },
        { title: 'Expression', subtopics: ['Interjection (Wow!/Oh!)', 'Role Depends on Sentence'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Tag parts of speech accurately in everyday sentences.',
      steps: [
        'Write 3 sentences describing your morning routine.',
        'Underline every Verb once and circle every Noun twice.',
        'Add 1 Adverb (e.g., "carefully", "early") and 1 Conjunction ("because", "so") to upgrade one sentence.'
      ],
      realLifeTask: 'Correct this common error aloud: "She explained the topic clear" → "She explained the topic clearly."'
    },
    youtubeResources: [
      ytSearch('English', '8 Parts of Speech Explained Simply (Search)', 'EnglishClass101 / BBC Learning English', '8 parts of speech English grammar easy examples beginners', 'Clear examples of all 8 parts of speech', 1),
      ytSearch('Hindi', 'Parts of Speech in English Grammar (Hindi Search)', 'Hindi English Grammar', 'parts of speech noun verb adjective adverb explained in hindi', 'Beginner grammar guide in Hindi', 2)
    ],
    quiz: [
      q('eng1_q1', 'In "Rahul spoke confidently during the seminar", what part of speech is "confidently"?', ['Noun', 'Adjective', 'Adverb', 'Preposition'], 2, '"Confidently" describes HOW Rahul spoke (modifying the verb "spoke"), so it is an Adverb.'),
      q('eng1_q2', 'Which word is a Conjunction joining two ideas in: "I revised early because the exam starts at 9 AM"?', ['revised', 'early', 'because', 'exam'], 2, '"Because" connects the main action to its reason.'),
      q('eng1_q3', 'Choose the grammatically correct sentence:', ['She writes very neat.', 'She writes very neatly.', 'She neatly is write.', 'She write neatly.'], 1, '"Neatly" (adverb) properly modifies the verb "writes" with third-person singular "-s".')
    ]
  },

  eng_2: {
    contentSections: [
      {
        heading: 'Three Time Zones: Past, Present, Future',
        body: 'English tenses tell your listener WHEN an action happens and whether it is a daily habit (Simple), happening right now (Continuous: -ing), or completed with a result (Perfect: has/have/had + V3).'
      },
      {
        heading: 'Fixing the #1 Spoken English Mistake',
        body: 'Many learners say "Yesterday I go to college" or "He don’t know." In Past Simple, use V2 ("Yesterday I went"). In Present Simple with he/she/it, use "does not" ("He doesn’t know").'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Tenses are verb patterns showing time (Present, Past, Future) and aspect (Simple habit, Continuous ongoing, Perfect completed).',
      whyImportant: 'Mixing up tenses confuses listeners about whether something already happened, happens daily, or will happen tomorrow.',
      howItWorks: 'Match time markers cleanly: "every day" → Present Simple; "right now" → Present Continuous; "yesterday/last week" → Past Simple (V2); "tomorrow" → Future (will/going to).',
      stepByStep: [
        'Spot the time clue ("daily", "now", "yesterday", "already", "tomorrow").',
        'Pick Simple (habit/fact), Continuous (am/is/are + -ing), or Perfect (has/have + V3).',
        'Check Subject-Verb Agreement: I/You/We/They take "do/have/go"; He/She/It takes "does/has/goes".'
      ],
      keyTerms: [
        { term: 'Present Simple', definition: 'Habits, routines, and universal facts ("She studies at 6 AM").' },
        { term: 'Present Continuous', definition: 'Actions happening right now ("I am reading notes").' },
        { term: 'Past Simple & Present Perfect', definition: 'Past finished at a specific time ("I visited yesterday") vs past linked to now ("I have finished my work").' }
      ],
      realLifeExamples: [
        'Interview answer: "I completed my Class 12 last year (Past), I am currently learning Python (Present Continuous), and I will pursue engineering (Future)."'
      ],
      whereUsed: ['Self-introductions & interviews', 'Email & essay writing', 'Daily conversation'],
      commonMistakesOrLimitations: [
        'Saying "Did you went?" — after "Did", ALWAYS use base verb V1: "Did you go?"'
      ],
      recap: 'Match time words to the right tense, pair he/she/it with does/has/-s, and keep base verb V1 after "did".'
    },
    mindMap: {
      centralTopic: 'Mastering English Tenses',
      branches: [
        { title: 'Present Forms', subtopics: ['Simple (Daily Habit)', 'Continuous (Right Now)', 'Perfect (Has/Have + V3)'] },
        { title: 'Past Forms', subtopics: ['Simple (Yesterday + V2)', 'Did + Base Verb V1!', 'Continuous (Was/Were -ing)'] },
        { title: 'Future Forms', subtopics: ['Will + Base Verb', 'Going To (Planned)', 'Tomorrow / Next Week'] },
        { title: 'Common Fixes', subtopics: ['He/She + Does/Has', 'No "Yesterday I Go"', 'Check Time Words'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Practice switching one core verb smoothly across Past, Present, and Future.',
      steps: [
        'Take the action "practice English" and say 3 clean sentences aloud: Past ("Yesterday I practiced..."), Present Continuous ("Right now I am practicing..."), Future ("Tomorrow I will practice...").',
        'Fix the error in: "Did she submitted the form yesterday?"'
      ],
      realLifeTask: 'Record yourself telling your 3-line timeline: past school year, current study goal, and future plan.'
    },
    youtubeResources: [
      ytSearch('English', 'All English Tenses Made Simple (BBC Learning English Search)', 'BBC Learning English', 'English tenses explained simply present past future BBC Learning English', 'Clear timeline diagrams for all main tenses', 1),
      ytSearch('Hindi', 'English Tenses Explained in Hindi (Search)', 'Hindi English Speaking', 'English tenses chart present past future explained in hindi', 'Easy tense rules in Hindi', 2)
    ],
    quiz: [
      q('eng2_q1', 'Choose the correct question in Past Simple:', ['Did you went to lab yesterday?', 'Did you go to lab yesterday?', 'Does you went yesterday?', 'Did you going yesterday?'], 1, 'After "Did", always use the base verb ("go"), never the past form ("went").'),
      q('eng2_q2', 'Which sentence correctly uses Present Continuous for an action happening right now?', ['She writes an email now.', 'She is writing an email right now.', 'She was write now.', 'She has writing now.'], 1, 'Present Continuous uses is/am/are + verb-ing.'),
      q('eng2_q3', 'Fill in the blank: "My brother _____ not like waking up late."', ['do', 'does', 'are', 'were'], 1, 'Singular third-person subject ("My brother" = he) takes "does".')
    ]
  },

  eng_3: {
    contentSections: [
      {
        heading: 'Upgrading Everyday Words to Academic & Workplace Clarity',
        body: 'You do not need giant confusing dictionary words to sound smart—you just need accurate everyday and academic verbs. Replace vague words like "did / got / good" with crisp options: "analyzed", "achieved", "effective", "collaborated", "clarified".'
      },
      {
        heading: 'Learning Words in Context (Not Isolated Lists)',
        body: 'Memorizing 50 isolated words fades in a week. Learn 3 useful words inside full example sentences you actually plan to speak or write this week.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Vocabulary enhancement is building a practical bank of everyday, academic, and workplace words learned inside real example sentences.',
      whyImportant: 'Strong precise words improve essay marks, help you express ideas clearly in interviews, and make textbook reading much faster.',
      howItWorks: 'Learn words by Collocations (natural word pairs like "make a decision", "attend a lecture", "achieve a goal") rather than translating word-for-word.',
      stepByStep: [
        'Read 10 minutes daily (articles, stories, textbook intros) and note 3 new words.',
        'Check meaning + pronunciation + 1 sample sentence.',
        'Write your OWN sentence about your school/college life using that word today.'
      ],
      keyTerms: [
        { term: 'Academic Verbs', definition: 'Precise action words like Analyze, Evaluate, Compare, Illustrate, Summarize.' },
        { term: 'Collocation', definition: 'Words that naturally go together ("conduct an experiment", NOT "do an experiment").' },
        { term: 'Context Clues', definition: 'Guessing an unfamiliar word’s meaning from surrounding sentence clues.' }
      ],
      realLifeExamples: [
        'Instead of "The project was very good", write "The project demonstrated practical problem-solving."'
      ],
      whereUsed: ['Board & competitive exam essays', 'Viva explanations', 'Resume bullet points'],
      commonMistakesOrLimitations: [
        'Using overly complex obscure words wrongly just to sound fancy—clarity always beats complexity.'
      ],
      recap: 'Learn 3 useful words inside full sentences, master natural word pairs (collocations), and prioritize clarity over showing off.'
    },
    mindMap: {
      centralTopic: 'Vocabulary & Word Power',
      branches: [
        { title: 'Academic Verbs', subtopics: ['Analyze & Evaluate', 'Compare & Illustrate', 'Demonstrate'] },
        { title: 'Natural Collocations', subtopics: ['Make a Decision', 'Conduct Research', 'Achieve a Milestone'] },
        { title: 'Context Learning', subtopics: ['Read 10 Mins Daily', 'Write Own Sentence', 'Use Word Aloud'] },
        { title: 'Common Traps', subtopics: ['Skip Word-for-Word Translating', 'Clarity Over Fancy Jargon'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Upgrade 3 everyday sentences using precise academic verbs and collocations.',
      steps: [
        'Take: "I did a study on solar energy and got good results."',
        'Upgrade it using "conducted" and "encouraging/reliable".',
        'Write 2 original sentences using "Analyze" and "Collaborate".'
      ],
      realLifeTask: 'Start a 3-words-a-day note on your phone with Word + Meaning + Your Own Sentence.'
    },
    youtubeResources: [
      ytSearch('English', 'Academic & Workplace Vocabulary Builder (Search)', 'mmmEnglish / BBC Learning English', 'useful everyday academic English vocabulary collocations beginners', 'Natural phrasing and academic word upgrades', 1),
      ytSearch('Hindi', 'Daily Use English Vocabulary & Sentences (Hindi Search)', 'Hindi Spoken English', 'daily use English vocabulary with Hindi meaning sentences', 'Practical bilingual vocabulary builder', 2)
    ],
    quiz: [
      q('eng3_q1', 'Which verb sounds most natural in an academic report: "Our team _____ a survey of 50 students"?', ['did cooked', 'conducted', 'exploded', 'brought'], 1, '"Conduct a survey / research" is the standard natural English collocation.'),
      q('eng3_q2', 'What is the smartest way to remember new English vocabulary permanently?', ['Read a dictionary list of 100 random words silently once', 'Learn 3 words inside real sentences and use them yourself', 'Avoid reading', 'Copy spelling without meaning'], 1, 'Contextual sentence usage cements memory far better than rote lists.'),
      q('eng3_q3', 'In exam writing, "Analyze the graph" asks you to:', ['Color the paper', 'Break down trends and explain relationships carefully', 'Erase the axes', 'Write only one word'], 1, 'Analyze means examining components and explaining patterns systematically.')
    ]
  },

  eng_4: {
    contentSections: [
      {
        heading: 'The 60-Second Self-Introduction Formula',
        body: 'Whenever a teacher, interviewer, or new group asks "Tell me about yourself", stay calm using a 4-part structure: 1) Greeting + Name, 2) Current Education/Stream, 3) Key Strengths & Interests, 4) Short Future Goal. Example: "Hello, I am Aarav, currently studying Class 12 MPC in Hyderabad. I enjoy solving math puzzles and building simple spreadsheets, and I aim to pursue Computer Science."'
      },
      {
        heading: 'Overcoming Speaking Hesitation',
        body: 'Pause calmly for half a second instead of filling silence with "uhhh / like". Speaking 10% slower actually makes your pronunciation clearer and sounds confident.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Spoken fluency is expressing your thoughts steadily, clearly, and politely in everyday conversations, classrooms, and self-introductions.',
      whyImportant: 'Fluency builds confidence in oral vivas, group discussions, scholarship interviews, and making friends at college.',
      howItWorks: 'Fluency comes from speaking short simple sentences aloud regularly—not waiting until your grammar is 100% perfect in your head.',
      stepByStep: [
        'Prepare a 4-sentence Self-Introduction and practice it aloud 3 times.',
        'Think in short 6–10 word sentences instead of long complicated clauses.',
        'Slow down slightly on tricky words and finish word endings cleanly.',
        'Use polite phrases: "Excuse me, could you repeat that?", "In my opinion...".'
      ],
      keyTerms: [
        { term: 'Articulation', definition: 'Pronouncing words clearly without mumbling syllables.' },
        { term: 'Pacing & Pausing', definition: 'Steady speaking speed with calm short pauses between ideas.' },
        { term: 'Polite Starters', definition: 'Respectful openers like "Could you clarify...", "I would like to add...".' }
      ],
      realLifeExamples: [
        'Introducing yourself cleanly on Day 1 of college orientation or a summer camp.'
      ],
      whereUsed: ['College vivas & seminars', 'Campus interviews', 'Daily peer conversations'],
      commonMistakesOrLimitations: [
        'Saying "Myself Rohan" — correct English is "I am Rohan" or "My name is Rohan."',
        'Rushing too fast out of nervousness.'
      ],
      recap: 'Use Name → Study Stream → Interest → Goal for introductions, speak in short sentences, and pause calmly instead of rushing.'
    },
    mindMap: {
      centralTopic: 'Speaking & Self-Introductions',
      branches: [
        { title: '4-Step Intro', subtopics: ['Greeting + Name', 'Class / Stream', 'Strength / Interest', 'Future Goal'] },
        { title: 'Clear Delivery', subtopics: ['Short Clear Sentences', 'Calm Pacing', 'Clear Endings'] },
        { title: 'Daily Practice', subtopics: ['Mirror / Voice Note', 'AI English Coach', 'Polite Questioning'] },
        { title: 'Avoid Traps', subtopics: ['No "Myself [Name]"', 'Pause Instead of "Uhh"', 'Don’t Fear Small Mistakes'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Deliver a smooth, natural 45-second self-introduction aloud.',
      steps: [
        'Write down 4 short lines using: Greeting + Name, Education Stream, 1 Interest, 1 Goal.',
        'Speak it aloud twice at a calm, steady pace (use the AI English Coach tab below if you want interactive practice!).',
        'Replace "Myself [Name]" with "Hello, I am [Name]".'
      ],
      realLifeTask: 'Practice asking 2 polite classroom questions aloud: "Excuse me, could you please explain that example again?"'
    },
    youtubeResources: [
      ytSearch('English', 'How to Introduce Yourself & Speak Confidently (Search)', 'BBC Learning English / Speak English', 'how to introduce yourself confidently spoken English students', 'Natural self-introduction phrasing and confidence tips', 1),
      ytSearch('Hindi', 'Spoken English Self Introduction in Hindi (Search)', 'Hindi Spoken English', 'self introduction in English with Hindi explanation students', 'Bilingual confidence-building speaking tips', 2)
    ],
    quiz: [
      q('eng4_q1', 'Which opening line is grammatically natural when introducing yourself?', ['Myself Priya from Pune.', 'Hello, my name is Priya, and I am a Class 12 student.', 'I myself Priya.', 'Me name Priya.'], 1, '"My name is..." or "I am..." is standard; avoid "Myself [Name]".'),
      q('eng4_q2', 'If you feel nervous while speaking English in front of class, what helps most immediately?', ['Speaking twice as fast', 'Slowing down slightly and using short clear sentences', 'Whispering silently', 'Memorizing a 5-page script'], 1, 'Calm pacing and short sentences improve clarity immediately.'),
      q('eng4_q3', 'Which phrase politely asks a teacher to clarify a point?', ['Tell again.', 'Excuse me, could you please explain that point once more?', 'You spoke too fast!', 'What?'], 1, 'Using "Excuse me, could you please..." sounds respectful and confident.')
    ]
  },

  eng_5: {
    contentSections: [
      {
        heading: 'Hearing vs Active Listening',
        body: 'Hearing is passive sound hitting your ears; Active Listening means focusing on the speaker’s main idea, listening for signal words ("However...", "Most importantly...", "First..."), and checking your understanding without interrupting.'
      },
      {
        heading: 'How to Understand Fast Speakers',
        body: 'Focus on stressed content words (nouns, verbs, numbers) rather than panicking over every tiny filler word. When watching English videos, start with English subtitles ON for 10 minutes daily, then gradually try subtitles OFF.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Listening comprehension is actively understanding spoken instructions, lectures, accents, and main ideas in real time.',
      whyImportant: 'Strong listening helps you follow fast classroom lectures, understand interview questions accurately, and pick up natural pronunciation automatically.',
      howItWorks: 'Your brain recognizes spoken keywords, uses context clues to bridge missed words, and tracks tone/signal phrases ("on the other hand", "in summary").',
      stepByStep: [
        'Listen for the big picture first (What is the main topic?), then catch supporting details.',
        'Watch for transition cues: "First", "For example", "Remember this".',
        'Practice 10 minutes daily with slow-to-normal podcasts or educational videos using English subtitles.',
        'Summarize 3 takeaways after listening.'
      ],
      keyTerms: [
        { term: 'Active Listening', definition: 'Focused listening aimed at understanding intent, main ideas, and key details.' },
        { term: 'Signal Words', definition: 'Spoken clues like "However", "Finally", "For example" guiding the structure.' },
        { term: 'Subtitle Stepping', definition: 'Watching English audio with English subtitles first to link spelling with sound.' }
      ],
      realLifeExamples: [
        'Catching exact exam room timings and instructions from an announcement.',
        'Hearing an interviewer’s question clearly so your answer stays directly on topic.'
      ],
      whereUsed: ['Classroom lectures', 'Audio announcements', 'Group discussions & interviews'],
      commonMistakesOrLimitations: [
        'Stopping completely to translate 1 unknown word in your head while the speaker keeps talking for the next 30 seconds.'
      ],
      recap: 'Listen for main ideas + signal cues, train daily with English subtitles, and never freeze on a single missed word.'
    },
    mindMap: {
      centralTopic: 'Listening Comprehension',
      branches: [
        { title: 'Active Focus', subtopics: ['Catch Main Idea First', 'Spot Signal Words', 'Don’t Interrupt'] },
        { title: 'Handling Fast Audio', subtopics: ['Catch Stressed Keywords', 'Keep Flowing', 'Ask Politely to Repeat'] },
        { title: 'Daily Training', subtopics: ['10 Mins Educational Audio', 'English Subtitles Method', '3-Bullet Summary'] },
        { title: 'Real Benefits', subtopics: ['Follow Lectures', 'Accurate Interview Replies', 'Natural Pronunciation'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Train active listening and key-idea extraction from a short audio clip.',
      steps: [
        'Play a 3-minute English educational video at 1.0x speed.',
        'Listen once WITHOUT pausing and write down the main topic + 3 facts you caught.',
        'Replay with captions ON to verify what you caught or missed.'
      ],
      realLifeTask: 'During your next class lecture, write down 3 "signal phrases" your teacher uses (e.g., "Notice that...", "Therefore...").'
    },
    youtubeResources: [
      ytSearch('English', 'English Listening Practice for Beginners (Search)', 'EnglishClass101 / BBC Learning English', 'English listening comprehension practice daily conversation beginners', 'Structured listening exercises with clear pace', 1),
      ytSearch('Hindi', 'How to Understand Spoken English Easily (Hindi Search)', 'Hindi English Guide', 'how to improve English listening comprehension tips in hindi', 'Practical listening training tips in Hindi', 2)
    ],
    quiz: [
      q('eng5_q1', 'If you miss ONE unfamiliar word while listening to a speaker, what is the smartest response?', ['Stop listening completely to look it up', 'Keep listening and use the surrounding context to catch the main idea', 'Walk out of the room', 'Panic'], 1, 'Staying tuned to the rest of the sentence usually reveals the overall meaning naturally.'),
      q('eng5_q2', 'Why does watching English videos with ENGLISH (not native) subtitles improve listening faster?', ['It trains your ear and eye to match English spoken sounds to spelling simultaneously', 'It disables audio', 'It translates to math', 'It shortens the video'], 0, 'Same-language subtitles bridge spoken pronunciation with written vocabulary.'),
      q('eng5_q3', 'Phrases like "However", "In conclusion", and "For instance" are called:', ['Errors', 'Signal / Transition Words', 'Nouns', 'Passwords'], 1, 'Signal words tell listeners whether an example, contrast, or summary is coming next.')
    ]
  },

  eng_6: {
    contentSections: [
      {
        heading: 'Skimming vs Scanning vs Deep Reading',
        body: 'Do not read every document at the exact same speed! Use SKIMMING (reading titles, first sentences, and headings in 30 seconds) to grasp the big picture; SCANNING (eyes darting for a date, number, or keyword) to find one fact fast; and DEEP READING when solving exam passages.'
      },
      {
        heading: 'Finding the Main Idea & Context Clues',
        body: 'In almost every informational paragraph, the very first sentence (Topic Sentence) states the central point, while the next sentences supply proof or examples.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Reading comprehension is quickly extracting the main argument, supporting evidence, and inferred meaning from articles, textbooks, and exam passages.',
      whyImportant: 'Saves crucial minutes in board comprehension passages, entrance tests (CUET, CAT, CLAT), and long college reading.',
      howItWorks: 'Skim structure first → read questions carefully → scan for exact paragraph evidence → verify unfamiliar words via surrounding clues.',
      stepByStep: [
        'Skim the title and first sentence of each paragraph in 30 seconds.',
        'Identify the Topic Sentence (main claim) of the paragraph.',
        'Scan for names, dates, numbers, and contrast words ("but", "however").',
        'Guess new words using surrounding contrast/example clues before checking a dictionary.'
      ],
      keyTerms: [
        { term: 'Skimming', definition: 'Fast overview reading to understand the general topic and flow.' },
        { term: 'Scanning', definition: 'Quickly searching text to locate a specific date, figure, or keyword.' },
        { term: 'Topic Sentence', definition: 'Core sentence (often first) summarizing a paragraph’s main idea.' }
      ],
      realLifeExamples: [
        'Scanning an exam hall-ticket notice for your reporting time vs deep-reading exam rules.'
      ],
      whereUsed: ['Board & entrance reading passages', 'Textbook chapter previews', 'Evaluating news articles'],
      commonMistakesOrLimitations: [
        'Reading a long passage 3 times slowly before even looking at the comprehension questions.'
      ],
      recap: 'Skim for big structure, Scan for exact keywords, spot the Topic Sentence, and use context clues for new words.'
    },
    mindMap: {
      centralTopic: 'Reading Comprehension',
      branches: [
        { title: '3 Reading Speeds', subtopics: ['Skim (Big Idea)', 'Scan (Exact Keyword)', 'Deep Read (Full Proof)'] },
        { title: 'Paragraph Structure', subtopics: ['Topic Sentence (Main Claim)', 'Supporting Examples', 'Concluding Link'] },
        { title: 'Context Clues', subtopics: ['Definition Clues', 'Contrast ("Although/But")', 'Example Hints'] },
        { title: 'Exam Strategy', subtopics: ['Preview Questions First', 'Stick to Passage Facts'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Practice Skimming + Scanning on a real short article.',
      steps: [
        'Open any 3-paragraph news or science article.',
        'Spend only 25 seconds skimming headings + first lines, then state the main topic in 1 sentence.',
        'Scan quickly to circle every number, date, or city mentioned.'
      ],
      realLifeTask: 'Before reading your next textbook chapter, skim all bold headings and summary bullets for 2 minutes first.'
    },
    youtubeResources: [
      ytSearch('English', 'Skimming, Scanning & Reading Comprehension Tips (Search)', 'BBC Learning English / Academic Reading', 'skimming and scanning reading comprehension strategies students', 'How to read passages faster and more accurately', 1),
      ytSearch('Hindi', 'Reading Comprehension Tricks in Hindi (Search)', 'Hindi Exam Prep', 'reading comprehension skimming scanning tricks in hindi', 'Hindi guide to solving unseen passages', 2)
    ],
    quiz: [
      q('eng6_q1', 'Looking rapidly down a bus timetable just to find the "7:30 AM" route is an example of:', ['Skimming', 'Scanning', 'Memorizing', 'Proofreading'], 1, 'Scanning searches rapidly for a single specific piece of data like a time or name.'),
      q('eng6_q2', 'Where is the main idea (Topic Sentence) of an informational paragraph most commonly found?', ['Hidden in footnotes', 'Often the first sentence of the paragraph', 'Only in the title', 'Nowhere'], 1, 'Clear academic paragraphs usually lead with their topic sentence first.'),
      q('eng6_q3', 'When answering a comprehension MCQ, you should base your choice on:', ['Your personal guess even if it contradicts the text', 'Evidence explicitly stated or implied in the passage', 'Longest option always', 'Option A always'], 1, 'Stick faithfully to what the passage actually states or supports.')
    ]
  },

  eng_7: {
    contentSections: [
      {
        heading: 'The Burger / TEE Paragraph Formula',
        body: 'Strong paragraphs never ramble randomly. Follow T-E-E: Topic sentence (1 clear point), Evidence/Explanation (why it matters + 1 concrete example), Ending/Link (tie back neatly). Keep sentences clear and active instead of overstuffed.'
      },
      {
        heading: 'Formal Letters, Applications & Leave Notes',
        body: 'Always include clean spacing between Greeting, Body, and Closing, state your exact dates/request upfront in line 1, and proofread spelling and punctuation before submitting.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Structured writing organizes clear sentences into coherent paragraphs, formal emails, letters, and college applications that readers understand on the first read.',
      whyImportant: 'Clean writing earns higher essay and project grades and builds credibility with teachers, scholarship reviewers, and recruiters.',
      howItWorks: 'One idea per paragraph, logical transition words ("First", "Therefore", "In contrast"), and crisp active sentences.',
      stepByStep: [
        'Brainstorm 3 key points BEFORE typing a paragraph.',
        'Write a clear Topic Sentence stating the main point.',
        'Add 2–3 supporting explanation/example sentences.',
        'Proofread aloud once to catch missing words, run-on commas, and spelling.'
      ],
      keyTerms: [
        { term: 'Topic Sentence', definition: 'Opening sentence introducing what the entire paragraph discusses.' },
        { term: 'Coherence', definition: 'Smooth logical flow connecting ideas using transitions like "Therefore" and "Additionally".' },
        { term: 'Proofreading', definition: 'Final check for grammar, punctuation, capitals, and missing attachments.' }
      ],
      realLifeExamples: [
        'Writing a concise 1-paragraph statement of purpose for a school science club or scholarship.'
      ],
      whereUsed: ['Exam essays & answers', 'Leave applications & formal emails', 'Lab & project reports'],
      commonMistakesOrLimitations: [
        'Writing a 12-line run-on paragraph with zero full stops or topic breaks.'
      ],
      recap: 'One main point per paragraph (Topic + Evidence + Example), short active sentences, and quick aloud proofreading.'
    },
    mindMap: {
      centralTopic: 'Writing Paragraphs & Letters',
      branches: [
        { title: 'TEE Paragraph', subtopics: ['Topic Sentence', 'Explain + Example', 'Ending / Transition'] },
        { title: 'Formal Applications', subtopics: ['Subject & Date', 'Polite Salutation', 'Exact Request Line 1'] },
        { title: 'Clarity Habits', subtopics: ['15–20 Word Sentences', 'Transition Words', 'Active Voice'] },
        { title: 'Final Polish', subtopics: ['Read Aloud Check', 'Fix Punctuation', 'Check Tone'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Write a crisp, well-structured 5-sentence paragraph using the TEE formula.',
      steps: [
        'Topic: "Why Daily Physical Exercise Helps Students Study Better."',
        'Line 1: Clear Topic Sentence. Lines 2–3: Explanation + 1 concrete example. Line 4–5: Concluding takeaway.',
        'Read your paragraph aloud to verify smooth punctuation.'
      ],
      realLifeTask: 'Draft a clean formal leave letter or internship inquiry under 120 words.'
    },
    youtubeResources: [
      ytSearch('English', 'How to Write Clear Paragraphs & Formal Letters (Search)', 'English with Lucy / Academic Writing', 'how to write clear paragraph topic sentence formal letter beginners', 'Paragraph structure and formal clarity tips', 1),
      ytSearch('Hindi', 'Paragraph & Formal Letter Writing Tips in Hindi (Search)', 'Hindi English Writing', 'paragraph writing formal letter application format in hindi', 'Hindi guide to clean structured writing', 2)
    ],
    quiz: [
      q('eng7_q1', 'How many main central ideas should ONE standard academic paragraph focus on?', ['Five unrelated topics', 'One clear central idea', 'Zero ideas', 'Ten random jokes'], 1, 'Keeping one main idea per paragraph makes essays organized and easy to read.'),
      q('eng7_q2', 'Which transition word cleanly introduces a logical result?', ['However', 'Therefore', 'Meanwhile', 'Despite'], 1, '"Therefore" signals a consequence or logical conclusion.'),
      q('eng7_q3', 'Why does reading your draft aloud help before submitting?', ['It catches missing words, awkward pauses, and run-on sentences instantly', 'It turns text into PDF', 'It adds colors', 'It deletes paragraphs'], 0, 'Your ear notices clunky phrasing and missing punctuation faster than silent skimming.')
    ]
  },

  eng_8: {
    contentSections: [
      {
        heading: 'Structuring Any Talk: Hook → 3 Points → Takeaway',
        body: 'Great speakers never dump random facts. Open with a question or surprising fact (Hook), cover 2–3 clear points with examples (Body), and end with one memorable closing sentence (Takeaway).'
      },
      {
        heading: 'The 6×6 Slide Rule & Stage Confidence',
        body: 'Never paste walls of tiny paragraph text onto PowerPoint slides—your audience ends up reading instead of listening! Keep slides visual using the 6×6 rule (max ~6 bullets, ~6 words each), stand upright, make gentle eye contact, and breathe steadily.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Presentation skills combine clear talk structure, clean uncluttered slides, vocal projection, and calm body language to engage an audience.',
      whyImportant: 'Class seminars, science fairs, project vivas, and team meetings all reward students who explain ideas clearly.',
      howItWorks: 'Slides act as visual billboards supporting your voice—NOT as a reading script. Rehearsing the first 30 seconds aloud removes most stage nervousness.',
      stepByStep: [
        'Plan Hook (15 sec) → 3 Key Points (2 min) → Clear Takeaway (15 sec).',
        'Design clean slides with large fonts (24pt+), high contrast, and max 6 words per bullet.',
        'Rehearse standing up twice with a timer.',
        'Make friendly eye contact across left, center, and right sides of the room.'
      ],
      keyTerms: [
        { term: '6×6 Slide Rule', definition: 'Maximum 6 bullets per slide, max 6 words per bullet so slides stay clean.' },
        { term: 'Hook', definition: 'Engaging opening question, story, or fact grabbing audience attention.' },
        { term: 'Signposting', definition: 'Guiding listeners aloud ("First...", "Turning to my second point...").' }
      ],
      realLifeExamples: [
        'A 3-minute college seminar where the slide shows 1 big diagram while you explain the logic clearly.'
      ],
      whereUsed: ['College seminars & project vivas', 'Debates & elocution', 'Team pitches'],
      commonMistakesOrLimitations: [
        'Turning your back to the audience to read tiny full paragraphs word-for-word off the projector.'
      ],
      recap: 'Use Hook → 3 Points → Takeaway, keep slides uncluttered (6×6 rule), and speak to the audience rather than reading slides.'
    },
    mindMap: {
      centralTopic: 'Presentation & Public Speaking',
      branches: [
        { title: 'Talk Structure', subtopics: ['Strong Opening Hook', '3 Organized Points', 'Memorable Takeaway'] },
        { title: 'Clean Slides (6×6)', subtopics: ['Max 6 Bullets/Slide', '24pt+ Readable Font', 'Visuals Over Walls of Text'] },
        { title: 'Body & Voice', subtopics: ['Eye Contact Across Room', 'Steady Vocal Volume', 'Calm Pauses'] },
        { title: 'Overcome Fear', subtopics: ['Rehearse First 30 Sec', 'Deep Breath Before Start', 'Focus on Helping Audience'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Outline a clean 90-second seminar talk with 3 uncluttered slides.',
      steps: [
        'Pick a topic (e.g., "How Solar Panels Work" or "Safe Digital Payments").',
        'Write a 1-sentence Hook, 3 concise bullet headings (under 6 words each), and 1 closing line.',
        'Practice delivering it standing up in under 90 seconds without reading word-for-word.'
      ],
      realLifeTask: 'Fix a crowded slide by cutting a 60-word paragraph down to 4 crisp 5-word bullets.'
    },
    youtubeResources: [
      ytSearch('English', 'Public Speaking & Presentation Tips for Students (Search)', 'TED / Communication Coaches', 'public speaking presentation tips 6x6 rule overcome stage fright students', 'Practical confidence and slide tips', 1),
      ytSearch('Hindi', 'Presentation & Stage Fear Tips in Hindi (Search)', 'Hindi Public Speaking', 'public speaking presentation skills stage fear tips in hindi', 'Hindi tips for confident seminars', 2)
    ],
    quiz: [
      q('eng8_q1', 'What does the 6×6 rule recommend for presentation slides?', ['6 hours of speaking', 'Max ~6 bullets per slide and ~6 words per bullet', '6 different neon colors', 'Font size 6pt'], 1, 'Concise bullets keep the audience listening to you rather than reading dense paragraphs.'),
      q('eng8_q2', 'Why should you avoid turning around and reading paragraphs off the projector?', ['It breaks eye contact and bores listeners', 'Projectors overheat', 'Slides disappear', 'Batteries drain'], 0, 'Facing your audience and summarizing points naturally keeps engagement high.'),
      q('eng8_q3', 'What is the main purpose of an opening "Hook"?', ['To apologize for being nervous', 'To capture curiosity and introduce why the topic matters', 'To read your roll number for 2 minutes', 'To skip the topic'], 1, 'A relatable question or surprising fact grabs attention immediately.')
    ]
  },

  eng_9: {
    contentSections: [
      {
        heading: 'Mastering Core Interview Questions (STAR Method)',
        body: 'Interviews test three simple things: Can you explain your learning clearly? Are you honest and eager to learn? Do you stay polite under pressure? For teamwork or problem-solving questions, use STAR: Situation → Task → Action → Result.'
      },
      {
        heading: 'Handling Questions You Don’t Know',
        body: 'Never bluff or invent fake facts in a viva or job interview! Saying "I am not certain of that exact figure right now, but here is how I understand the core concept..." earns far more respect than guessing wildly.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'Interview fundamentals prepare you to answer academic viva, college admission, and internship questions calmly, honestly, and clearly.',
      whyImportant: 'Strong marks get you into the interview room—clear communication, preparation, and professional etiquette earn the final seat or offer.',
      howItWorks: 'Interviewers listen for clarity of thought, concrete examples from real projects/studies, and respectful listening rather than memorized robotic scripts.',
      stepByStep: [
        'Prepare concise answers for: "Tell me about yourself", "Why this field/course?", and "Describe 1 project/challenge you solved."',
        'Structure story answers with STAR (Situation, Task, Action, Result).',
        'Dress neatly, arrive 10 minutes early (or test mic/camera early online), and greet politely.',
        'End with 1 thoughtful question ("What skills help a newcomer succeed here?").'
      ],
      keyTerms: [
        { term: 'STAR Method', definition: 'Situation, Task, Action, Result—clear 4-part story format for behavioral questions.' },
        { term: 'Professional Etiquette', definition: 'Polite greetings, active listening, neat presentation, and honest answers.' }
      ],
      realLifeExamples: [
        'Explaining a school science fair model using STAR: problem faced, team setup, what YOU built, and what worked.'
      ],
      whereUsed: ['College admission interviews', 'Internship & placement drives', 'Board practical vivas'],
      commonMistakesOrLimitations: [
        'Bluffing on unknown technical facts instead of admitting honestly and reasoning logically.',
        'Giving vague 1-word answers ("Good", "Nothing") without concrete examples.'
      ],
      recap: 'Prepare key stories with STAR, answer honestly without bluffing, listen carefully, and show genuine curiosity.'
    },
    mindMap: {
      centralTopic: 'Interview Fundamentals',
      branches: [
        { title: 'Core Questions', subtopics: ['Tell Me About Yourself', 'Strengths + Example', 'Why This Course/Role'] },
        { title: 'STAR Storytelling', subtopics: ['Situation (Context)', 'Task (Goal)', 'Action (What You Did)', 'Result (Outcome)'] },
        { title: 'Etiquette & Poise', subtopics: ['Punctual & Neat', 'Listen Full Question', 'Thank Interviewers'] },
        { title: 'Honesty Rule', subtopics: ['Never Bluff Facts', 'Show How You Learn', 'Ask 1 Smart Question'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Write and rehearse one real STAR example from your academic or extracurricular life.',
      steps: [
        'Think of 1 time you solved a study challenge, led a group activity, or met a tight deadline.',
        'Write 1 line each for Situation, Task, Action (focus on what YOU did), and Result.',
        'Practice saying it smoothly in under 45 seconds.'
      ],
      realLifeTask: 'Prepare 2 polite closing questions you could ask at the end of a college or scholarship interview.'
    },
    youtubeResources: [
      ytSearch('English', 'Interview Tips & STAR Method for Beginners (Search)', 'Indeed / CareerVidz', 'job interview tips tell me about yourself STAR method students beginners', 'Clear starter interview coaching', 1),
      ytSearch('Hindi', 'Interview Preparation Tips in Hindi (Search)', 'Hindi Career Prep', 'interview tips tell me about yourself freshers students in hindi', 'Hindi interview guidance', 2)
    ],
    quiz: [
      q('eng9_q1', 'In the STAR interview method, what does "A" stand for?', ['Apology', 'Action (specific steps YOU took)', 'Salary', 'Attendance'], 1, 'Action explains what you personally did to solve the task.'),
      q('eng9_q2', 'If an examiner or interviewer asks a question whose exact answer you truly do not know, what is best?', ['Make up a confident lie', 'Admit honestly you are unsure and share related logic if helpful', 'Stay completely silent', 'Blame the textbook'], 1, 'Honesty + calm reasoning shows maturity and trustworthiness.'),
      q('eng9_q3', 'Which closing response leaves a positive impression when asked "Do you have any questions for us?"', ['"No, nothing."', '"Yes—what skills or habits help students succeed best in this program?"', '"How long is lunch?"', '"When can I leave?"'], 1, 'Asking about expectations and growth shows genuine motivation.')
    ]
  },

  eng_10: {
    contentSections: [
      {
        heading: 'Why Daily AI Voice Practice Accelerates Fluency',
        body: 'Many students understand English well on paper yet hesitate when speaking aloud out of fear of making mistakes in front of peers. Practicing 10–15 minutes daily with the built-in AI English Voice Coach removes embarrassment while giving instant grammar, vocabulary, and pacing feedback.'
      },
      {
        heading: 'Making the Most of Role-Play Scenarios',
        body: 'Switch scenarios deliberately—try College Conversation on Monday, Teacher Doubt Clarification on Wednesday, and Mock Job Interview on Friday—and ask for simpler or bilingual explanations whenever needed.'
      }
    ],
    conceptNotes: {
      whatIsIt: 'AI Voice Practice combines speech recognition, text-to-speech audio, and instant grammar feedback so you can rehearse daily English conversations safely anytime.',
      whyImportant: 'Speaking is a physical habit—just like swimming or cycling, reading rules alone is not enough; daily spoken repetition builds automatic fluency.',
      howItWorks: 'You speak or type a reply in a chosen scenario → the AI Coach checks tense/grammar errors, suggests natural alternatives, and reads replies aloud at your chosen speed.',
      stepByStep: [
        'Pick your current comfort level (Beginner / Intermediate) and scenario.',
        'Set speech speed to 0.8x if replies feel fast, or 1.0x for normal conversation.',
        'Speak or type full sentences—do not worry about perfection.',
        'Read the Correction box carefully and repeat the corrected sentence aloud twice!'
      ],
      keyTerms: [
        { term: 'Judgment-Free Practice', definition: 'Safe private rehearsal space where errors become learning cues rather than embarrassment.' },
        { term: 'Speech Speed Control', definition: 'Adjusting audio playback (0.8x, 1.0x, 1.25x) to train listening gradually.' },
        { term: 'Shadowing', definition: 'Repeating spoken sentences immediately aloud to improve rhythm and clarity.' }
      ],
      realLifeExamples: [
        'Practicing a 5-minute Mock HR Interview before a real campus drive.'
      ],
      whereUsed: ['Daily 10-minute speaking habit', 'Pronunciation shadowing', 'Interview & viva rehearsals'],
      commonMistakesOrLimitations: [
        'Reading corrections silently without ever saying the improved sentence aloud.'
      ],
      recap: 'Practice 10 minutes daily in realistic scenarios, adjust audio speed comfortably, and always speak the corrected sentence aloud.'
    },
    mindMap: {
      centralTopic: 'AI Voice Chatbot Practice',
      branches: [
        { title: 'Role-Play Modes', subtopics: ['Daily Conversation', 'Teacher & College', 'Interview Prep'] },
        { title: 'Audio & Speed', subtopics: ['0.8x Slow Training', '1.0x Natural Pace', 'Shadowing Technique'] },
        { title: 'Instant Feedback', subtopics: ['Spot Tense Errors', 'Natural Alternatives', 'Bilingual Hints'] },
        { title: '10-Min Habit', subtopics: ['Speak Aloud Daily', 'Repeat Fixes Out Loud', 'Build Real Confidence'] }
      ]
    },
    practicalExerciseDetails: {
      objective: 'Complete a 3-turn role-play inside the built-in AI English Communication Coach.',
      steps: [
        'Open the AI English Coach panel inside this module (using the Coach button above).',
        'Pick "Self-Introduction" or "College Conversation" and send a 2-sentence introduction.',
        'Use the Listen button and repeat the coach’s reply aloud at 1.0x speed.'
      ],
      realLifeTask: 'Try intentionally typing a common mistake like "Yesterday I go to college" to see how the grammar correction feedback explains the fix.'
    },
    youtubeResources: [
      ytSearch('English', 'Shadowing Technique for English Speaking Fluency (Search)', 'mmmEnglish / English Coaches', 'English shadowing technique daily speaking practice beginners', 'How to practice speaking aloud effectively', 1),
      ytSearch('Hindi', 'Daily English Speaking Practice Tips in Hindi (Search)', 'Hindi Spoken English', 'daily English speaking practice alone at home tips in hindi', 'Hindi guide to daily self-practice', 2)
    ],
    quiz: [
      q('eng10_q1', 'What is the "Shadowing" speaking technique?', ['Hiding behind a friend', 'Listening to a clear English sentence and repeating it aloud immediately to match rhythm', 'Reading silently in bed', 'Speaking only once a month'], 1, 'Shadowing builds mouth muscle memory, natural rhythm, and clearer pronunciation.'),
      q('eng10_q2', 'When the AI Coach corrects your sentence, what cements the improvement best?', ['Closing the window immediately', 'Saying the corrected sentence aloud 2–3 times', 'Ignoring the feedback', 'Turning off audio'], 1, 'Speaking the corrected version aloud locks the right pattern into memory.'),
      q('eng10_q3', 'Why is adjusting playback speed to 0.8x helpful for beginners?', ['It lets your ear catch word endings and spacing clearly before moving to normal speed', 'It deletes mistakes', 'It increases file size', 'It changes grammar rules'], 0, 'Slightly slower audio helps beginners hear individual syllables cleanly.')
    ]
  }
};
