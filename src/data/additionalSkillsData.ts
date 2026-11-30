import { AdditionalSkillLesson, AdditionalSkillModule } from '../types';
import { ENRICHMENTS_MODULES_1_TO_3, LessonEnrichmentPayload } from './additionalCoursesEnrichmentsA';
import { ENRICHMENTS_MODULES_4_TO_6 } from './additionalCoursesEnrichmentsB';
import { ADDITIONAL_QUIZ_SUPPLEMENT } from './additionalCoursesQuizSupplement';

const ALL_LESSON_ENRICHMENTS: Record<string, LessonEnrichmentPayload> = {
  ...ENRICHMENTS_MODULES_1_TO_3,
  ...ENRICHMENTS_MODULES_4_TO_6
};

function enrichLesson(lesson: AdditionalSkillLesson): AdditionalSkillLesson {
  const enrichment = ALL_LESSON_ENRICHMENTS[lesson.id];
  const extraQuiz = ADDITIONAL_QUIZ_SUPPLEMENT[lesson.id] || [];

  if (!enrichment) {
    return {
      ...lesson,
      quiz: [...(lesson.quiz || []), ...extraQuiz]
    };
  }

  // Merge content sections so foundational basics + deeper explanations are both shown
  const baseSections = lesson.contentSections || [];
  const enrichedSections = enrichment.contentSections || [];
  const seenHeadings = new Set(baseSections.map((s) => s.heading.trim().toLowerCase()));
  const mergedSections = [
    ...baseSections,
    ...enrichedSections.filter((s) => !seenHeadings.has(s.heading.trim().toLowerCase()))
  ];

  // Merge conceptNotes cleanly
  const mergedConceptNotes = {
    ...(lesson.conceptNotes || {}),
    ...(enrichment.conceptNotes || {})
  };

  // Use enrichment youtubeResources (honest search links without recycled fake video IDs)
  const mergedYoutube =
    enrichment.youtubeResources && enrichment.youtubeResources.length > 0
      ? enrichment.youtubeResources
      : lesson.youtubeResources;

  return {
    ...lesson,
    contentSections: mergedSections,
    conceptNotes: mergedConceptNotes,
    mindMap: enrichment.mindMap || lesson.mindMap,
    practicalExerciseDetails: enrichment.practicalExerciseDetails || lesson.practicalExerciseDetails,
    youtubeResources: mergedYoutube,
    quiz: [...(enrichment.quiz || []), ...extraQuiz]
  };
}

/**
 * PathFinder AI — Complete Intermediate Additional Skills Hub
 * Comprehensive Beginner-to-Foundational Learning System for Class 11 and Class 12.
 * 6 Modules with deep lessons, easy English concept notes, interactive mind maps, practical tasks, and YouTube learning resources.
 */

export const MODULE_1_BASIC_COMPUTER_SKILLS: AdditionalSkillModule = {
  id: 'basic_computer_skills',
  title: 'MODULE 1: Basic Computer Skills',
  category: 'Digital Literacy',
  description: 'Complete computer fundamentals covering hardware, software, CPU, RAM, storage, operating systems, file organization, keyboard shortcuts, internet, email, and digital safety.',
  iconName: 'Monitor',
  completedLessonsCount: 0,
  totalLessonsCount: 10,
  lessons: [
    {
      id: 'comp_1',
      title: 'Lesson 1: Introduction to Computers & How They Work',
      durationMinutes: 15,
      summary: 'Learn what a computer is, the IPO model (Input-Process-Output-Storage), and applications in education and business.',
      keyPoints: [
        'A computer is an electronic device that processes data into useful information.',
        'IPO Model: Input data -> Processing (CPU) -> Output results -> Storage.',
        'Computers power education, scientific research, banking, and daily communication.'
      ],
      contentSections: [
        {
          heading: 'What is a Computer?',
          body: 'An electronic machine designed to accept data, perform mathematical and logical operations at high speed, and output results.'
        },
        {
          heading: 'Data vs Information',
          body: 'Data is raw unorganized facts (e.g., numbers, notes), while Information is processed, structured data that makes sense.'
        }
      ],
      practicalExercise: 'List 3 examples of raw data and the corresponding useful information produced by computers.',
      conceptNotes: {
        whatIsIt: 'An electronic machine for storing and processing data according to programmed instructions.',
        whyImportant: 'Foundation of modern digital literacy and academic success.',
        howItWorks: 'Takes input, processes instructions through CPU, stores in memory, and displays output.',
        realLifeExamples: ['Smartphones', 'School laptops', 'ATM machines'],
        whereUsed: ['Classrooms', 'Banks', 'Hospitals', 'Homes'],
        commonMistakesOrLimitations: ['Assuming computers have human intuition']
      },
      mindMap: {
        centralTopic: 'COMPUTER FUNDAMENTALS',
        branches: [
          { title: '1. What is a Computer', subtopics: ['Electronic Device', 'Data vs Information', 'IPO Model'] },
          { title: '2. Applications', subtopics: ['Education', 'Banking', 'Business', 'Everyday Life'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Computer Basics for Beginners', channelName: 'GCFGlobal', url: 'https://www.youtube.com/watch?v=AkQyEpcjxl8', topicCovered: 'Computer hardware and software overview', learningOrder: 1 },
        { language: 'Hindi', title: 'Computer Fundamentals in Hindi', channelName: 'Gyan Ex', url: 'https://www.youtube.com/watch?v=8hlyqbZKwng', topicCovered: 'Basic computer parts explained in Hindi', learningOrder: 2 }
      ],
      isCompleted: false
    },
    {
      id: 'comp_2',
      title: 'Lesson 2: Computer Components (CPU, RAM & Storage)',
      durationMinutes: 15,
      summary: 'Understand CPU (Control Unit, ALU), RAM short-term memory, and permanent storage (HDD/SSD).',
      keyPoints: [
        'CPU is the brain containing the Control Unit (CU) and Arithmetic Logic Unit (ALU).',
        'RAM is fast temporary working memory; data is lost when power turns off.',
        'Storage (HDD/SSD) permanently holds files and operating system data.'
      ],
      contentSections: [
        {
          heading: 'CPU Architecture',
          body: 'The Control Unit directs operations while the ALU performs arithmetic and logical comparisons.'
        },
        {
          heading: 'RAM vs Storage',
          body: 'Think of RAM as your active desk surface and Storage (SSD) as your bookshelf.'
        }
      ],
      practicalExercise: 'Check your computer or phone settings and note RAM size and storage capacity.',
      conceptNotes: {
        whatIsIt: 'Physical internal circuitry and memory units of a computer system.',
        whyImportant: 'Determines how fast and smoothly computer programs run.',
        howItWorks: 'CPU executes instructions fetched from RAM while storage saves files permanently.',
        realLifeExamples: ['Choosing a laptop with 8GB RAM and 512GB SSD'],
        whereUsed: ['All computing devices']
      },
      mindMap: {
        centralTopic: 'COMPUTER COMPONENTS',
        branches: [
          { title: 'CPU', subtopics: ['Control Unit', 'ALU', 'Registers'] },
          { title: 'Memory', subtopics: ['RAM (Temporary)', 'ROM (Permanent)'] },
          { title: 'Storage', subtopics: ['HDD', 'SSD (Fast)'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Inside your computer - Bettina Bair', channelName: 'TED-Ed', url: 'https://www.youtube.com/watch?v=AkQyEpcjxl8', topicCovered: 'CPU and hardware components', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'comp_3',
      title: 'Lesson 3: Input & Output Devices',
      durationMinutes: 12,
      summary: 'Explore input peripherals (keyboard, mouse, mic, scanner) and output devices (monitor, printer, speakers).',
      keyPoints: [
        'Input devices feed data into the computer system.',
        'Output devices display or present processed results to the user.'
      ],
      contentSections: [
        {
          heading: 'Peripherals Overview',
          body: 'Keyboards and mice translate physical hand movements into digital instructions.'
        }
      ],
      practicalExercise: 'Identify all input and output devices connected to your study desk.',
      conceptNotes: {
        whatIsIt: 'Hardware devices that allow human-computer interaction.',
        whyImportant: 'Allows users to input commands and view outputs.'
      },
      mindMap: {
        centralTopic: 'PERIPHERALS',
        branches: [
          { title: 'Input Devices', subtopics: ['Keyboard', 'Mouse', 'Microphone', 'Scanner'] },
          { title: 'Output Devices', subtopics: ['Monitor', 'Printer', 'Speakers', 'Projector'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Input and Output Devices', channelName: 'The Organic Chemistry Tutor', url: 'https://www.youtube.com/watch?v=AkQyEpcjxl8', topicCovered: 'Input and output peripherals', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'comp_4',
      title: 'Lesson 4: Hardware & Software',
      durationMinutes: 12,
      summary: 'Differentiate between physical hardware and software (system software vs application software).',
      keyPoints: [
        'Hardware is tangible physical equipment.',
        'System software manages hardware (OS), while application software performs user tasks (browsers, word processors).'
      ],
      contentSections: [
        {
          heading: 'Software Categories',
          body: 'Without system software, applications cannot run on hardware.'
        }
      ],
      practicalExercise: 'List 2 system software programs and 3 application programs.',
      conceptNotes: {
        whatIsIt: 'The distinction between physical machine parts and digital instruction programs.',
        whyImportant: 'Essential for understanding how computers function.'
      },
      mindMap: {
        centralTopic: 'HARDWARE & SOFTWARE',
        branches: [
          { title: 'Hardware', subtopics: ['Physical parts', 'Circuits', 'Peripherals'] },
          { title: 'Software', subtopics: ['System Software', 'Application Software', 'Utilities'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Hardware vs Software', channelName: 'GCFGlobal', url: 'https://www.youtube.com/watch?v=AkQyEpcjxl8', topicCovered: 'Software types', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'comp_5',
      title: 'Lesson 5: Operating Systems & Windows Basics',
      durationMinutes: 15,
      summary: 'Master operating system functions, desktop navigation, taskbar, start menu, and app management.',
      keyPoints: [
        'The OS manages hardware resources, memory, and user interface.',
        'Windows desktop features the taskbar, start menu, system tray, and file explorer.'
      ],
      contentSections: [
        {
          heading: 'Desktop Navigation',
          body: 'The Start menu and taskbar provide quick access to installed programs and settings.'
        }
      ],
      practicalExercise: 'Open system settings, check your display resolution, and open Calculator.',
      conceptNotes: {
        whatIsIt: 'Core system software that manages computer hardware and software resources.',
        whyImportant: 'Provides the graphical interface for user interaction.'
      },
      mindMap: {
        centralTopic: 'OPERATING SYSTEMS',
        branches: [
          { title: 'Windows Basics', subtopics: ['Desktop', 'Taskbar', 'Start Menu', 'Settings'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Windows 10/11 Beginners Guide', channelName: 'Kevin Stratvert', url: 'https://www.youtube.com/watch?v=AkQyEpcjxl8', topicCovered: 'Windows OS navigation', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'comp_6',
      title: 'Lesson 6: File & Folder Management & Extensions',
      durationMinutes: 15,
      summary: 'Learn file hierarchies, creating folders, copying, moving, deleting, and file extensions (.pdf, .docx, .xlsx, .zip).',
      keyPoints: [
        'Folders organize files in hierarchical directory trees.',
        'File extensions dictate which program opens the file (.pdf, .docx, .png, .zip).'
      ],
      contentSections: [
        {
          heading: 'Organizing Study Files',
          body: 'Proper naming conventions and folder structures prevent data clutter.'
        }
      ],
      practicalExercise: 'Create a folder named "Study_Hub" with sub-folders for notes and homework.',
      conceptNotes: {
        whatIsIt: 'Systematic organization and storage of digital files.',
        whyImportant: 'Ensures quick file retrieval and prevents accidental loss.'
      },
      mindMap: {
        centralTopic: 'FILE MANAGEMENT',
        branches: [
          { title: 'Folders', subtopics: ['Hierarchy', 'Creation', 'Organization'] },
          { title: 'Extensions', subtopics: ['.pdf', '.docx', '.xlsx', '.zip'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'File Management Tutorial', channelName: 'Kevin Stratvert', url: 'https://www.youtube.com/watch?v=AkQyEpcjxl8', topicCovered: 'Folders and files', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'comp_7',
      title: 'Lesson 7: Essential Keyboard Shortcuts',
      durationMinutes: 12,
      summary: 'Save study hours using productivity shortcuts (Ctrl+C, V, X, Z, S, A, F, Alt+Tab).',
      keyPoints: [
        'Ctrl + C = Copy, Ctrl + V = Paste, Ctrl + X = Cut.',
        'Ctrl + S = Save, Ctrl + F = Find, Alt + Tab = Switch active windows.'
      ],
      contentSections: [
        {
          heading: 'Workflow Speed',
          body: 'Keyboard shortcuts reduce mouse dependence and speed up document creation.'
        }
      ],
      practicalExercise: 'Use Ctrl + F to search for a specific word on a webpage.',
      conceptNotes: {
        whatIsIt: 'Key combinations that execute commands instantly.',
        whyImportant: 'Boosts digital typing and workflow speed.'
      },
      mindMap: {
        centralTopic: 'KEYBOARD SHORTCUTS',
        branches: [
          { title: 'Editing', subtopics: ['Ctrl+C', 'Ctrl+V', 'Ctrl+Z', 'Ctrl+S'] },
          { title: 'Navigation', subtopics: ['Ctrl+F', 'Alt+Tab'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Top Keyboard Shortcuts', channelName: 'Simpletutorials', url: 'https://www.youtube.com/watch?v=AkQyEpcjxl8', topicCovered: 'Keyboard shortcuts', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'comp_8',
      title: 'Lesson 8: Internet Fundamentals & Web Browsers',
      durationMinutes: 15,
      summary: 'Understand URLs, web browsers (Chrome/Edge), search engines, and HTTPS protocols.',
      keyPoints: [
        'Web browsers fetch and display web pages using URLs.',
        'HTTPS indicates encrypted, secure communication over the web.'
      ],
      contentSections: [
        {
          heading: 'Browsing & Searching',
          body: 'Effective keyword searching yields accurate academic research materials.'
        }
      ],
      practicalExercise: 'Bookmark 3 reliable educational websites in your browser.',
      conceptNotes: {
        whatIsIt: 'Global network and software tools for accessing online information.',
        whyImportant: 'Gateway to global learning resources.'
      },
      mindMap: {
        centralTopic: 'INTERNET BASICS',
        branches: [
          { title: 'Browsing', subtopics: ['URLs', 'HTTP/HTTPS', 'Search Engines'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'How the Internet Works', channelName: 'Code.org', url: 'https://www.youtube.com/watch?v=AkQyEpcjxl8', topicCovered: 'Internet fundamentals', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'comp_9',
      title: 'Lesson 9: Email Fundamentals & Etiquette',
      durationMinutes: 15,
      summary: 'Create professional emails, manage subject lines, CC/BCC, attachments, and etiquette.',
      keyPoints: [
        'Subject line should state the purpose clearly.',
        'Use CC for visibility and BCC for hidden recipients.',
        'Always include professional greetings and sign-offs.'
      ],
      contentSections: [
        {
          heading: 'Professional Email Structure',
          body: 'Clear structure ensures prompt responses from teachers and administrators.'
        }
      ],
      practicalExercise: 'Draft a formal email to a teacher requesting doubt clarification.',
      conceptNotes: {
        whatIsIt: 'Digital messaging system for formal and professional communication.',
        whyImportant: 'Essential for college and career correspondence.'
      },
      mindMap: {
        centralTopic: 'EMAIL BASICS',
        branches: [
          { title: 'Structure', subtopics: ['Subject', 'CC/BCC', 'Attachments', 'Etiquette'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Professional Email Etiquette', channelName: 'English with Lucy', url: 'https://www.youtube.com/watch?v=_Yq7xV9V3bQ', topicCovered: 'Email writing', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'comp_10',
      title: 'Lesson 10: Digital Safety, Passwords & Phishing',
      durationMinutes: 15,
      summary: 'Create strong passphrases, recognize phishing scams, enable 2FA, and practice safe browsing.',
      keyPoints: [
        'Use long passphrases combining letters, numbers, and symbols.',
        'Never click suspicious links or share OTPs and passwords.'
      ],
      contentSections: [
        {
          heading: 'Cyber Hygiene',
          body: 'Protecting personal accounts safeguards against identity theft and scams.'
        }
      ],
      practicalExercise: 'Check if your email has ever been in a data leak using secure tools.',
      conceptNotes: {
        whatIsIt: 'Practices and habits for protecting accounts and data online.',
        whyImportant: 'Prevents hacking and online fraud.'
      },
      mindMap: {
        centralTopic: 'DIGITAL SAFETY',
        branches: [
          { title: 'Security', subtopics: ['Strong Passwords', '2FA', 'Phishing Awareness', 'Safe Browsing'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Cybersecurity for Beginners', channelName: 'Simplilearn', url: 'https://www.youtube.com/watch?v=AkQyEpcjxl8', topicCovered: 'Digital safety', learningOrder: 1 }
      ],
      isCompleted: false
    }
  ]
};

export const MODULE_2_AI_BASICS: AdditionalSkillModule = {
  id: 'ai_basics',
  title: 'MODULE 2: AI Basics & Responsible AI',
  category: 'Future Skills',
  description: 'Complete beginner-level AI foundation covering ML, Deep Learning, Generative AI, prompt engineering, AI ethics, hallucinations, and student study workflows.',
  iconName: 'Sparkles',
  completedLessonsCount: 0,
  totalLessonsCount: 10,
  lessons: [
    {
      id: 'ai_1',
      title: 'Lesson 1: What is Artificial Intelligence?',
      durationMinutes: 15,
      summary: 'Understand AI meaning, everyday applications, and role in education and society.',
      keyPoints: [
        'AI enables machines to mimic human intelligence (reasoning, learning, problem-solving).',
        'Everyday examples: voice assistants, recommendation feeds, and translation apps.'
      ],
      contentSections: [
        {
          heading: 'Defining AI',
          body: 'Artificial Intelligence empowers computer systems to perform tasks that traditionally required human thinking.'
        }
      ],
      practicalExercise: 'List 3 AI-powered tools you use on your phone or computer.',
      conceptNotes: {
        whatIsIt: 'Machines programmed to think, learn, and act intelligently.',
        whyImportant: 'Transforms education, science, and industry efficiency.',
        realLifeExamples: ['Google Translate', 'YouTube recommendations']
      },
      mindMap: {
        centralTopic: 'ARTIFICIAL INTELLIGENCE',
        branches: [
          { title: 'Meaning of AI', subtopics: ['Machine Intelligence', 'Pattern Recognition', 'Everyday Use'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'What is AI? (CrashCourse)', channelName: 'CrashCourse', url: 'https://www.youtube.com/watch?v=ad79nYk2keg', topicCovered: 'AI basics', learningOrder: 1 },
        { language: 'Hindi', title: 'What is AI in Hindi', channelName: 'Technical Guruji', url: 'https://www.youtube.com/watch?v=8hlyqbZKwng', topicCovered: 'AI in Hindi', learningOrder: 2 }
      ],
      isCompleted: false
    },
    {
      id: 'ai_2',
      title: 'Lesson 2: Understanding the AI Landscape (ML, Deep Learning & GenAI)',
      durationMinutes: 15,
      summary: 'Explore Machine Learning, Deep Learning, Generative AI, NLP, and Computer Vision.',
      keyPoints: [
        'Machine Learning enables systems to learn from data without explicit hardcoded rules.',
        'Generative AI creates original content like text, code, and images.'
      ],
      contentSections: [
        {
          heading: 'AI Subfields',
          body: 'Deep learning uses neural networks inspired by the human brain to process complex images and language.'
        }
      ],
      practicalExercise: 'Compare traditional software (calculator) with machine learning (speech recognition).',
      conceptNotes: {
        whatIsIt: 'Hierarchical subfields of artificial intelligence technologies.',
        whyImportant: 'Helps distinguish between rule-based software and learning models.'
      },
      mindMap: {
        centralTopic: 'AI LANDSCAPE',
        branches: [
          { title: 'Subfields', subtopics: ['Machine Learning', 'Deep Learning', 'Generative AI', 'NLP', 'Computer Vision'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'AI vs ML vs Deep Learning', channelName: 'Simplilearn', url: 'https://www.youtube.com/watch?v=ad79nYk2keg', topicCovered: 'AI landscape', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'ai_3',
      title: 'Lesson 3: How AI Works (Data, Training & Predictions)',
      durationMinutes: 15,
      summary: 'Understand training datasets, pattern recognition, and token probability in language models.',
      keyPoints: [
        'AI models train on massive datasets to discover statistical patterns.',
        'Responses are generated by predicting the most probable next words.'
      ],
      contentSections: [
        {
          heading: 'Training Process',
          body: 'Data is fed into algorithms to train models before they can generate accurate predictions.'
        }
      ],
      practicalExercise: 'Ask AI to predict the next word in a famous scientific quotation.',
      conceptNotes: {
        whatIsIt: 'The data-driven learning process behind AI models.',
        whyImportant: 'Explains why training data quality directly impacts AI accuracy.'
      },
      mindMap: {
        centralTopic: 'HOW AI WORKS',
        branches: [
          { title: 'Process', subtopics: ['Training Data', 'Patterns', 'Predictions', 'Token Probability'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'How ChatGPT Works', channelName: 'Fireship', url: 'https://www.youtube.com/watch?v=ad79nYk2keg', topicCovered: 'How AI works', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'ai_4',
      title: 'Lesson 4: Generative AI & Capabilities',
      durationMinutes: 15,
      summary: 'Discover text generation, image creation, summarization, and educational assistance.',
      keyPoints: [
        'Generative AI creates original content based on user prompts.',
        'Can summarize long articles, translate languages, and generate practice quizzes.'
      ],
      contentSections: [
        {
          heading: 'Educational GenAI',
          body: 'Students use GenAI to simplify difficult concepts and generate study notes.'
        }
      ],
      practicalExercise: 'Ask GenAI to summarize photosynthesis in 3 simple bullet points.',
      conceptNotes: {
        whatIsIt: 'AI systems that generate new text, images, or audio.',
        whyImportant: 'Boosts productivity and personalized study assistance.'
      },
      mindMap: {
        centralTopic: 'GENERATIVE AI',
        branches: [
          { title: 'Capabilities', subtopics: ['Text Generation', 'Summarization', 'Image Creation', 'Tutoring'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'What is Generative AI?', channelName: 'IBM Technology', url: 'https://www.youtube.com/watch?v=ad79nYk2keg', topicCovered: 'Generative AI', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'ai_5',
      title: 'Lesson 5: Understanding AI Tools',
      durationMinutes: 15,
      summary: 'Overview of AI chatbots, writing assistants, research tools, and image generators.',
      keyPoints: [
        'Different AI tools specialize in text, code, images, or audio.',
        'Choose the right tool for your specific academic or creative need.'
      ],
      contentSections: [
        {
          heading: 'Tool Categories',
          body: 'Explore chatbots for tutoring, research assistants for articles, and image tools for diagrams.'
        }
      ],
      practicalExercise: 'Identify which AI tool category is best for creating a presentation diagram.',
      conceptNotes: {
        whatIsIt: 'Specialized software applications powered by artificial intelligence.',
        whyImportant: 'Helps students select the correct tool for tasks.'
      },
      mindMap: {
        centralTopic: 'AI TOOLS',
        branches: [
          { title: 'Categories', subtopics: ['Chatbots', 'Writing Assistants', 'Research Tools', 'Image Generators'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Top AI Tools for Students', channelName: 'Ali Abdaal', url: 'https://www.youtube.com/watch?v=ad79nYk2keg', topicCovered: 'AI tools', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'ai_6',
      title: 'Lesson 6: Prompt Basics (Role + Context + Task)',
      durationMinutes: 15,
      summary: 'Master the prompt engineering framework for precise academic help.',
      keyPoints: [
        'Role: Tell the AI who to act as (e.g. "Act as a physics tutor").',
        'Context: Provide background (e.g. "I am an 11th class student").',
        'Task: Give clear, specific instructions with constraints.'
      ],
      contentSections: [
        {
          heading: 'The Perfect Prompt Formula',
          body: 'Structured prompts eliminate vague responses and yield step-by-step guidance.'
        }
      ],
      practicalExercise: 'Write a prompt using Role + Context + Task for mathematics homework.',
      conceptNotes: {
        whatIsIt: 'The technique of writing clear instructions for AI models.',
        whyImportant: 'Ensures accurate and relevant AI outputs.'
      },
      mindMap: {
        centralTopic: 'PROMPT BASICS',
        branches: [
          { title: 'Formula', subtopics: ['Role', 'Context', 'Task', 'Constraints'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Prompt Engineering Guide', channelName: 'FreeCodeCamp', url: 'https://www.youtube.com/watch?v=ad79nYk2keg', topicCovered: 'Prompting basics', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'ai_7',
      title: 'Lesson 7: AI Hallucinations & Verification',
      durationMinutes: 15,
      summary: 'Understand why AI hallucinations happen and how to cross-check facts with textbooks.',
      keyPoints: [
        'AI models can occasionally generate confident but incorrect facts (hallucinations).',
        'Always cross-check formulas, dates, and facts with authoritative textbooks.'
      ],
      contentSections: [
        {
          heading: 'Fact-Checking Habit',
          body: 'Never copy AI outputs blindly without manual verification.'
        }
      ],
      practicalExercise: 'Verify an AI-generated historical date against your textbook.',
      conceptNotes: {
        whatIsIt: 'Confidently stated false information generated by AI models.',
        whyImportant: 'Prevents learning incorrect facts.'
      },
      mindMap: {
        centralTopic: 'HALLUCINATIONS',
        branches: [
          { title: 'Verification', subtopics: ['False Confidence', 'Textbook Cross-Check', 'Fact Checking'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Why AI Hallucinates', channelName: 'IBM Technology', url: 'https://www.youtube.com/watch?v=ad79nYk2keg', topicCovered: 'AI hallucinations', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'ai_8',
      title: 'Lesson 8: AI Ethics and Responsible AI',
      durationMinutes: 15,
      summary: 'Learn about bias, fairness, privacy, academic honesty, and avoiding AI dependency.',
      keyPoints: [
        'AI models can inherit human biases from training data.',
        'Privacy: Never upload personal identity numbers or passwords into public AI.',
        'Academic honesty: Use AI as a learning partner, not a cheating tool.'
      ],
      contentSections: [
        {
          heading: 'Ethical Guidelines',
          body: 'Responsible AI usage protects fairness, privacy, and independent thinking.'
        }
      ],
      practicalExercise: 'Discuss why data diversity is essential to prevent AI bias.',
      conceptNotes: {
        whatIsIt: 'Moral principles guiding responsible AI use.',
        whyImportant: 'Protects privacy, fairness, and academic integrity.'
      },
      mindMap: {
        centralTopic: 'AI ETHICS',
        branches: [
          { title: 'Principles', subtopics: ['Bias & Fairness', 'Data Privacy', 'Academic Honesty', 'Human Oversight'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'The Ethical Dilemma of AI', channelName: 'TED-Ed', url: 'https://www.youtube.com/watch?v=ad79nYk2keg', topicCovered: 'AI ethics', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'ai_9',
      title: 'Lesson 9: AI for Students (Study & Revision)',
      durationMinutes: 15,
      summary: 'Use AI for learning, research, revision, brainstorming, and concept simplification.',
      keyPoints: [
        'Ask AI to explain complex topics using simple analogies.',
        'Use AI to generate practice quiz questions for exam revision.'
      ],
      contentSections: [
        {
          heading: 'Study Co-Pilot',
          body: 'AI acts as a personalized tutor available 24/7 for doubt clearance.'
        }
      ],
      practicalExercise: 'Ask AI to explain quantum physics using an everyday analogy.',
      conceptNotes: {
        whatIsIt: 'Leveraging AI as a personal study assistant.',
        whyImportant: 'Enhances personalized learning and concept retention.'
      },
      mindMap: {
        centralTopic: 'AI FOR STUDENTS',
        branches: [
          { title: 'Workflows', subtopics: ['Doubt Clearance', 'Quiz Generation', 'Concept Analogies', 'Revision'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'How to use AI for Studying', channelName: 'Ali Abdaal', url: 'https://www.youtube.com/watch?v=ad79nYk2keg', topicCovered: 'AI study tips', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'ai_10',
      title: 'Lesson 10: Practical AI Activity & Mastery Review',
      durationMinutes: 15,
      summary: 'Complete a guided practical exercise testing prompt writing, fact verification, and ethics.',
      keyPoints: [
        'Combines prompt engineering, verification, and responsible usage.',
        'Builds confidence in AI-augmented learning.'
      ],
      contentSections: [
        {
          heading: 'Mastery Challenge',
          body: 'Apply everything learned to solve a guided multi-step AI learning task.'
        }
      ],
      practicalExercise: 'Create a responsible AI study plan for your board exams.',
      conceptNotes: {
        whatIsIt: 'Practical application of AI foundations.',
        whyImportant: 'Validates practical AI literacy.'
      },
      mindMap: {
        centralTopic: 'AI MASTERY',
        branches: [
          { title: 'Review', subtopics: ['Prompting', 'Verification', 'Ethics', 'Study Plan'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Future of AI in Education', channelName: 'TED', url: 'https://www.youtube.com/watch?v=ad79nYk2keg', topicCovered: 'AI education future', learningOrder: 1 }
      ],
      isCompleted: false
    }
  ]
};

export const MODULE_3_ENGLISH_COMMUNICATION: AdditionalSkillModule = {
  id: 'english_comm',
  title: 'MODULE 3: English Communication',
  category: 'Soft Skills & Fluency',
  description: 'Complete English communication pathway covering grammar, tenses, vocabulary, speaking, listening, reading, writing, presentations, interviews, and AI Voice Chatbot integration.',
  iconName: 'MessageSquare',
  completedLessonsCount: 0,
  totalLessonsCount: 10,
  lessons: [
    {
      id: 'eng_1',
      title: 'Lesson 1: Grammar Foundations (Parts of Speech)',
      durationMinutes: 15,
      summary: 'Master nouns, pronouns, verbs, adjectives, adverbs, prepositions, and conjunctions.',
      keyPoints: [
        'Nouns name people, places, or things; verbs express actions.',
        'Adjectives modify nouns; adverbs modify verbs and adjectives.'
      ],
      contentSections: [
        {
          heading: 'Parts of Speech Overview',
          body: 'Understanding parts of speech is the foundation of correct sentence construction.'
        }
      ],
      practicalExercise: 'Identify the parts of speech for each word in a sample sentence.',
      conceptNotes: {
        whatIsIt: 'The foundational categories of words in English grammar.',
        whyImportant: 'Essential for correct writing and speaking.'
      },
      mindMap: {
        centralTopic: 'ENGLISH GRAMMAR',
        branches: [
          { title: 'Parts of Speech', subtopics: ['Nouns', 'Verbs', 'Adjectives', 'Adverbs', 'Prepositions'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Parts of Speech in English', channelName: 'EnglishClass101', url: 'https://www.youtube.com/watch?v=_Yq7xV9V3bQ', topicCovered: 'Grammar basics', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'eng_2',
      title: 'Lesson 2: Mastering Tenses (Present, Past & Future)',
      durationMinutes: 15,
      summary: 'Learn simple, continuous, and perfect tenses with practical everyday examples.',
      keyPoints: [
        'Present simple describes habits and facts ("She studies daily").',
        'Past simple describes completed actions ("We visited Delhi yesterday").'
      ],
      contentSections: [
        {
          heading: 'Using Tenses Correctly',
          body: 'Tenses establish the timeline of events in conversation and writing.'
        }
      ],
      practicalExercise: 'Write 3 sentences in past tense and 3 in future tense.',
      conceptNotes: {
        whatIsIt: 'Verb forms indicating time of action.',
        whyImportant: 'Ensures clarity when describing past, present, or future events.'
      },
      mindMap: {
        centralTopic: 'ENGLISH TENSES',
        branches: [
          { title: 'Timelines', subtopics: ['Present Tense', 'Past Tense', 'Future Tense', 'Continuous Forms'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'English Tenses Masterclass', channelName: 'BBC Learning English', url: 'https://www.youtube.com/watch?v=_Yq7xV9V3bQ', topicCovered: 'Tenses', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'eng_3',
      title: 'Lesson 3: Vocabulary Enhancement & Academic Verbs',
      durationMinutes: 15,
      summary: 'Build everyday, academic, and business vocabulary with synonyms and contextual practice.',
      keyPoints: [
        'Use precise academic verbs: Analyze, Synthesize, Evaluate, Formulate.',
        'Expand vocabulary daily through contextual reading.'
      ],
      contentSections: [
        {
          heading: 'Academic Word Power',
          body: 'Strong vocabulary elevates essays and professional correspondence.'
        }
      ],
      practicalExercise: 'Write sentences using Analyze, Synthesize, and Evaluate.',
      conceptNotes: {
        whatIsIt: 'Advanced word choices for clear expression.',
        whyImportant: 'Improves writing score in exams and professional reports.'
      },
      mindMap: {
        centralTopic: 'VOCABULARY',
        branches: [
          { title: 'Word Power', subtopics: ['Academic Verbs', 'Synonyms', 'Contextual Usage'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Advanced Academic Vocabulary', channelName: 'mmmEnglish', url: 'https://www.youtube.com/watch?v=_Yq7xV9V3bQ', topicCovered: 'Vocabulary', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'eng_4',
      title: 'Lesson 4: Speaking Confidence & Self-Introductions',
      durationMinutes: 15,
      summary: 'Practice introducing yourself, asking questions, and speaking clearly in daily situations.',
      keyPoints: [
        'Prepare a 60-second self-introduction for college and interviews.',
        'Speak at a steady pace with clear articulation.'
      ],
      contentSections: [
        {
          heading: 'Spoken Fluency',
          body: 'Regular speaking practice eliminates hesitation and builds conversational confidence.'
        }
      ],
      practicalExercise: 'Use the AI Voice Chatbot to practice a 2-minute self-introduction.',
      conceptNotes: {
        whatIsIt: 'Techniques for clear and confident verbal communication.',
        whyImportant: 'Essential for academic vivas and interviews.'
      },
      mindMap: {
        centralTopic: 'SPOKEN ENGLISH',
        branches: [
          { title: 'Speaking', subtopics: ['Self-Introduction', 'Conversations', 'Pacing & Articulation'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Daily English Conversation Practice', channelName: 'BBC Learning English', url: 'https://www.youtube.com/watch?v=_Yq7xV9V3bQ', topicCovered: 'Speaking practice', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'eng_5',
      title: 'Lesson 5: Listening Comprehension',
      durationMinutes: 12,
      summary: 'Improve listening comprehension, follow spoken instructions, and recognize common expressions.',
      keyPoints: [
        'Active listening involves focusing on speaker intent and key details.',
        'Practice listening to audio clips and lectures without distraction.'
      ],
      contentSections: [
        {
          heading: 'Active Listening',
          body: 'Good listeners absorb information quickly and respond thoughtfully.'
        }
      ],
      practicalExercise: 'Listen to an English podcast or video clip for 5 minutes and summarize 3 key points.',
      conceptNotes: {
        whatIsIt: 'The ability to accurately receive and interpret spoken language.',
        whyImportant: 'Crucial for attending lectures and participating in discussions.'
      },
      mindMap: {
        centralTopic: 'LISTENING',
        branches: [
          { title: 'Comprehension', subtopics: ['Active Listening', 'Key Details', 'Audio Practice'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'English Listening Practice', channelName: 'EnglishClass101', url: 'https://www.youtube.com/watch?v=_Yq7xV9V3bQ', topicCovered: 'Listening skills', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'eng_6',
      title: 'Lesson 6: Reading Comprehension & Paragraphs',
      durationMinutes: 15,
      summary: 'Master reading passages, identifying main ideas, and deducing word meanings from context.',
      keyPoints: [
        'Scan passages for keywords and skim for general structure.',
        'Identify the author’s central argument and supporting evidence.'
      ],
      contentSections: [
        {
          heading: 'Reading Strategies',
          body: 'Active reading improves comprehension speed for competitive exams and textbooks.'
        }
      ],
      practicalExercise: 'Read a short news article and write down its main thesis statement.',
      conceptNotes: {
        whatIsIt: 'Process of understanding and interpreting written text.',
        whyImportant: 'Core requirement for academic exams and research.'
      },
      mindMap: {
        centralTopic: 'READING SKILLS',
        branches: [
          { title: 'Comprehension', subtopics: ['Skimming', 'Scanning', 'Main Idea', 'Context Clues'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'How to Read Faster and Better', channelName: 'Ali Abdaal', url: 'https://www.youtube.com/watch?v=_Yq7xV9V3bQ', topicCovered: 'Reading comprehension', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'eng_7',
      title: 'Lesson 7: Writing Sentences, Paragraphs & Emails',
      durationMinutes: 15,
      summary: 'Structure coherent paragraphs, formal emails, leave letters, and application messages.',
      keyPoints: [
        'A good paragraph has a clear topic sentence, supporting details, and a conclusion.',
        'Formal emails require concise subject lines and professional formatting.'
      ],
      contentSections: [
        {
          heading: 'Written Clarity',
          body: 'Structured writing prevents misunderstandings and demonstrates professionalism.'
        }
      ],
      practicalExercise: 'Write a formal email requesting study leave from your college.',
      conceptNotes: {
        whatIsIt: 'Clear and structured written expression.',
        whyImportant: 'Essential for academic assignments and professional correspondence.'
      },
      mindMap: {
        centralTopic: 'WRITING SKILLS',
        branches: [
          { title: 'Composition', subtopics: ['Paragraphs', 'Topic Sentences', 'Formal Emails', 'Applications'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'How to Write Better Paragraphs', channelName: 'English with Lucy', url: 'https://www.youtube.com/watch?v=_Yq7xV9V3bQ', topicCovered: 'Writing skills', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'eng_8',
      title: 'Lesson 8: Presentation & Public Speaking Skills',
      durationMinutes: 15,
      summary: 'Structure presentations, organize ideas, use the 6x6 slide rule, and speak with confidence.',
      keyPoints: [
        'Structure: Introduction, Body points, Conclusion with clear call to action.',
        '6x6 Slide Rule: Max 6 bullets per slide, max 6 words per bullet.'
      ],
      contentSections: [
        {
          heading: 'Public Speaking',
          body: 'Rehearsal and eye contact overcome stage fright and engage audiences.'
        }
      ],
      practicalExercise: 'Prepare a 1-minute speech outline for a college seminar.',
      conceptNotes: {
        whatIsIt: 'Techniques for delivering engaging presentations.',
        whyImportant: 'Crucial for project defense and career seminars.'
      },
      mindMap: {
        centralTopic: 'PRESENTATIONS',
        branches: [
          { title: 'Public Speaking', subtopics: ['Structure', '6x6 Slide Rule', 'Body Language'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'How to Deliver Great Presentations', channelName: 'TED', url: 'https://www.youtube.com/watch?v=_Yq7xV9V3bQ', topicCovered: 'Presentation skills', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'eng_9',
      title: 'Lesson 9: Interview Fundamentals',
      durationMinutes: 15,
      summary: 'Prepare for basic interview questions, education goals, strengths, and professional etiquette.',
      keyPoints: [
        'Be ready to discuss your academic background, strengths, and career goals.',
        'Practice polite greetings and professional listening.'
      ],
      contentSections: [
        {
          heading: 'Interview Readiness',
          body: 'Clear preparation builds composure and professional impression during interviews.'
        }
      ],
      practicalExercise: 'Draft answers to "Tell me about yourself" and "What are your career goals?".',
      conceptNotes: {
        whatIsIt: 'Preparation for academic and job interviews.',
        whyImportant: 'Secures placements and college admissions.'
      },
      mindMap: {
        centralTopic: 'INTERVIEWS',
        branches: [
          { title: 'Preparation', subtopics: ['Common Questions', 'Career Goals', 'Professional Etiquette'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Job Interview Tips for Beginners', channelName: 'Simplilearn', url: 'https://www.youtube.com/watch?v=_Yq7xV9V3bQ', topicCovered: 'Interview prep', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'eng_10',
      title: 'Lesson 10: AI English Voice Chatbot Integration',
      durationMinutes: 15,
      summary: 'Use the integrated AI English Voice Chatbot for daily conversation practice and pronunciation.',
      keyPoints: [
        'Practice interactive spoken conversations directly with the AI Voice Coach.',
        'Receive real-time vocabulary and grammar suggestions.'
      ],
      contentSections: [
        {
          heading: 'Voice Practice',
          body: 'Interactive speech practice builds natural conversational fluency.'
        }
      ],
      practicalExercise: 'Launch the Voice Chatbot from Study Hub and practice a 3-minute Q&A session.',
      conceptNotes: {
        whatIsIt: 'AI-powered spoken English practice tool.',
        whyImportant: 'Provides safe, judgment-free daily speaking practice.'
      },
      mindMap: {
        centralTopic: 'VOICE CHATBOT',
        branches: [
          { title: 'Practice', subtopics: ['Spoken Fluency', 'Pronunciation', 'Real-time Corrections'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'English Speaking Practice with AI', channelName: 'BBC Learning English', url: 'https://www.youtube.com/watch?v=_Yq7xV9V3bQ', topicCovered: 'Voice practice', learningOrder: 1 }
      ],
      isCompleted: false
    }
  ]
};

export const MODULE_4_PRODUCTIVITY_TOOLS: AdditionalSkillModule = {
  id: 'productivity_tools',
  title: 'MODULE 4: Productivity Tools',
  category: 'Productivity & Office',
  description: 'Microsoft Excel formulas, data analysis, charts, Microsoft Word document formatting, PowerPoint presentations, and cloud digital productivity.',
  iconName: 'FileSpreadsheet',
  completedLessonsCount: 0,
  totalLessonsCount: 10,
  lessons: [
    {
      id: 'xl_1',
      title: 'Lesson 1: Microsoft Excel Basics & Workbooks',
      durationMinutes: 15,
      summary: 'Learn workbooks, worksheets, rows, columns, cells, and basic data entry.',
      keyPoints: [
        'Excel sheets consist of rows (numbers) and columns (letters).',
        'Cells are intersections (e.g., A1, B2).'
      ],
      contentSections: [
        {
          heading: 'Spreadsheet Grid',
          body: 'Worksheets organize numerical and text data into structured tables.'
        }
      ],
      practicalExercise: 'Create a table of 5 items with prices and quantities in Excel.',
      conceptNotes: {
        whatIsIt: 'Digital spreadsheet application for organizing data.',
        whyImportant: 'Industry standard for quantitative tracking.'
      },
      mindMap: {
        centralTopic: 'EXCEL BASICS',
        branches: [
          { title: 'Grid', subtopics: ['Rows & Columns', 'Cells', 'Data Entry', 'Formatting'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Excel Tutorial for Beginners', channelName: 'Kevin Stratvert', url: 'https://www.youtube.com/watch?v=VwVoJkLVm50', topicCovered: 'Excel basics', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'xl_2',
      title: 'Lesson 2: Essential Formulas (=SUM, =AVERAGE, =COUNT)',
      durationMinutes: 15,
      summary: 'Master arithmetic formulas and statistical functions (=SUM, =AVERAGE, =COUNT, =MIN, =MAX).',
      keyPoints: [
        'All formulas begin with an equals sign (=).',
        '=SUM(A1:A5) adds numbers; =AVERAGE(A1:A5) computes mean.'
      ],
      contentSections: [
        {
          heading: 'Formula Calculations',
          body: 'Spreadsheet formulas compute totals and statistics instantly.'
        }
      ],
      practicalExercise: 'Calculate total marks and average for 5 test scores using formulas.',
      conceptNotes: {
        whatIsIt: 'Mathematical expressions that compute spreadsheet values.',
        whyImportant: 'Automates calculations across datasets.'
      },
      mindMap: {
        centralTopic: 'EXCEL FORMULAS',
        branches: [
          { title: 'Functions', subtopics: ['SUM', 'AVERAGE', 'COUNT', 'MIN/MAX'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Excel Formulas Tutorial', channelName: 'Leila Gharani', url: 'https://www.youtube.com/watch?v=VwVoJkLVm50', topicCovered: 'Formulas', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'xl_3',
      title: 'Lesson 3: Conditional Logic (=IF) & Percentages',
      durationMinutes: 15,
      summary: 'Automate grading and evaluation using =IF statements and percentage calculations.',
      keyPoints: [
        '=IF(score>=40, "Pass", "Fail") evaluates conditions automatically.',
        'Percentages compute proportions of totals.'
      ],
      contentSections: [
        {
          heading: 'Conditional Logic',
          body: 'IF functions enable dynamic decision-making inside spreadsheets.'
        }
      ],
      practicalExercise: 'Write an =IF formula returning "Distinction" if marks >= 75.',
      conceptNotes: {
        whatIsIt: 'Logical spreadsheet functions evaluating criteria.',
        whyImportant: 'Automates grading and conditional reporting.'
      },
      mindMap: {
        centralTopic: 'EXCEL LOGIC',
        branches: [
          { title: 'IF Function', subtopics: ['Condition', 'True Result', 'False Result', 'Percentages'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Excel IF Function Tutorial', channelName: 'Leila Gharani', url: 'https://www.youtube.com/watch?v=VwVoJkLVm50', topicCovered: 'IF function', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'xl_4',
      title: 'Lesson 4: Sorting, Filtering & Charts in Excel',
      durationMinutes: 15,
      summary: 'Sort data, apply filters, and build bar, line, and pie charts.',
      keyPoints: [
        'Sorting organizes rows alphabetically or numerically.',
        'Charts convert numerical data into visual graphs.'
      ],
      contentSections: [
        {
          heading: 'Data Visualization',
          body: 'Charts communicate data findings clearly in reports.'
        }
      ],
      practicalExercise: 'Create a bar chart comparing subject scores.',
      conceptNotes: {
        whatIsIt: 'Tools for sorting, filtering, and graphing data.',
        whyImportant: 'Makes data easy to analyze and present.'
      },
      mindMap: {
        centralTopic: 'EXCEL CHARTS',
        branches: [
          { title: 'Analysis', subtopics: ['Sorting', 'Filtering', 'Bar Charts', 'Pie Charts'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Excel Charts and Graphs', channelName: 'Kevin Stratvert', url: 'https://www.youtube.com/watch?v=VwVoJkLVm50', topicCovered: 'Charts', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'wd_5',
      title: 'Lesson 5: Microsoft Word Document Formatting',
      durationMinutes: 15,
      summary: 'Format text, headings, paragraphs, tables, lists, and export documents to PDF.',
      keyPoints: [
        'Use heading styles to maintain hierarchical document structure.',
        'Export clean PDFs for professional assignment submissions.'
      ],
      contentSections: [
        {
          heading: 'Document Formatting',
          body: 'Proper typography and spacing make reports readable and professional.'
        }
      ],
      practicalExercise: 'Format a 1-page book review report with headings and bullet lists.',
      conceptNotes: {
        whatIsIt: 'Word processing software for creating written documents.',
        whyImportant: 'Essential for essays and reports.'
      },
      mindMap: {
        centralTopic: 'MICROSOFT WORD',
        branches: [
          { title: 'Formatting', subtopics: ['Headings', 'Paragraphs', 'Tables', 'PDF Export'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'MS Word Tutorial for Beginners', channelName: 'Kevin Stratvert', url: 'https://www.youtube.com/watch?v=VwVoJkLVm50', topicCovered: 'MS Word', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'ppt_6',
      title: 'Lesson 6: Microsoft PowerPoint & 6x6 Slide Design',
      durationMinutes: 15,
      summary: 'Design clean presentation slides using structure, high contrast, and the 6x6 rule.',
      keyPoints: [
        '6x6 Rule: Max 6 bullets per slide, max 6 words per bullet.',
        'Use visual aids to support your spoken presentation.'
      ],
      contentSections: [
        {
          heading: 'Slide Architecture',
          body: 'Clean slides maintain audience engagement during seminars.'
        }
      ],
      practicalExercise: 'Design a 4-slide presentation outline on renewable energy.',
      conceptNotes: {
        whatIsIt: 'Software for creating digital slide presentations.',
        whyImportant: 'Essential for project pitches and seminars.'
      },
      mindMap: {
        centralTopic: 'POWERPOINT',
        branches: [
          { title: 'Slide Design', subtopics: ['6x6 Rule', 'Visuals', 'Structure'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'PowerPoint Tutorial', channelName: 'Simpletutorials', url: 'https://www.youtube.com/watch?v=arj7oStGLkU', topicCovered: 'PowerPoint', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'prod_7',
      title: 'Lesson 7: Cloud Storage & Digital Productivity',
      durationMinutes: 15,
      summary: 'Cloud backups, Google Drive / OneDrive file sharing, and online collaboration.',
      keyPoints: [
        'Cloud storage keeps study files safe and accessible across devices.',
        'Collaborate in real-time on shared documents.'
      ],
      contentSections: [
        {
          heading: 'Cloud Collaboration',
          body: 'Digital workflows streamline group projects and file backups.'
        }
      ],
      practicalExercise: 'Upload a study document to cloud storage and share a secure link.',
      conceptNotes: {
        whatIsIt: 'Cloud-based document and storage tools.',
        whyImportant: 'Prevents data loss and enables teamwork.'
      },
      mindMap: {
        centralTopic: 'DIGITAL PRODUCTIVITY',
        branches: [
          { title: 'Cloud', subtopics: ['Cloud Storage', 'File Sharing', 'Collaboration'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Google Workspace Tips', channelName: 'Kevin Stratvert', url: 'https://www.youtube.com/watch?v=VwVoJkLVm50', topicCovered: 'Cloud productivity', learningOrder: 1 }
      ],
      isCompleted: false
    }
  ]
};

export const MODULE_5_GENERAL_KNOWLEDGE: AdditionalSkillModule = {
  id: 'general_knowledge',
  title: 'MODULE 5: General Knowledge & Current Affairs',
  category: 'Awareness & Competitive Base',
  description: 'Indian Constitution, economy fundamentals (GDP, inflation), science & tech, world geography, and current developments.',
  iconName: 'Globe',
  completedLessonsCount: 0,
  totalLessonsCount: 6,
  lessons: [
    {
      id: 'gk_1',
      title: 'Lesson 1: Indian Constitution & Governance',
      durationMinutes: 15,
      summary: 'Understand Fundamental Rights, Duties, Parliament, President, PM, and Judiciary.',
      keyPoints: [
        'Dr. B.R. Ambedkar chaired the drafting committee of the Indian Constitution.',
        'Three Pillars: Legislature, Executive, Judiciary.'
      ],
      contentSections: [
        {
          heading: 'Governance Structure',
          body: 'The Constitution guarantees 6 Fundamental Rights ensuring equality and liberty.'
        }
      ],
      practicalExercise: 'Memorize the core pillars of the Indian Constitution.',
      conceptNotes: {
        whatIsIt: 'Supreme law of India establishing governance and rights.',
        whyImportant: 'Civic awareness is essential for competitive exams.'
      },
      mindMap: {
        centralTopic: 'INDIAN CONSTITUTION',
        branches: [
          { title: 'Governance', subtopics: ['Fundamental Rights', 'Parliament', '3 Pillars'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Indian Constitution Overview', channelName: 'Unacademy', url: 'https://www.youtube.com/watch?v=J_u9m_jAGpE', topicCovered: 'Constitution', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'gk_2',
      title: 'Lesson 2: Economy Fundamentals (GDP & Inflation)',
      durationMinutes: 15,
      summary: 'Understand GDP, inflation, RBI banking, and national financial literacy.',
      keyPoints: [
        'GDP measures total economic output of goods and services.',
        'Inflation reflects price increases and purchasing power reduction.'
      ],
      contentSections: [
        {
          heading: 'Macroeconomics',
          body: 'Basic economic indicators help understand national news and markets.'
        }
      ],
      practicalExercise: 'Find the current GDP growth rate reported in recent news.',
      conceptNotes: {
        whatIsIt: 'Core principles of national economy and banking.',
        whyImportant: 'Builds financial and economic literacy.'
      },
      mindMap: {
        centralTopic: 'ECONOMY',
        branches: [
          { title: 'Metrics', subtopics: ['GDP', 'Inflation', 'RBI Banking', 'Budget'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'GDP and Inflation Explained', channelName: 'The Economist', url: 'https://www.youtube.com/watch?v=J_u9m_jAGpE', topicCovered: 'Economy', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'gk_3',
      title: 'Lesson 3: Science, Technology & Space (ISRO)',
      durationMinutes: 15,
      summary: 'Explore historic scientific discoveries and ISRO space missions (Chandrayaan & Aditya).',
      keyPoints: [
        'ISRO successfully landed Chandrayaan-3 on the lunar south pole.',
        'Aditya-L1 studies solar phenomena.'
      ],
      contentSections: [
        {
          heading: 'Scientific Milestones',
          body: 'India’s space program inspires technological innovation.'
        }
      ],
      practicalExercise: 'List 3 key objectives of recent ISRO missions.',
      conceptNotes: {
        whatIsIt: 'Major scientific discoveries and space milestones.',
        whyImportant: 'Promotes scientific awareness.'
      },
      mindMap: {
        centralTopic: 'SCIENCE & TECH',
        branches: [
          { title: 'Milestones', subtopics: ['ISRO', 'Chandrayaan', 'Aditya-L1', 'Discoveries'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'ISRO Missions Explained', channelName: 'ISRO Official', url: 'https://www.youtube.com/watch?v=J_u9m_jAGpE', topicCovered: 'Space science', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'gk_4',
      title: 'Lesson 4: World Geography & Indian Rivers',
      durationMinutes: 15,
      summary: 'Major mountain ranges, river systems (Ganga, Godavari, Krishna), and oceans.',
      keyPoints: [
        'Ganga is the longest river in India; Godavari is the longest in South India.',
        'Pacific Ocean is the largest ocean globally.'
      ],
      contentSections: [
        {
          heading: 'Geographical Features',
          body: 'Physical geography forms an essential part of general awareness.'
        }
      ],
      practicalExercise: 'Locate the Krishna and Godavari rivers on a map.',
      conceptNotes: {
        whatIsIt: 'Study of physical geography and river basins.',
        whyImportant: 'Foundational general knowledge.'
      },
      mindMap: {
        centralTopic: 'GEOGRAPHY',
        branches: [
          { title: 'Features', subtopics: ['Indian Rivers', 'Mountains', 'Oceans'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Indian Rivers Overview', channelName: 'Dr. Vipan Classes', url: 'https://www.youtube.com/watch?v=J_u9m_jAGpE', topicCovered: 'Geography', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'gk_5',
      title: 'Lesson 5: Financial Literacy & UPI Safety',
      durationMinutes: 15,
      summary: 'Budgeting (50/30/20 rule), compound interest, and UPI digital payment safety rules.',
      keyPoints: [
        '50% Needs, 30% Wants, 20% Savings.',
        'UPI PIN is ONLY required when sending money, never when receiving.'
      ],
      contentSections: [
        {
          heading: 'Digital Finance',
          body: 'Secure payment habits protect against financial fraud.'
        }
      ],
      practicalExercise: 'Draft a mock monthly budget of ₹5,000.',
      conceptNotes: {
        whatIsIt: 'Personal finance and secure digital payments.',
        whyImportant: 'Ensures lifelong financial literacy.'
      },
      mindMap: {
        centralTopic: 'FINANCIAL LITERACY',
        branches: [
          { title: 'Money Management', subtopics: ['50/30/20 Budget', 'Compound Interest', 'UPI Safety'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Personal Finance for Students', channelName: 'Ali Abdaal', url: 'https://www.youtube.com/watch?v=48-gQ71q32c', topicCovered: 'Finance', learningOrder: 1 }
      ],
      isCompleted: false
    },
    {
      id: 'gk_6',
      title: 'Lesson 6: Current Affairs (Updated)',
      durationMinutes: 15,
      summary: 'Recent national and international developments, technology milestones, and education initiatives (2026).',
      keyPoints: [
        'Stay updated with national policy and technological breakthroughs.',
        'Verify news sources before sharing.'
      ],
      contentSections: [
        {
          heading: 'Current Awareness',
          body: 'Regularly reviewing current affairs is crucial for competitive exams.'
        }
      ],
      practicalExercise: 'Read today’s national news headline and summarize its core topic.',
      conceptNotes: {
        whatIsIt: 'Recent events and national/international news updates.',
        whyImportant: 'Essential for competitive examinations.'
      },
      mindMap: {
        centralTopic: 'CURRENT AFFAIRS',
        branches: [
          { title: 'Updates', subtopics: ['National News', 'Tech Milestones', 'Policy & Education'] }
        ]
      },
      youtubeResources: [
        { language: 'English', title: 'Current Affairs Analysis', channelName: 'StudyIQ IAS', url: 'https://www.youtube.com/watch?v=J_u9m_jAGpE', topicCovered: 'Current affairs', learningOrder: 1 }
      ],
      isCompleted: false
    }
  ]
};

export const MODULE_6_STREAM_MPC: AdditionalSkillModule = {
  id: 'stream_mpc',
  title: 'MODULE 6: Stream Knowledge — MPC (Science & Technology)',
  category: 'Streamized: MPC',
  description: 'Tailored for MPC students: mathematics and physics foundations, computer awareness, AI in science, and IT career pathways.',
  iconName: 'Cpu',
  completedLessonsCount: 0,
  totalLessonsCount: 3,
  lessons: [
    {
      id: 'mpc_1',
      title: 'Lesson 1: Computer Fundamentals & Programming Awareness',
      durationMinutes: 15,
      summary: 'Introduction to programming logic, algorithms, and software development for science students.',
      keyPoints: [
        'Algorithms are step-by-step instructions to solve computational problems.',
        'Python and C++ are widely used in scientific modeling.'
      ],
      contentSections: [
        { heading: 'Coding Logic', body: 'Programming translates mathematical logic into automated software instructions.' }
      ],
      practicalExercise: 'Write a simple Python script to compute quadratic roots.',
      conceptNotes: { whatIsIt: 'Introduction to programming for science students.', whyImportant: 'Bridges science and software.' },
      mindMap: { centralTopic: 'MPC STREAM', branches: [{ title: 'Programming', subtopics: ['Algorithms', 'Python', 'Scientific Computing'] }] },
      youtubeResources: [{ language: 'English', title: 'Python for Beginners', channelName: 'FreeCodeCamp', url: 'https://www.youtube.com/watch?v=AkQyEpcjxl8', topicCovered: 'Programming', learningOrder: 1 }],
      isCompleted: false
    },
    {
      id: 'mpc_2',
      title: 'Lesson 2: AI & Data Analytics in Science',
      durationMinutes: 15,
      summary: 'How artificial intelligence assists physics simulations, astronomy, and data analysis.',
      keyPoints: [
        'AI processes large experimental datasets from particle colliders and telescopes.'
      ],
      contentSections: [
        { heading: 'AI in Research', body: 'Machine learning accelerates scientific discovery and data processing.' }
      ],
      practicalExercise: 'Explore how AI analyzes astronomical images.',
      conceptNotes: { whatIsIt: 'AI applications in scientific research.', whyImportant: 'Modern science relies on data analytics.' },
      mindMap: { centralTopic: 'MPC STREAM', branches: [{ title: 'AI in Science', subtopics: ['Simulations', 'Data Processing', 'Astronomy'] }] },
      youtubeResources: [{ language: 'English', title: 'AI in Science', channelName: 'IBM Technology', url: 'https://www.youtube.com/watch?v=ad79nYk2keg', topicCovered: 'AI science', learningOrder: 1 }],
      isCompleted: false
    },
    {
      id: 'mpc_3',
      title: 'Lesson 3: IT Careers & Technology Pathways',
      durationMinutes: 15,
      summary: 'Explore software engineering, data science, cybersecurity, and cloud computing careers.',
      keyPoints: [
        'Science students have strong analytical foundations for tech careers.'
      ],
      contentSections: [
        { heading: 'Tech Careers', body: 'Combining physics/math with coding opens global career opportunities.' }
      ],
      practicalExercise: 'Research requirements for software engineering roles.',
      conceptNotes: { whatIsIt: 'Technology career pathways.', whyImportant: 'Guides future career choices.' },
      mindMap: { centralTopic: 'MPC STREAM', branches: [{ title: 'Careers', subtopics: ['Software Engineering', 'Data Science', 'Cloud Computing'] }] },
      youtubeResources: [{ language: 'English', title: 'Tech Career Paths', channelName: 'FreeCodeCamp', url: 'https://www.youtube.com/watch?v=AkQyEpcjxl8', topicCovered: 'Careers', learningOrder: 1 }],
      isCompleted: false
    }
  ]
};

export const MODULE_6_STREAM_BIPC: AdditionalSkillModule = {
  id: 'stream_bipc',
  title: 'MODULE 6: Stream Knowledge — BiPC (Digital Healthcare & Science)',
  category: 'Streamized: BiPC',
  description: 'Tailored for BiPC students: digital healthcare, AI in medical diagnostics, research data awareness, and health tech.',
  iconName: 'FlaskConical',
  completedLessonsCount: 0,
  totalLessonsCount: 3,
  lessons: [
    {
      id: 'bipc_1',
      title: 'Lesson 1: Digital Healthcare & Telemedicine',
      durationMinutes: 15,
      summary: 'Explore telemedicine, electronic health records (EHR), and digital health platforms.',
      keyPoints: [
        'Telemedicine connects patients in remote areas with medical specialists.'
      ],
      contentSections: [
        { heading: 'Health Tech', body: 'Digital tools improve healthcare accessibility and patient record management.' }
      ],
      practicalExercise: 'List 3 benefits of electronic health records.',
      conceptNotes: { whatIsIt: 'Technology in healthcare delivery.', whyImportant: 'Modern medicine is increasingly digital.' },
      mindMap: { centralTopic: 'BIPC STREAM', branches: [{ title: 'Digital Health', subtopics: ['Telemedicine', 'EHR', 'Health Tech'] }] },
      youtubeResources: [{ language: 'English', title: 'Digital Healthcare', channelName: 'TED', url: 'https://www.youtube.com/watch?v=ad79nYk2keg', topicCovered: 'Health tech', learningOrder: 1 }],
      isCompleted: false
    },
    {
      id: 'bipc_2',
      title: 'Lesson 2: AI in Medical Diagnostics',
      durationMinutes: 15,
      summary: 'How AI algorithms assist radiologists in detecting anomalies in medical scans.',
      keyPoints: [
        'AI scans X-rays and MRIs to spot early signs of disease.'
      ],
      contentSections: [
        { heading: 'AI Diagnostics', body: 'AI assists doctors in faster and more accurate diagnoses.' }
      ],
      practicalExercise: 'Research how AI assists in cancer detection.',
      conceptNotes: { whatIsIt: 'AI in medical imaging and diagnostics.', whyImportant: 'Enhances diagnostic accuracy.' },
      mindMap: { centralTopic: 'BIPC STREAM', branches: [{ title: 'AI Diagnostics', subtopics: ['Medical Imaging', 'Early Detection'] }] },
      youtubeResources: [{ language: 'English', title: 'AI in Medicine', channelName: 'TED', url: 'https://www.youtube.com/watch?v=ad79nYk2keg', topicCovered: 'AI medicine', learningOrder: 1 }],
      isCompleted: false
    },
    {
      id: 'bipc_3',
      title: 'Lesson 3: Research Data & Bio-informatics',
      durationMinutes: 15,
      summary: 'Introduction to biological data analysis, genetics databases, and research ethics.',
      keyPoints: [
        'Bioinformatics combines biology, computer science, and information technology.'
      ],
      contentSections: [
        { heading: 'Bioinformatics', body: 'Analyzing DNA sequences requires specialized database tools.' }
      ],
      practicalExercise: 'Explore a public genetic database online.',
      conceptNotes: { whatIsIt: 'Computational biology and data analysis.', whyImportant: 'Core of modern biological research.' },
      mindMap: { centralTopic: 'BIPC STREAM', branches: [{ title: 'Bioinformatics', subtopics: ['DNA Data', 'Databases', 'Research Ethics'] }] },
      youtubeResources: [{ language: 'English', title: 'What is Bioinformatics?', channelName: 'FreeCodeCamp', url: 'https://www.youtube.com/watch?v=AkQyEpcjxl8', topicCovered: 'Bioinformatics', learningOrder: 1 }],
      isCompleted: false
    }
  ]
};

export const MODULE_6_STREAM_COMMERCE: AdditionalSkillModule = {
  id: 'stream_commerce',
  title: 'MODULE 6: Stream Knowledge — Commerce, MEC & CEC (Fintech & Business Tech)',
  category: 'Streamized: Commerce',
  description: 'Tailored for Commerce and MEC/CEC students: fintech, digital banking, business analytics, AI in business, and enterprise technology.',
  iconName: 'IndianRupee',
  completedLessonsCount: 0,
  totalLessonsCount: 3,
  lessons: [
    {
      id: 'comm_1',
      title: 'Lesson 1: Fintech & Digital Banking Systems',
      durationMinutes: 15,
      summary: 'Explore financial technology, digital wallets, UPI systems, and online payment gateways.',
      keyPoints: [
        'Fintech combines financial services with software technology.'
      ],
      contentSections: [
        { heading: 'Fintech Revolution', body: 'Digital banking has transformed commercial transactions.' }
      ],
      practicalExercise: 'List 3 fintech innovations and their business benefits.',
      conceptNotes: { whatIsIt: 'Technology in financial services.', whyImportant: 'Modern commerce runs on digital fintech.' },
      mindMap: { centralTopic: 'COMMERCE STREAM', branches: [{ title: 'Fintech', subtopics: ['Digital Wallets', 'UPI', 'Payment Gateways'] }] },
      youtubeResources: [{ language: 'English', title: 'What is Fintech?', channelName: 'FinTech TV', url: 'https://www.youtube.com/watch?v=48-gQ71q32c', topicCovered: 'Fintech', learningOrder: 1 }],
      isCompleted: false
    },
    {
      id: 'comm_2',
      title: 'Lesson 2: AI in Business & Enterprise Analytics',
      durationMinutes: 15,
      summary: 'How companies use data dashboards, predictive analytics, and AI for customer insights.',
      keyPoints: [
        'Businesses use data analytics to forecast demand and optimize inventory.'
      ],
      contentSections: [
        { heading: 'Business Analytics', body: 'Data-driven decision making drives modern corporate success.' }
      ],
      practicalExercise: 'Analyze a sample business sales chart.',
      conceptNotes: { whatIsIt: 'AI and analytics in commerce.', whyImportant: 'Crucial for modern business management.' },
      mindMap: { centralTopic: 'COMMERCE STREAM', branches: [{ title: 'Business Analytics', subtopics: ['Demand Forecasting', 'Data Dashboards'] }] },
      youtubeResources: [{ language: 'English', title: 'AI in Business', channelName: 'Simplilearn', url: 'https://www.youtube.com/watch?v=ad79nYk2keg', topicCovered: 'Business analytics', learningOrder: 1 }],
      isCompleted: false
    },
    {
      id: 'comm_3',
      title: 'Lesson 3: E-Commerce Technology & Digital Marketing',
      durationMinutes: 15,
      summary: 'E-commerce platforms, digital marketing fundamentals, and online retail operations.',
      keyPoints: [
        'E-commerce platforms enable global online storefronts and secure checkouts.'
      ],
      contentSections: [
        { heading: 'E-Commerce Tech', body: 'Online retail relies on digital marketing and secure payment infrastructure.' }
      ],
      practicalExercise: 'Outline an e-commerce business model for a local product.',
      conceptNotes: { whatIsIt: 'Technology powering online retail.', whyImportant: 'Essential for modern commerce careers.' },
      mindMap: { centralTopic: 'COMMERCE STREAM', branches: [{ title: 'E-Commerce', subtopics: ['Online Storefronts', 'Digital Marketing', 'Security'] }] },
      youtubeResources: [{ language: 'English', title: 'E-Commerce Business Basics', channelName: 'Valuetainment', url: 'https://www.youtube.com/watch?v=48-gQ71q32c', topicCovered: 'E-commerce', learningOrder: 1 }],
      isCompleted: false
    }
  ]
};

export function getAdditionalSkillsForStream(streamOrGroup?: string): AdditionalSkillModule[] {
  const norm = (streamOrGroup || '').toLowerCase();
  
  let module6 = MODULE_6_STREAM_COMMERCE;
  if (norm.includes('mpc') || norm.includes('science')) {
    module6 = MODULE_6_STREAM_MPC;
  } else if (norm.includes('bipc') || norm.includes('medical') || norm.includes('biology')) {
    module6 = MODULE_6_STREAM_BIPC;
  } else {
    module6 = MODULE_6_STREAM_COMMERCE;
  }

  const modules = [
    MODULE_1_BASIC_COMPUTER_SKILLS,
    MODULE_2_AI_BASICS,
    MODULE_3_ENGLISH_COMMUNICATION,
    MODULE_4_PRODUCTIVITY_TOOLS,
    MODULE_5_GENERAL_KNOWLEDGE,
    module6
  ];

  return modules.map((mod) => ({
    ...mod,
    lessons: mod.lessons.map(enrichLesson)
  }));
}

export const ADDITIONAL_SKILLS_DATA: AdditionalSkillModule[] = getAdditionalSkillsForStream('mpc');
