import { StudentProfile } from '../types';
import {
  DegreeCatalogKey,
  DiplomaBranchKey,
  resolveDegreeCatalogKey,
  resolveDiplomaBranchInfo,
  resolveStudentAcademicCategory,
  StudentAcademicCategory
} from '../utils/studentEligibility';

export interface AcademicTermInfo {
  termKey: string;
  termLabel: string;
  shortLabel: string;
  termIndex: number;
  totalTerms: number;
  yearOfStudy: string;
  yearNumber: number;
  semesterNumber?: number;
  academicYear: string;
  activeSubjects: string[];
  curriculumSource: string;
  isUnsupportedOrCustom?: boolean;
}

export interface AcademicProgressionMilestone {
  id: string;
  studentId: string;
  fromTermKey: string;
  fromTermLabel: string;
  toTermKey: string;
  toTermLabel: string;
  academicYear: string;
  progressedAt: string;
  quizzesTakenInPreviousTerm: number;
  averageScoreInPreviousTerm: number;
  note?: string;
}

export interface AcademicCalendarConfig {
  autoReminderEnabled: boolean;
  oddSemesterStartMonth: number; // e.g. 7 (July) or 11 (November)
  evenSemesterStartMonth: number; // e.g. 1 (January)
  verifiedAcademicYear: string;
  lastDismissedNoticeKey?: string;
}

const STORAGE_KEYS = {
  MILESTONES: 'pathfinder_academic_milestones_v1',
  CALENDAR_CONFIG: 'pathfinder_academic_calendar_config_v1'
};

// ---------------------------------------------------------------------------
// 1. DEGREE SEMESTER SUBJECT MAPPINGS (B.Com, BBA, BCA, B.Tech, B.Sc, BA)
// ---------------------------------------------------------------------------

export const BCOM_SEMESTER_SUBJECTS: Record<number, string[]> = {
  1: [
    'Financial Accounting & Double-Entry Principles',
    'Business Organization & Management',
    'Practical Excel for Business',
    'Principles of Microeconomics',
    'Commercial Arithmetic & Business Ratios',
    'AI Tools for Office Productivity'
  ],
  2: [
    'Advanced Accounting & Depreciation',
    'Business Law & Contracts',
    'Advanced Excel & Financial Modeling',
    'Banking Operations & Digital Payments',
    'Macroeconomic Environment & Inflation',
    'Business Communication & Reporting'
  ],
  3: [
    'Tally Prime & Voucher Accounting',
    'Cost Accounting Foundations',
    'Input Tax Credit & GST Filing',
    'Corporate Law & Governance',
    'Power BI for Commerce & Sales Dashboards',
    'Business Statistics & Regression'
  ],
  4: [
    'GST & TDS E-Filing Practice',
    'Management Accounting & Variance Analysis',
    'Auditing Principles & Internal Controls',
    'Tableau Business Storyboarding',
    'Capital Markets & SEBI Compliance',
    'Financial Analytics in Python'
  ],
  5: [
    'Advanced Corporate Financial Reporting (Ind AS)',
    'Direct Taxation (Income Tax Computation)',
    'Financial Statement Modeling (3-Statement)',
    'Cloud ERP & SAP/Zoho Books',
    'Working Capital Management & Cash Flow',
    'FinTech & Payment Gateway Reconciliation'
  ],
  6: [
    'International Trade & Foreign Exchange',
    'Financial Risk & Portfolio Management',
    'Strategic Cost Management',
    'Corporate Tax Planning',
    'Capstone Accounting Portfolio',
    'E-Commerce Operations & Supply Chain Commerce'
  ]
};

export const BBA_SEMESTER_SUBJECTS: Record<number, string[]> = {
  1: [
    'Principles of Management & Organizational Behavior',
    'Business Communication & Storylining',
    'Financial Accounting for Managers',
    'Business Economics & Market Forces',
    'Business Mathematics & Decision Logic',
    'Digital Productivity & AI for Managers'
  ],
  2: [
    'Marketing Management & Consumer Insights',
    'Organizational Psychology & Leadership',
    'Business Law & Ethics',
    'Human Resource Management Fundamentals',
    'Business Statistics & Probability',
    'Spreadsheet Modeling & Data Visualization'
  ],
  3: [
    'Tally Prime for Business Executives',
    'Corporate Finance & Capital Budgeting',
    'Operations Management & Logistics',
    'Research Methodology & Market Surveys',
    'Power BI Executive Dashboards',
    'Digital Marketing Strategy & SEO'
  ],
  4: [
    'Strategic Management & Industry Analysis',
    'Consumer Behavior & Brand Positioning',
    'Financial Statement Analysis & Ratios',
    'Tableau for Business Insights',
    'Business Taxation & Regulatory Compliance',
    'CRM & Customer Success Systems'
  ],
  5: [
    'Investment Analysis & Portfolio Management',
    'Supply Chain Management & Six Sigma',
    'HR Analytics & Talent Acquisition',
    'Entrepreneurship & Startup Venture Planning',
    'Business Analytics with Python',
    'International Business Operations'
  ],
  6: [
    'Corporate Governance & Business Ethics',
    'Project Management (Agile & PMP Basics)',
    'Digital Business Models & Platform Strategy',
    'Capstone Management Strategy Simulation',
    'Leadership & Crisis Management',
    'Consulting Frameworks & Problem Solving'
  ]
};

export const BCA_SEMESTER_SUBJECTS: Record<number, string[]> = {
  1: [
    'Computer Fundamentals & Digital Logic',
    'Programming in C & Problem Solving',
    'Mathematical Foundations for Computing',
    'Web Technology Basics (HTML5/CSS3)',
    'Office Automation & Linux Command Line',
    'Python Programming Intro'
  ],
  2: [
    'Object-Oriented Programming (Java / C++)',
    'Data Structures & Arrays/Lists/Trees',
    'Discrete Mathematics & Graph Theory',
    'Database Management Systems (SQL & Relational Models)',
    'Computer Organization & Architecture',
    'UI/UX & Responsive Web Design'
  ],
  3: [
    'Design & Analysis of Algorithms',
    'Advanced Java & Enterprise Frameworks',
    'Operating Systems (Linux & Process Scheduling)',
    'Computer Networks & TCP/IP',
    'Software Engineering & Agile',
    'Full-Stack Web Development (MERN / Django)'
  ],
  4: [
    'Python for Data Science & Numerical Methods',
    'Database Administration & NoSQL',
    'Mobile Application Development (Android/Flutter)',
    'Information & Cyber Security Fundamentals',
    'Computer Graphics & Multimedia',
    'Cloud Computing Basics (AWS/GCP)'
  ],
  5: [
    'Artificial Intelligence & Search Algorithms',
    'Machine Learning Foundations',
    'Web Services & REST APIs',
    'DevOps & CI/CD Pipelines',
    'Software Testing & Quality Assurance',
    'Data Mining & Warehousing'
  ],
  6: [
    'Deep Learning & Neural Networks',
    'Internet of Things (IoT) & Embedded Systems',
    'Blockchain Technology & Cryptography',
    'Big Data Analytics',
    'Capstone Software Engineering Project',
    'IT Project Management & Professional Ethics'
  ]
};

export const BTECH_SEMESTER_SUBJECTS: Record<number, string[]> = {
  1: [
    'Engineering Mathematics I (Calculus & Linear Algebra)',
    'Engineering Physics',
    'Basic Electrical & Electronics Engineering',
    'Programming for Problem Solving (C/Python)',
    'Engineering Graphics & Design',
    'Environmental Science'
  ],
  2: [
    'Engineering Mathematics II (Differential Equations)',
    'Engineering Chemistry',
    'Data Structures & Algorithms',
    'Basic Mechanical Engineering & Mechanics',
    'English Communication & Technical Writing',
    'Workshop / Manufacturing Practice'
  ],
  3: [
    'Discrete Mathematics & Probability',
    'Digital Logic & Microprocessors',
    'Object-Oriented Design & C++',
    'Computer Organization & Architecture',
    'Core Branch Applied Engineering Theory',
    'Environmental Safety & Engineering Ethics'
  ],
  4: [
    'Design & Analysis of Algorithms',
    'Relational Database Management Systems (SQL)',
    'Operating Systems & System Programming',
    'Computer Networks & Network Protocols',
    'Branch Applied Engineering Practicum',
    'Professional Communication'
  ],
  5: [
    'Formal Languages & Automata Theory',
    'Software Engineering & Agile Methodology',
    'Machine Learning Foundations',
    'Web Technologies & Distributed Systems',
    'Core Branch Specialization Lab',
    'Open Elective I'
  ],
  6: [
    'Compiler Design',
    'Cloud Computing Architecture',
    'Cyber Security & Cryptography',
    'Internet of Things (IoT) & Embedded Systems',
    'Branch Elective II',
    'Mini-Project / Design Clinic'
  ],
  7: [
    'Distributed Systems & Big Data',
    'High Performance Computing',
    'Mobile Computing & Wireless Systems',
    'Industry Elective III',
    'Professional Elective IV',
    'Industrial Internship & Capstone Phase 1'
  ],
  8: [
    'Major Capstone Engineering Project',
    'Seminar & Technical Publishing',
    'Industrial Automation & Robotics',
    'Enterprise Architecture & Systems Engineering',
    'Engineering Economics & Project Management'
  ]
};

export const BSC_SEMESTER_SUBJECTS: Record<number, string[]> = {
  1: [
    'Calculus, Matrices & Analytical Geometry',
    'Mechanics & Properties of Matter',
    'Inorganic & Organic Chemistry Foundations',
    'Scientific Computing & Spreadsheet Data',
    'Cell Biology & Genetics Foundations',
    'Communication Skills & Ethics'
  ],
  2: [
    'Differential Equations & Real Analysis',
    'Electricity, Magnetism & Electromagnetic Waves',
    'Physical Chemistry & Chemical Thermodynamics',
    'Python for Scientific Problem Solving',
    'Biochemistry & Molecular Biology Basics',
    'Environmental Science'
  ],
  3: [
    'Linear Algebra & Group Theory',
    'Thermal Physics & Statistical Mechanics',
    'Coordination Chemistry & Organic Reactions',
    'Probability Distributions & Sampling',
    'Microbiology & Analytical Instrumentation',
    'Domain Specialization Core I'
  ],
  4: [
    'Numerical Methods & Computer Programming',
    'Optics, Lasers & Modern Physics',
    'Spectroscopy & Instrumental Chemical Analysis',
    'Statistical Inference & Hypothesis Testing',
    'Immunology & Applied Biotechnology',
    'Domain Specialization Core II'
  ],
  5: [
    'Quantum Mechanics & Atomic Spectra',
    'Advanced Organic Synthesis & Reaction Mechanisms',
    'Complex Analysis & Mathematical Physics',
    'Applied Data Analysis & Machine Learning Intro',
    'Ecology, Bioethics & Research Methodology',
    'Discipline Elective I'
  ],
  6: [
    'Solid State Physics & Material Science',
    'Industrial & Environmental Chemistry',
    'Operations Research & Linear Programming',
    'Scientific Research Project / Dissertation',
    'Advanced Laboratory Practicum',
    'Discipline Elective II'
  ]
};

export const BA_SEMESTER_SUBJECTS: Record<number, string[]> = {
  1: [
    'Principles of Microeconomics',
    'Political Theory & Ideas',
    'Ancient & Classical Civilizations',
    'Introduction to Sociology',
    'Academic Reading, Writing & Logic',
    'Language & Communication'
  ],
  2: [
    'Principles of Macroeconomics',
    'Indian Government & Constitutional Polity',
    'Medieval Indian & World History',
    'Social Institutions, Culture & Stratification',
    'Public Administration & Governance',
    'Applied Ethics & Environmental Studies'
  ],
  3: [
    'Development Economics & Economic Growth',
    'Comparative Politics & Global Governance',
    'Early Modern History & Renaissance',
    'Sociological Theory (Classical Thinkers)',
    'Statistical Methods for Social Sciences',
    'Elective Discipline I'
  ],
  4: [
    'Public Finance, Fiscal Policy & Taxation',
    'International Relations & Diplomacy',
    'Modern Indian History (Colonial Rule to Freedom)',
    'Social Research Methodology & Field Surveys',
    'Media, Public Opinion & Democracy',
    'Elective Discipline II'
  ],
  5: [
    'International Economics, Trade & WTO',
    'Western & Indian Political Thought',
    'Contemporary World History (Post-1945)',
    'Applied Sociology & Social Policy',
    'Human Rights, Law & Social Justice',
    'Research Seminar & Paper Writing'
  ],
  6: [
    'Indian Economic Policy & Structural Reforms',
    'Global Geopolitics & Multilateral Institutions',
    'Historiography & Archival Research',
    'Urban & Rural Development Studies',
    'Undergraduate Research Dissertation / Project',
    'Civil Society, NGOs & Public Policy Advocacy'
  ]
};

// ---------------------------------------------------------------------------
// 2. MBA SEMESTER SUBJECT MAPPINGS (4 Semesters)
// ---------------------------------------------------------------------------

export const MBA_SEMESTER_SUBJECTS: Record<number, string[]> = {
  1: [
    'Managerial Economics & Market Structure',
    'Financial Reporting, Statement Analysis & Costing',
    'Organizational Behavior & Executive Leadership',
    'Marketing Management & Consumer Insights',
    'Quantitative Techniques & Business Statistics',
    'Business Communication, Storylining & AI Strategy'
  ],
  2: [
    'Corporate Finance & Capital Budgeting',
    'Operations Management & Supply Chain Strategy',
    'Human Resource Management & Labor Relations',
    'Business Research Methods & Survey Analytics',
    'Management Information Systems & Enterprise ERP',
    'Strategic Management Foundations'
  ],
  3: [
    'Financial Modeling, DCF Valuation & M&A',
    'Strategic Brand Management & Omnichannel Marketing',
    'HR Analytics, Competency Mapping & Talent Strategy',
    'Logistics Optimization & Procurement Systems',
    'Enterprise AI Governance, FinTech & Business Analytics',
    'Summer Internship Project & Defense'
  ],
  4: [
    'Corporate Governance, Business Ethics & Regulatory Law',
    'Global Strategic Management & International Business',
    'Entrepreneurship, Venture Capital & Business Models',
    'Leadership, Change Management & Crisis Strategy',
    'Executive Strategy Capstone Simulation',
    'Comprehensive Project Dissertation'
  ]
};

// ---------------------------------------------------------------------------
// 3. DIPLOMA / POLYTECHNIC SEMESTER SUBJECT MAPPINGS (6 Semesters)
// ---------------------------------------------------------------------------

export function getDiplomaSemesterSubjects(
  branchKey: DiplomaBranchKey,
  semesterNumber: number
): string[] {
  const sem = Math.min(6, Math.max(1, semesterNumber));

  if (sem === 1) {
    return [
      'Applied Mathematics I (Algebra & Trigonometry)',
      'Applied Physics (Units, Motion & Properties of Matter)',
      'Applied Chemistry (Water, Corrosion & Polymers)',
      'Engineering Graphics / Drawing I',
      'Basic Workshop Practice & Safety',
      'Communication Skills in English'
    ];
  }

  if (sem === 2) {
    return [
      'Applied Mathematics II (Calculus & Vectors)',
      'Applied Physics II (Electricity, Magnetism & Optics)',
      'Engineering Mechanics & Material Science',
      'Computer Fundamentals & Programming Practice',
      'Engineering Workshop & Electrical Practice',
      'Environmental Studies & Disaster Management'
    ];
  }

  switch (branchKey) {
    case 'computer':
      if (sem === 3) {
        return [
          'Data Structures & Algorithms in C/C++',
          'Digital Logic Design & Microprocessors',
          'Object-Oriented Programming (Java)',
          'Computer Hardware & Peripheral Troubleshooting',
          'Quantitative Aptitude & Problem Solving'
        ];
      }
      if (sem === 4) {
        return [
          'Relational Database Management Systems (SQL)',
          'Operating Systems & Linux Command Line',
          'Computer Networks & Internet Protocols',
          'Web Technologies (HTML, CSS, JavaScript)',
          'Logical Reasoning & Technical Aptitude'
        ];
      }
      if (sem === 5) {
        return [
          'Software Engineering & Agile Testing',
          'Python Programming & Scripting',
          'Information & Cyber Security Fundamentals',
          'Industrial Training & Mini Project',
          'AI Literacy & Workplace Readiness'
        ];
      }
      return [
        'Cloud Computing & Mobile Application Basics',
        'Internet of Things (IoT) Practical Systems',
        'Major Capstone Polytechnic Project',
        'Industrial Safety & Professional Ethics',
        'Placement Aptitude & Career Interview Skills'
      ];

    case 'electrical':
      if (sem === 3) {
        return [
          'Electrical Circuit Theory & Network Theorems',
          'DC Machines & Transformers',
          'Electrical & Electronic Measuring Instruments',
          'Analog Electronics Practicum',
          'Quantitative Aptitude & Calculations'
        ];
      }
      if (sem === 4) {
        return [
          'AC Machines & Alternators',
          'Electrical Power Generation & Transmission',
          'Digital Electronics & Logic Circuits',
          'Electrical CAD & Wiring Diagrams',
          'Logical Reasoning & Safety Practices'
        ];
      }
      if (sem === 5) {
        return [
          'Power System Protection & Switchgear',
          'Industrial Automation (PLC & SCADA Basics)',
          'Power Electronics & Electric Motor Drives',
          'Industrial Substation Field Training',
          'Energy Audit & Conservation'
        ];
      }
      return [
        'Electric Vehicle (EV) Systems & Battery Storage',
        'Electrical Utilization & Traction Systems',
        'Major Electrical Engineering Project',
        'Indian Electricity Rules & Field Safety',
        'Technical Placement & Interview Readiness'
      ];

    case 'electronics':
      if (sem === 3) {
        return [
          'Electronic Devices & Circuit Analysis',
          'Digital Electronics & Logic Gates',
          'Electronic Measurements & Transducers',
          'Circuit Simulation & PCB Design Lab',
          'Numerical Aptitude & Problem Solving'
        ];
      }
      if (sem === 4) {
        return [
          'Linear Integrated Circuits (Op-Amps & 555 Timers)',
          'Analog & Digital Communication Engineering',
          'Microprocessors (8085 / 8086) & Peripherals',
          'Electronic Workshop & Soldering Practice',
          'Technical Troubleshooting & Diagnostics'
        ];
      }
      if (sem === 5) {
        return [
          'Microcontrollers & Embedded C (8051 / ARM)',
          'VLSI Design Foundations & VHDL',
          'Industrial Electronics & Control Systems',
          'Wireless Communication & Cellular Networks',
          'Mini-Project / Hardware Design Clinic'
        ];
      }
      return [
        'Internet of Things (IoT) & Smart Sensors',
        'Optical Fiber & Satellite Communication',
        'Major Capstone Electronics Project',
        'Industrial Safety & ISO Standards',
        'Campus Placement Aptitude & Technical Viva'
      ];

    case 'mechanical':
      if (sem === 3) {
        return [
          'Engineering Thermodynamics & Heat Transfer',
          'Mechanics of Solids & Strength of Materials',
          'Manufacturing Technology I (Lathe & Milling)',
          'Mechanical Measurements & Metrology',
          'Workshop Calculations & Aptitude'
        ];
      }
      if (sem === 4) {
        return [
          'Fluid Mechanics & Hydraulic Machinery',
          'Theory of Machines & Mechanisms',
          'Manufacturing Technology II (Welding & Casting)',
          'Computer Aided Machine Drawing (AutoCAD)',
          'Materials Testing & Quality Inspection'
        ];
      }
      if (sem === 5) {
        return [
          'Thermal Engineering & IC Engines',
          'Design of Machine Elements (Fasteners & Shafts)',
          'CNC Machines & Modern Manufacturing',
          'Industrial Engineering & Plant Layout',
          'Industrial Internship & Workshop Safety'
        ];
      }
      return [
        'Automobile Engineering / Mechatronics Elective',
        'Refrigeration & Air Conditioning Systems',
        'Major Capstone Mechanical Project',
        'Industrial Management & Cost Estimation',
        'Core Placement Aptitude & Technical Review'
      ];

    case 'civil':
      if (sem === 3) {
        return [
          'Surveying I (Chain, Compass & Leveling)',
          'Mechanics of Structures & Elasticity',
          'Building Construction & Materials Technology',
          'Civil Engineering Drawing (AutoCAD Plans)',
          'Basic Structural Calculations & Aptitude'
        ];
      }
      if (sem === 4) {
        return [
          'Surveying II (Theodolite & Total Station)',
          'Hydraulics & Fluid Mechanics for Civil Engg',
          'Concrete Technology & Mix Design',
          'Soil Mechanics & Geotechnical Foundations',
          'Quantity Surveying & Estimation Intro'
        ];
      }
      if (sem === 5) {
        return [
          'Design of Reinforced Concrete (RCC) Structures',
          'Transportation Engineering (Highways & Pavements)',
          'Water Supply & Environmental Engineering',
          'Civil Site Supervision & Field Practicum',
          'Construction Planning & Project Management'
        ];
      }
      return [
        'Design of Steel Structures',
        'Sanitary Engineering & Wastewater Treatment',
        'Major Capstone Civil Project',
        'Tenders, Contracts & Specifications',
        'Site Safety & Placement Interview Preparation'
      ];

    default:
      if (sem === 3) {
        return [
          'Core Branch Applied Principles I',
          'Applied Mechanics & Materials',
          'Engineering Calculations & Quantitative Aptitude',
          'Laboratory Practicals & Workshop Testing',
          'Industrial Safety & Documentation'
        ];
      }
      if (sem === 4) {
        return [
          'Core Branch Applied Principles II',
          'Instrumentation & Measurement Systems',
          'Computer Aided Simulation & Drawing',
          'Logical Reasoning & Troubleshooting',
          'Quality Assurance & Inspection'
        ];
      }
      if (sem === 5) {
        return [
          'Advanced Branch Systems & Diagnostics',
          'Industrial Automation & Process Management',
          'Field Internship & Mini Project',
          'Environmental Regulations & Energy Management',
          'Technical Readiness & General Studies'
        ];
      }
      return [
        'Major Applied Polytechnic Capstone',
        'Industrial Plant Operations & Maintenance',
        'Safety Engineering & Professional Ethics',
        'Placement Mock Tests & Technical Viva',
        'Industry Readiness & Presentation Skills'
      ];
  }
}

// ---------------------------------------------------------------------------
// 4. INTERMEDIATE (+2) CLASS 11 vs CLASS 12 SUBJECT MAPPINGS
// ---------------------------------------------------------------------------

export function getIntermediateSubjects(
  profile: StudentProfile | null,
  classLevel: 'Class 11' | 'Class 12'
): { subjects: string[]; curriculumSource: string } {
  const combinedText = `${profile?.branchOrCombination || ''} ${profile?.streamOrGroup || ''} ${profile?.specialization || ''}`.toLowerCase();
  const boardName = profile?.boardOrUniversity || 'State / CBSE Board';

  const isClass12 = classLevel === 'Class 12';

  if (combinedText.includes('mpc') || combinedText.includes('pcm')) {
    return {
      subjects: isClass12
        ? [
            'Mathematics 2A (Complex Numbers, Equations & Probability)',
            'Mathematics 2B (Calculus, Integration & Coordinate Geometry)',
            'Physics II (Electromagnetism, Optics & Modern Physics)',
            'Chemistry II (Solutions, Electrochemistry & Organic Compounds)'
          ]
        : [
            'Mathematics 1A (Functions, Matrices & Trigonometry)',
            'Mathematics 1B (Coordinate Geometry & Calculus Fundamentals)',
            'Physics I (Mechanics, Thermo, Waves & Gravitation)',
            'Chemistry I (Atomic Structure, Bonding, States & Thermodynamics)'
          ],
      curriculumSource: `${boardName} Intermediate ${isClass12 ? '2nd Year (Class 12)' : '1st Year (Class 11)'} MPC Syllabus`
    };
  }

  if (combinedText.includes('bipc') || combinedText.includes('pcb') || combinedText.includes('biology')) {
    return {
      subjects: isClass12
        ? [
            'Botany II (Plant Physiology, Genetics & Biotechnology)',
            'Zoology II (Human Physiology, Genetics & Evolution)',
            'Physics II (Electromagnetism, Optics & Modern Physics)',
            'Chemistry II (Solutions, Electrochemistry & Organic Reactions)'
          ]
        : [
            'Botany I (Diversity, Plant Morphology, Anatomy & Cell Biology)',
            'Zoology I (Animal Diversity, Structural Organization & Ecology)',
            'Physics I (Mechanics, Thermo & Mechanical Properties)',
            'Chemistry I (Atomic Structure, Periodic Trends & Stoichiometry)'
          ],
      curriculumSource: `${boardName} Intermediate ${isClass12 ? '2nd Year (Class 12)' : '1st Year (Class 11)'} BiPC Syllabus`
    };
  }

  if (combinedText.includes('mec')) {
    return {
      subjects: isClass12
        ? [
            'Mathematics 2A & 2B (Advanced Algebra & Calculus)',
            'Commerce & Accountancy II (Partnership, Company Accounts & Cash Flow)',
            'Economics II (Macroeconomics, Money, Banking & Fiscal Policy)'
          ]
        : [
            'Mathematics 1A & 1B (Functions, Matrices & Coordinates)',
            'Commerce & Accountancy I (Business Organization, Trade & Bookkeeping)',
            'Economics I (Microeconomics, Demand, Supply & National Income)'
          ],
      curriculumSource: `${boardName} Intermediate ${isClass12 ? '2nd Year (Class 12)' : '1st Year (Class 11)'} MEC Syllabus`
    };
  }

  if (combinedText.includes('cec') || combinedText.includes('commerce')) {
    return {
      subjects: isClass12
        ? [
            'Civics II (Indian Constitution, Parliamentary Governance & Local Bodies)',
            'Economics II (Macroeconomics, Money, Banking & Indian Economy)',
            'Commerce & Accountancy II (Company Accounts, Shares & Financial Analysis)'
          ]
        : [
            'Civics I (Political Science Concepts, State, Rights & Democracy)',
            'Economics I (Microeconomics, Price Theory & Market Structures)',
            'Commerce & Accountancy I (Business Operations, Ledgers & Bank Reconciliation)'
          ],
      curriculumSource: `${boardName} Intermediate ${isClass12 ? '2nd Year (Class 12)' : '1st Year (Class 11)'} CEC Syllabus`
    };
  }

  if (combinedText.includes('hec') || combinedText.includes('arts') || combinedText.includes('humanities')) {
    return {
      subjects: isClass12
        ? [
            'History II (Modern Indian Freedom Movement & World History)',
            'Economics II (Macroeconomics & Indian Economic Development)',
            'Civics II (Indian Constitution & Political Processes)'
          ]
        : [
            'History I (Early Civilizations, Classical Antiquity & Feudal Societies)',
            'Economics I (Microeconomics & Economic Concepts)',
            'Civics I (Political Systems, Liberty, Equality & Law)'
          ],
      curriculumSource: `${boardName} Intermediate ${isClass12 ? '2nd Year (Class 12)' : '1st Year (Class 11)'} HEC Syllabus`
    };
  }

  return {
    subjects: isClass12
      ? [
          'Advanced Mathematics / Biology II',
          'Physics II & Chemistry II',
          'Advanced Economics / Social Sciences II',
          'Aptitude, Reasoning & AI Literacy'
        ]
      : [
          'Foundational Mathematics / Biology I',
          'Physics I & Chemistry I',
          'Introductory Economics / Social Sciences I',
          'Foundational Aptitude & AI Awareness'
        ],
    curriculumSource: `${boardName} Intermediate ${isClass12 ? 'Class 12' : 'Class 11'} General Syllabus`
  };
}

// ---------------------------------------------------------------------------
// 5. HELPER FUNCTIONS: ACADEMIC YEARS & TERM PARSING
// ---------------------------------------------------------------------------

export function calculateNextAcademicYear(currentYearStr?: string): string {
  if (!currentYearStr) return '2027–28';
  const clean = currentYearStr.replace(/[^0-9–-]/g, '').trim();
  const match = clean.match(/(\d{4})[–-](\d{2,4})/);
  if (match) {
    const startYr = parseInt(match[1], 10);
    const endYrRaw = parseInt(match[2], 10);
    const nextStart = startYr + 1;
    const nextEnd = endYrRaw < 100 ? (endYrRaw + 1) % 100 : endYrRaw + 1;
    const formattedEnd = nextEnd < 10 ? `0${nextEnd}` : `${nextEnd}`;
    return `${nextStart}–${formattedEnd}`;
  }
  return '2027–28';
}

function normalizeSemesterNum(semStr?: string): number {
  if (!semStr) return 1;
  const match = semStr.match(/(\d+)/);
  if (match) {
    return Math.max(1, parseInt(match[1], 10));
  }
  return 1;
}

function resolveYearLabel(yearNumber: number): string {
  if (yearNumber === 1) return '1st Year';
  if (yearNumber === 2) return '2nd Year';
  if (yearNumber === 3) return '3rd Year';
  if (yearNumber === 4) return '4th Year';
  return `${yearNumber}th Year`;
}

// ---------------------------------------------------------------------------
// 6. BUILD COMPLETE ORDERED TERMS FOR ANY STUDENT PROFILE
// ---------------------------------------------------------------------------

export function getAllTermsForProfile(profile?: StudentProfile | null): AcademicTermInfo[] {
  const category = resolveStudentAcademicCategory(profile);
  const baseAy = profile?.academicYear || '2026–27';

  // 1. INTERMEDIATE (+2 / Higher Secondary)
  if (category === 'Intermediate') {
    const class11 = getIntermediateSubjects(profile || null, 'Class 11');
    const class12 = getIntermediateSubjects(profile || null, 'Class 12');
    const nextAy = calculateNextAcademicYear(baseAy);

    return [
      {
        termKey: 'class_11',
        termLabel: 'Class 11 (Intermediate 1st Year)',
        shortLabel: 'Class 11',
        termIndex: 0,
        totalTerms: 2,
        yearOfStudy: '1st Year',
        yearNumber: 1,
        academicYear: baseAy,
        activeSubjects: class11.subjects,
        curriculumSource: class11.curriculumSource
      },
      {
        termKey: 'class_12',
        termLabel: 'Class 12 (Intermediate 2nd Year)',
        shortLabel: 'Class 12',
        termIndex: 1,
        totalTerms: 2,
        yearOfStudy: '2nd Year',
        yearNumber: 2,
        academicYear: nextAy,
        activeSubjects: class12.subjects,
        curriculumSource: class12.curriculumSource
      }
    ];
  }

  // 2. DIPLOMA / POLYTECHNIC (6 Semesters, 3 Years)
  if (category === 'Diploma') {
    const branchInfo = resolveDiplomaBranchInfo(profile);
    const branchTitle = branchInfo.branchLabel;
    const terms: AcademicTermInfo[] = [];

    for (let s = 1; s <= 6; s++) {
      const yrNum = s <= 2 ? 1 : s <= 4 ? 2 : 3;
      const termAy = yrNum === 1 ? baseAy : yrNum === 2 ? calculateNextAcademicYear(baseAy) : calculateNextAcademicYear(calculateNextAcademicYear(baseAy));
      terms.push({
        termKey: `sem_${s}`,
        termLabel: `Semester ${s} (${resolveYearLabel(yrNum)})`,
        shortLabel: `Sem ${s}`,
        termIndex: s - 1,
        totalTerms: 6,
        yearOfStudy: resolveYearLabel(yrNum),
        yearNumber: yrNum,
        semesterNumber: s,
        academicYear: termAy,
        activeSubjects: getDiplomaSemesterSubjects(branchInfo.branchKey, s),
        curriculumSource: `State Board of Technical Education Diploma (${branchTitle}) Curriculum`
      });
    }
    return terms;
  }

  // 3. MBA (4 Semesters, 2 Years)
  if (category === 'MBA') {
    const terms: AcademicTermInfo[] = [];
    for (let s = 1; s <= 4; s++) {
      const yrNum = s <= 2 ? 1 : 2;
      const termAy = yrNum === 1 ? baseAy : calculateNextAcademicYear(baseAy);
      terms.push({
        termKey: `sem_${s}`,
        termLabel: `MBA Semester ${s} (${resolveYearLabel(yrNum)})`,
        shortLabel: `Sem ${s}`,
        termIndex: s - 1,
        totalTerms: 4,
        yearOfStudy: resolveYearLabel(yrNum),
        yearNumber: yrNum,
        semesterNumber: s,
        academicYear: termAy,
        activeSubjects: MBA_SEMESTER_SUBJECTS[s] || MBA_SEMESTER_SUBJECTS[1],
        curriculumSource: 'AICTE / University MBA Management Curriculum'
      });
    }
    return terms;
  }

  // 4. UNDERGRADUATE / DEGREE (B.Com, BBA, BCA, B.Tech, B.Sc, BA, etc.)
  if (category === 'Degree') {
    const degKey = resolveDegreeCatalogKey(profile);
    let totalSemesters = 6;
    let subjectMap: Record<number, string[]> = BCOM_SEMESTER_SUBJECTS;
    let courseLabel = 'B.Com';

    if (degKey === 'bba') {
      totalSemesters = 6;
      subjectMap = BBA_SEMESTER_SUBJECTS;
      courseLabel = 'BBA';
    } else if (degKey === 'bca') {
      totalSemesters = 6;
      subjectMap = BCA_SEMESTER_SUBJECTS;
      courseLabel = 'BCA';
    } else if (degKey === 'btech') {
      totalSemesters = 8;
      subjectMap = BTECH_SEMESTER_SUBJECTS;
      courseLabel = 'B.Tech / B.E.';
    } else if (degKey === 'bsc') {
      totalSemesters = 6;
      subjectMap = BSC_SEMESTER_SUBJECTS;
      courseLabel = 'B.Sc';
    } else if (degKey === 'ba') {
      totalSemesters = 6;
      subjectMap = BA_SEMESTER_SUBJECTS;
      courseLabel = 'BA';
    } else {
      totalSemesters = 6;
      subjectMap = BCOM_SEMESTER_SUBJECTS;
      courseLabel = profile?.classOrDegree || profile?.course || 'Undergraduate Degree';
    }

    const terms: AcademicTermInfo[] = [];
    for (let s = 1; s <= totalSemesters; s++) {
      const yrNum = Math.ceil(s / 2);
      let termAy = baseAy;
      for (let y = 1; y < yrNum; y++) {
        termAy = calculateNextAcademicYear(termAy);
      }
      terms.push({
        termKey: `sem_${s}`,
        termLabel: `Semester ${s} (${resolveYearLabel(yrNum)})`,
        shortLabel: `Sem ${s}`,
        termIndex: s - 1,
        totalTerms: totalSemesters,
        yearOfStudy: resolveYearLabel(yrNum),
        yearNumber: yrNum,
        semesterNumber: s,
        academicYear: termAy,
        activeSubjects: subjectMap[s] || subjectMap[1] || ['Core Major Papers', 'Practical Lab', 'Analytical Methods'],
        curriculumSource: `UGC / State University ${courseLabel} Semester Curriculum`
      });
    }
    return terms;
  }

  // 5. OTHER / INCOMPLETE (Fallback)
  return [
    {
      termKey: 'term_1',
      termLabel: 'Academic Term 1',
      shortLabel: 'Term 1',
      termIndex: 0,
      totalTerms: 2,
      yearOfStudy: '1st Year',
      yearNumber: 1,
      academicYear: baseAy,
      activeSubjects: [
        'Foundational Mathematics & Numerical Logic',
        'Physical & Chemical Sciences Foundations',
        'Commerce, Economics & Business Essentials',
        'Logical Reasoning & Verbal Communication',
        'AI Literacy & General Knowledge'
      ],
      curriculumSource: 'Standard Foundational Curriculum (Custom stream not mapped to standard state/university syllabus)',
      isUnsupportedOrCustom: true
    },
    {
      termKey: 'term_2',
      termLabel: 'Academic Term 2',
      shortLabel: 'Term 2',
      termIndex: 1,
      totalTerms: 2,
      yearOfStudy: '2nd Year',
      yearNumber: 2,
      academicYear: calculateNextAcademicYear(baseAy),
      activeSubjects: [
        'Applied Problem Solving & Data Interpretation',
        'Advanced Scientific & Quantitative Methods',
        'Strategic Thinking & Business Decision Making',
        'Complex Logical Puzzles & Critical Reasoning',
        'Emerging AI Technologies & Career Navigation'
      ],
      curriculumSource: 'Standard Foundational Curriculum (Custom stream not mapped to standard state/university syllabus)',
      isUnsupportedOrCustom: true
    }
  ];
}

// ---------------------------------------------------------------------------
// 7. GET THE CURRENT ACTIVE TERM FOR A STUDENT PROFILE
// ---------------------------------------------------------------------------

export function getActiveAcademicTerm(profile?: StudentProfile | null): AcademicTermInfo {
  const terms = getAllTermsForProfile(profile);
  if (terms.length === 0) {
    return {
      termKey: 'sem_1',
      termLabel: 'Semester 1',
      shortLabel: 'Sem 1',
      termIndex: 0,
      totalTerms: 6,
      yearOfStudy: '1st Year',
      yearNumber: 1,
      semesterNumber: 1,
      academicYear: '2026–27',
      activeSubjects: BCOM_SEMESTER_SUBJECTS[1],
      curriculumSource: 'Standard Degree Curriculum'
    };
  }

  const category = resolveStudentAcademicCategory(profile);

  // Intermediate: look at Class 11 vs Class 12
  if (category === 'Intermediate') {
    const rawClass = `${profile?.classOrDegree || ''} ${profile?.yearOfStudy || ''}`.toLowerCase();
    if (rawClass.includes('12') || rawClass.includes('second') || rawClass.includes('2nd')) {
      return terms[1] || terms[0];
    }
    return terms[0];
  }

  // Semester-based (Degree, Diploma, MBA)
  const semNum = normalizeSemesterNum(profile?.semester);
  const matchedBySem = terms.find((t) => t.semesterNumber === semNum);
  if (matchedBySem) {
    return matchedBySem;
  }

  // Fallback match by Year of Study
  const rawYr = (profile?.yearOfStudy || '').toLowerCase();
  let targetYear = 1;
  if (rawYr.includes('4') || rawYr.includes('fourth')) targetYear = 4;
  else if (rawYr.includes('3') || rawYr.includes('third')) targetYear = 3;
  else if (rawYr.includes('2') || rawYr.includes('second')) targetYear = 2;

  const matchedByYear = terms.find((t) => t.yearNumber === targetYear);
  return matchedByYear || terms[0];
}

// ---------------------------------------------------------------------------
// 8. PROGRESSION ACTIONS: ADVANCE TERM, SET EXPLICIT TERM, SAVE MILESTONES
// ---------------------------------------------------------------------------

export function advanceStudentAcademicTerm(params: {
  profile: StudentProfile;
  quizzesTakenInPreviousTerm?: number;
  averageScoreInPreviousTerm?: number;
  note?: string;
}): {
  updatedProfile: StudentProfile;
  newTerm: AcademicTermInfo;
  previousTerm: AcademicTermInfo;
  milestone: AcademicProgressionMilestone;
} {
  const { profile, quizzesTakenInPreviousTerm = 0, averageScoreInPreviousTerm = 0, note } = params;
  const terms = getAllTermsForProfile(profile);
  const currentTerm = getActiveAcademicTerm(profile);

  const nextIndex = Math.min(terms.length - 1, currentTerm.termIndex + 1);
  const nextTerm = terms[nextIndex];

  const category = resolveStudentAcademicCategory(profile);
  const updatedProfile: StudentProfile = {
    ...profile,
    yearOfStudy: nextTerm.yearOfStudy,
    academicYear: nextTerm.academicYear,
    updatedAt: new Date().toISOString()
  };

  if (category === 'Intermediate') {
    updatedProfile.classOrDegree = nextTerm.termKey === 'class_12' ? 'Class 12' : 'Class 11';
    updatedProfile.semester = '';
  } else {
    updatedProfile.semester = nextTerm.semesterNumber ? `Semester ${nextTerm.semesterNumber}` : nextTerm.shortLabel;
  }

  const milestone: AcademicProgressionMilestone = {
    id: `milestone_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    studentId: profile.id || 'default_student',
    fromTermKey: currentTerm.termKey,
    fromTermLabel: currentTerm.termLabel,
    toTermKey: nextTerm.termKey,
    toTermLabel: nextTerm.termLabel,
    academicYear: nextTerm.academicYear,
    progressedAt: new Date().toISOString(),
    quizzesTakenInPreviousTerm,
    averageScoreInPreviousTerm,
    note: note || `Progressed from ${currentTerm.termLabel} to ${nextTerm.termLabel}.`
  };

  saveProgressionMilestone(milestone);

  return {
    updatedProfile,
    newTerm: nextTerm,
    previousTerm: currentTerm,
    milestone
  };
}

export function setStudentExplicitTerm(params: {
  profile: StudentProfile;
  targetTermKey: string;
}): {
  updatedProfile: StudentProfile;
  selectedTerm: AcademicTermInfo;
} {
  const { profile, targetTermKey } = params;
  const terms = getAllTermsForProfile(profile);
  const targetTerm = terms.find((t) => t.termKey === targetTermKey) || terms[0];

  const category = resolveStudentAcademicCategory(profile);
  const updatedProfile: StudentProfile = {
    ...profile,
    yearOfStudy: targetTerm.yearOfStudy,
    academicYear: targetTerm.academicYear,
    updatedAt: new Date().toISOString()
  };

  if (category === 'Intermediate') {
    updatedProfile.classOrDegree = targetTerm.termKey === 'class_12' ? 'Class 12' : 'Class 11';
    updatedProfile.semester = '';
  } else {
    updatedProfile.semester = targetTerm.semesterNumber ? `Semester ${targetTerm.semesterNumber}` : targetTerm.shortLabel;
  }

  return {
    updatedProfile,
    selectedTerm: targetTerm
  };
}

// ---------------------------------------------------------------------------
// 9. MILESTONE STORAGE & RETRIEVAL
// ---------------------------------------------------------------------------

export function getProgressionMilestones(studentId?: string): AcademicProgressionMilestone[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MILESTONES);
    const parsed: AcademicProgressionMilestone[] = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    const sorted = [...parsed].sort(
      (a, b) => new Date(b.progressedAt).getTime() - new Date(a.progressedAt).getTime()
    );
    if (!studentId) return sorted;
    return sorted.filter((m) => !m.studentId || m.studentId === studentId);
  } catch {
    return [];
  }
}

export function saveProgressionMilestone(milestone: AcademicProgressionMilestone): void {
  try {
    const existing = getProgressionMilestones();
    const updated = [milestone, ...existing.filter((m) => m.id !== milestone.id)].slice(0, 50);
    localStorage.setItem(STORAGE_KEYS.MILESTONES, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save progression milestone', e);
  }
}

// ---------------------------------------------------------------------------
// 10. ACADEMIC CALENDAR CONFIGURATION & TRANSITION VERIFICATION
// ---------------------------------------------------------------------------

export function getAcademicCalendarConfig(): AcademicCalendarConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CALENDAR_CONFIG);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return {
          autoReminderEnabled: parsed.autoReminderEnabled !== false,
          oddSemesterStartMonth: parsed.oddSemesterStartMonth || 7, // July
          evenSemesterStartMonth: parsed.evenSemesterStartMonth || 1, // January
          verifiedAcademicYear: parsed.verifiedAcademicYear || '2026–27',
          lastDismissedNoticeKey: parsed.lastDismissedNoticeKey
        };
      }
    }
  } catch {
    // fallback
  }

  return {
    autoReminderEnabled: true,
    oddSemesterStartMonth: 7, // July
    evenSemesterStartMonth: 1, // January
    verifiedAcademicYear: '2026–27'
  };
}

export function saveAcademicCalendarConfig(config: AcademicCalendarConfig): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CALENDAR_CONFIG, JSON.stringify(config));
  } catch (e) {
    console.error('Failed to save calendar config', e);
  }
}

export function checkAcademicCalendarTransitionNotice(params: {
  profile?: StudentProfile | null;
  currentDate?: Date;
}): {
  hasNotice: boolean;
  message?: string;
  recommendedNextTerm?: AcademicTermInfo;
  noticeKey?: string;
} {
  const { profile, currentDate = new Date() } = params;
  if (!profile) return { hasNotice: false };

  const config = getAcademicCalendarConfig();
  if (!config.autoReminderEnabled) return { hasNotice: false };

  const currentTerm = getActiveAcademicTerm(profile);
  const terms = getAllTermsForProfile(profile);

  // If already at final term, no progression notice needed
  if (currentTerm.termIndex >= terms.length - 1) {
    return { hasNotice: false };
  }

  const nextTerm = terms[currentTerm.termIndex + 1];
  const noticeKey = `notice_${profile.id || 'std'}_${currentTerm.termKey}_to_${nextTerm.termKey}`;
  if (config.lastDismissedNoticeKey === noticeKey) {
    return { hasNotice: false };
  }

  const currentMonth = currentDate.getMonth() + 1; // 1-12

  // For semester-based programs:
  // Odd semesters (Sem 1, 3, 5, 7) usually run ~July to December (months 7..12)
  // Even semesters (Sem 2, 4, 6, 8) usually run ~January to May (months 1..5)
  const isCurrentlyOdd = currentTerm.semesterNumber ? currentTerm.semesterNumber % 2 === 1 : true;

  // If student is in an Odd semester, and calendar reaches Even semester start (months 1..5)
  // or if student is in an Even semester, and calendar reaches Odd semester start (months 7..12)
  const calendarSuggestsTransition =
    (isCurrentlyOdd && (currentMonth >= 1 && currentMonth <= 6)) ||
    (!isCurrentlyOdd && (currentMonth >= 7 && currentMonth <= 12));

  if (calendarSuggestsTransition) {
    return {
      hasNotice: true,
      message: `Academic Calendar indicates ${nextTerm.termLabel} is now scheduled for your batch (${nextTerm.academicYear}). Verify to update upcoming weekly quiz subjects.`,
      recommendedNextTerm: nextTerm,
      noticeKey
    };
  }

  return { hasNotice: false };
}
