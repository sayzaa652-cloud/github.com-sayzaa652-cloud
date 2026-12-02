export type WeeklyQuizTargetLevel = 'Intermediate' | 'Degree' | 'MBA' | 'Diploma' | 'General';

export type WeeklyQuizQuestionCategory =
  | 'Subject Knowledge'
  | 'Technical Fundamentals'
  | 'Practical Concepts'
  | 'Aptitude & Reasoning'
  | 'General Knowledge'
  | 'AI & Technology'
  | 'Career & Industry';

export interface WeeklyQuizQuestion {
  id: string;
  question: string;
  options: {
    id: string;
    text: string;
  }[];
  correctOptionId: string;
  explanation: string;
  category: WeeklyQuizQuestionCategory;
}

export interface WeeklyQuizDefinition {
  id: string;
  weekNumber: number;
  monthNumber?: number;
  weekInMonth?: number;
  dateRangeLabel?: string;
  title: string;
  targetLevel: WeeklyQuizTargetLevel;
  branchKey?: string;
  branchLabel?: string;
  yearSemesterLabel?: string;
  academicYear?: string;
  semester?: string;
  termKey?: string;
  activeSubjects?: string[];
  curriculumSource?: string;
  description: string;
  passingScorePercent: number;
  source?: 'curated' | 'continuous_bank' | 'ai_cached';
  questions: WeeklyQuizQuestion[];
}

export interface WeeklyQuizAttemptResult {
  attemptId?: string;
  studentId?: string;
  quizId: string;
  quizTitle: string;
  studentLevel: string;
  weekNumber?: number;
  monthNumber?: number;
  dateRangeLabel?: string;
  branchKey?: string;
  branchLabel?: string;
  yearOfStudy?: string;
  semester?: string;
  academicYear?: string;
  termKey?: string;
  activeSubjects?: string[];
  curriculumSource?: string;
  source?: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  completedAt: string;
  answers: Record<string, string>;
  isPassed: boolean;
}

export const WEEKLY_QUIZZES_CATALOG: WeeklyQuizDefinition[] = [
  // ===========================================================================
  // WEEK 1 — INTERMEDIATE, DEGREE, MBA, GENERAL
  // ===========================================================================
  {
    id: 'week-1-intermediate',
    weekNumber: 1,
    title: 'Week 1: Intermediate (+2) Core Foundations & Aptitude',
    targetLevel: 'Intermediate',
    description:
      'Week 1 diagnostic for Class 11 & 12 students across Science and Commerce streams covering foundational concepts, reasoning, general knowledge, and AI literacy.',
    passingScorePercent: 60,
    questions: [
      {
        id: 'w1_int_1',
        question: 'What is the derivative of f(x) = sin(x) · cos(x) with respect to x?',
        options: [
          { id: 'A', text: 'cos²(x) − sin²(x)' },
          { id: 'B', text: '2 sin(x) cos(x)' },
          { id: 'C', text: '−sin(x) cos(x)' },
          { id: 'D', text: '1' }
        ],
        correctOptionId: 'A',
        explanation:
          'Using the product rule d/dx[u·v] = u′v + uv′, we get cos(x)·cos(x) + sin(x)·(−sin(x)) = cos²(x) − sin²(x) = cos(2x).',
        category: 'Subject Knowledge'
      },
      {
        id: 'w1_int_2',
        question: 'In a eukaryotic cell, which organelle produces most of the cell’s ATP through aerobic respiration?',
        options: [
          { id: 'A', text: 'Ribosome' },
          { id: 'B', text: 'Mitochondrion' },
          { id: 'C', text: 'Golgi apparatus' },
          { id: 'D', text: 'Lysosome' }
        ],
        correctOptionId: 'B',
        explanation:
          'Mitochondria carry out oxidative phosphorylation and the citric acid cycle to generate ATP, earning the name powerhouse of the cell.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w1_int_3',
        question: 'Find the next term in the logical number sequence: 2, 6, 12, 20, 30, ?',
        options: [
          { id: 'A', text: '38' },
          { id: 'B', text: '40' },
          { id: 'C', text: '42' },
          { id: 'D', text: '44' }
        ],
        correctOptionId: 'C',
        explanation:
          'Consecutive differences increase by 2 each step: +4, +6, +8, +10, +12. Adding 12 to 30 gives 42.',
        category: 'Aptitude & Reasoning'
      },
      {
        id: 'w1_int_4',
        question: 'Which constitutional authority conducts elections to the Lok Sabha and State Legislative Assemblies in India?',
        options: [
          { id: 'A', text: 'Union Public Service Commission (UPSC)' },
          { id: 'B', text: 'Election Commission of India' },
          { id: 'C', text: 'Reserve Bank of India' },
          { id: 'D', text: 'NITI Aayog' }
        ],
        correctOptionId: 'B',
        explanation:
          'Article 324 of the Constitution of India establishes the Election Commission of India to superintend and conduct parliamentary and state assembly elections.',
        category: 'General Knowledge'
      },
      {
        id: 'w1_int_5',
        question: 'When using an AI study assistant for Class 11–12 problem solving, what is the safest academic habit?',
        options: [
          { id: 'A', text: 'Copy the generated answer verbatim without checking formulas' },
          { id: 'B', text: 'Verify each mathematical step and definition against your board textbook' },
          { id: 'C', text: 'Assume every confident AI sentence is automatically error-free' },
          { id: 'D', text: 'Skip practicing solved examples manually' }
        ],
        correctOptionId: 'B',
        explanation:
          'AI tools can make calculation or syllabus-convention mistakes; cross-checking against your textbook builds true conceptual mastery.',
        category: 'AI & Technology'
      }
    ]
  },
  {
    id: 'week-1-degree',
    weekNumber: 1,
    title: 'Week 1: Degree Core Principles, Coding & Business Foundations',
    targetLevel: 'Degree',
    description:
      'Week 1 diagnostic for undergraduate students (BBA, B.Com, BCA, B.Tech, B.Sc, BA) across computing, commerce, quantitative aptitude, and digital readiness.',
    passingScorePercent: 65,
    questions: [
      {
        id: 'w1_deg_1',
        question: 'In double-entry accounting, if a company purchases inventory worth ₹50,000 on credit, how is it recorded?',
        options: [
          { id: 'A', text: 'Debit Cash, Credit Sales' },
          { id: 'B', text: 'Debit Purchases (Inventory), Credit Accounts Payable (Creditor)' },
          { id: 'C', text: 'Debit Capital, Credit Bank' },
          { id: 'D', text: 'Debit Accounts Receivable, Credit Purchases' }
        ],
        correctOptionId: 'B',
        explanation:
          'Buying inventory on credit increases Purchases/Inventory (Debit) and creates a liability in Accounts Payable (Credit).',
        category: 'Subject Knowledge'
      },
      {
        id: 'w1_deg_2',
        question: 'What is the primary role of Random Access Memory (RAM) in a computer system?',
        options: [
          { id: 'A', text: 'Long-term permanent archiving of files when powered off' },
          { id: 'B', text: 'High-speed volatile workspace holding active programs and data for the CPU' },
          { id: 'C', text: 'Controlling external monitor brightness' },
          { id: 'D', text: 'Encrypting network router firmware' }
        ],
        correctOptionId: 'B',
        explanation:
          'RAM gives the CPU low-latency read/write access to active application instructions and working data.',
        category: 'AI & Technology'
      },
      {
        id: 'w1_deg_3',
        question: 'A train 180 m long passes a stationary signal pole in 9 seconds. What is its speed in km/h?',
        options: [
          { id: 'A', text: '54 km/h' },
          { id: 'B', text: '60 km/h' },
          { id: 'C', text: '72 km/h' },
          { id: 'D', text: '80 km/h' }
        ],
        correctOptionId: 'C',
        explanation:
          'Speed = 180 m / 9 s = 20 m/s. Converting to km/h: 20 × (18 / 5) = 72 km/h.',
        category: 'Aptitude & Reasoning'
      },
      {
        id: 'w1_deg_4',
        question: 'Which Indian institution acts as the central bank and regulator of monetary policy?',
        options: [
          { id: 'A', text: 'SEBI' },
          { id: 'B', text: 'Reserve Bank of India (RBI)' },
          { id: 'C', text: 'NABARD' },
          { id: 'D', text: 'IRDAI' }
        ],
        correctOptionId: 'B',
        explanation:
          'The Reserve Bank of India (RBI) regulates currency issuance, commercial banking, and monetary policy in India.',
        category: 'General Knowledge'
      },
      {
        id: 'w1_deg_5',
        question: 'Why is building a structured portfolio (projects, case studies, or GitHub repositories) valuable during an undergraduate degree?',
        options: [
          { id: 'A', text: 'It demonstrates applied proof of skill beyond semester marksheets to recruiters' },
          { id: 'B', text: 'It eliminates the need to complete final semester exams' },
          { id: 'C', text: 'It replaces government identity documents' },
          { id: 'D', text: 'It only helps students pursuing fine arts' }
        ],
        correctOptionId: 'A',
        explanation:
          'Recruiters use tangible portfolios—code repos, financial models, or research briefs—to verify hands-on capability.',
        category: 'Career & Industry'
      }
    ]
  },
  {
    id: 'week-1-mba',
    weekNumber: 1,
    title: 'Week 1: MBA Strategic Frameworks, Finance & AI Transformation',
    targetLevel: 'MBA',
    description:
      'Week 1 diagnostic for MBA students covering competitive strategy, corporate finance basics, executive reasoning, and enterprise AI literacy.',
    passingScorePercent: 70,
    questions: [
      {
        id: 'w1_mba_1',
        question: 'What does Michael Porter’s Five Forces framework evaluate for an organization?',
        options: [
          { id: 'A', text: 'Daily employee attendance and shift scheduling' },
          { id: 'B', text: 'Industry structure, competitive intensity, and long-term profitability potential' },
          { id: 'C', text: 'Annual GST invoice reconciliation' },
          { id: 'D', text: 'Server memory allocation across cloud regions' }
        ],
        correctOptionId: 'B',
        explanation:
          'Porter’s Five Forces analyzes rivalry, threat of new entrants, substitutes, buyer power, and supplier power to assess industry attractiveness.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w1_mba_2',
        question: 'In unit economics, why do SaaS and consumer businesses track the LTV : CAC ratio?',
        options: [
          { id: 'A', text: 'To compare customer lifetime net contribution against the cost required to acquire that customer' },
          { id: 'B', text: 'To measure warehouse floor space per employee' },
          { id: 'C', text: 'To compute statutory corporate income tax slabs' },
          { id: 'D', text: 'To track office utility expenses' }
        ],
        correctOptionId: 'A',
        explanation:
          'Comparing Customer Lifetime Value (LTV) to Customer Acquisition Cost (CAC) indicates whether growth spending creates sustainable long-term value.',
        category: 'Career & Industry'
      },
      {
        id: 'w1_mba_3',
        question: 'If a retail firm increases its average selling price by 10% while unit volume falls by 5% (holding variable costs unchanged per unit), what happens to total revenue?',
        options: [
          { id: 'A', text: 'Increases by 4.5%' },
          { id: 'B', text: 'Increases by 5.0%' },
          { id: 'C', text: 'Decreases by 4.5%' },
          { id: 'D', text: 'Remains unchanged' }
        ],
        correctOptionId: 'A',
        explanation:
          'New revenue multiplier = 1.10 × 0.95 = 1.045, which is a 4.5% net increase in total revenue.',
        category: 'Aptitude & Reasoning'
      },
      {
        id: 'w1_mba_4',
        question: 'Which organization oversees securities markets and investor protection in India?',
        options: [
          { id: 'A', text: 'Securities and Exchange Board of India (SEBI)' },
          { id: 'B', text: 'Telecom Regulatory Authority of India (TRAI)' },
          { id: 'C', text: 'Central Board of Indirect Taxes (CBIC)' },
          { id: 'D', text: 'Comptroller and Auditor General (CAG)' }
        ],
        correctOptionId: 'A',
        explanation:
          'SEBI is the statutory regulator for capital markets, mutual funds, and listed securities in India.',
        category: 'General Knowledge'
      },
      {
        id: 'w1_mba_5',
        question: 'What is the primary executive benefit of Retrieval-Augmented Generation (RAG) in enterprise AI deployments?',
        options: [
          { id: 'A', text: 'It grounds model answers in verified internal company documents and reduces unsupported guesses' },
          { id: 'B', text: 'It replaces all database backups with social media posts' },
          { id: 'C', text: 'It eliminates the need for data access permissions' },
          { id: 'D', text: 'It forces models to run without CPUs or GPUs' }
        ],
        correctOptionId: 'A',
        explanation:
          'RAG retrieves authoritative organizational records at query time so generated outputs stay grounded in verified enterprise knowledge.',
        category: 'AI & Technology'
      }
    ]
  },
  {
    id: 'week-1-general',
    weekNumber: 1,
    title: 'Week 1: General Fallback — Core Reasoning, Civics & AI Literacy',
    targetLevel: 'General',
    description:
      'General fallback assessment shown when your student profile level is incomplete or outside Intermediate/Degree/MBA. Update your profile for stream-specific quizzes.',
    passingScorePercent: 60,
    questions: [
      {
        id: 'w1_gen_1',
        question: 'Which type of computer memory stores active working data temporarily while applications run?',
        options: [
          { id: 'A', text: 'Random Access Memory (RAM)' },
          { id: 'B', text: 'Optical DVD disc' },
          { id: 'C', text: 'Printer spool tray' },
          { id: 'D', text: 'Power supply unit' }
        ],
        correctOptionId: 'A',
        explanation:
          'RAM provides fast temporary memory for running applications and active operating system processes.',
        category: 'AI & Technology'
      },
      {
        id: 'w1_gen_2',
        question: 'Find the next number in the pattern: 5, 10, 20, 40, ?',
        options: [
          { id: 'A', text: '60' },
          { id: 'B', text: '70' },
          { id: 'C', text: '80' },
          { id: 'D', text: '100' }
        ],
        correctOptionId: 'C',
        explanation: 'Each term doubles the previous term (× 2), so 40 × 2 = 80.',
        category: 'Aptitude & Reasoning'
      },
      {
        id: 'w1_gen_3',
        question: 'Which planet in our solar system is known for having the largest ring system easily visible through small telescopes?',
        options: [
          { id: 'A', text: 'Mercury' },
          { id: 'B', text: 'Saturn' },
          { id: 'C', text: 'Mars' },
          { id: 'D', text: 'Venus' }
        ],
        correctOptionId: 'B',
        explanation: 'Saturn possesses the most extensive and prominent ring system of ice and rock particles.',
        category: 'General Knowledge'
      },
      {
        id: 'w1_gen_4',
        question: 'Why is spaced repetition effective when studying for academic exams?',
        options: [
          { id: 'A', text: 'Reviewing concepts across spaced intervals strengthens long-term memory recall' },
          { id: 'B', text: 'It relies on reading notes only once the night before the exam' },
          { id: 'C', text: 'It avoids solving practice questions' },
          { id: 'D', text: 'It eliminates the need for sleep' }
        ],
        correctOptionId: 'A',
        explanation:
          'Spaced repetition interrupts the forgetting curve and strengthens neural recall over days and weeks.',
        category: 'Career & Industry'
      },
      {
        id: 'w1_gen_5',
        question: 'In basic personal budgeting, what is an emergency fund?',
        options: [
          { id: 'A', text: 'High-interest credit card debt' },
          { id: 'B', text: 'Liquid savings set aside strictly for unexpected medical, family, or income disruptions' },
          { id: 'C', text: 'Money reserved exclusively for impulse shopping' },
          { id: 'D', text: 'Annual entertainment subscriptions' }
        ],
        correctOptionId: 'B',
        explanation:
          'An emergency fund provides liquid financial safety without forcing high-interest borrowing during unforeseen events.',
        category: 'Subject Knowledge'
      }
    ]
  },

  // ===========================================================================
  // WEEK 2 — INTERMEDIATE, DEGREE, MBA, GENERAL
  // ===========================================================================
  {
    id: 'week-2-intermediate',
    weekNumber: 2,
    title: 'Week 2: Intermediate (+2) Mechanics, Economics & Problem Solving',
    targetLevel: 'Intermediate',
    description:
      'Week 2 Intermediate check covering Newton’s laws, microeconomics demand, clock angles, scientific milestones, and exam strategy.',
    passingScorePercent: 65,
    questions: [
      {
        id: 'w2_int_1',
        question: 'In economics, what does the Law of Demand state when other factors remain constant (ceteris paribus)?',
        options: [
          { id: 'A', text: 'Higher price causes higher quantity demanded' },
          { id: 'B', text: 'Higher price leads to lower quantity demanded' },
          { id: 'C', text: 'Price never influences consumer purchases' },
          { id: 'D', text: 'Supply curves always slope downward' }
        ],
        correctOptionId: 'B',
        explanation:
          'The Law of Demand describes an inverse relationship between price and quantity demanded, ceteris paribus.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w2_int_2',
        question: 'According to Newton’s Second Law of Motion, if net force doubles while mass stays constant, what happens to acceleration?',
        options: [
          { id: 'A', text: 'Acceleration is halved' },
          { id: 'B', text: 'Acceleration doubles' },
          { id: 'C', text: 'Acceleration becomes zero' },
          { id: 'D', text: 'Acceleration increases fourfold' }
        ],
        correctOptionId: 'B',
        explanation: 'From F = m · a, for constant mass m, acceleration a is directly proportional to net force F.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w2_int_3',
        question: 'At 3:15 on an analog clock, what is the acute angle between the hour hand and the minute hand?',
        options: [
          { id: 'A', text: '0°' },
          { id: 'B', text: '7.5°' },
          { id: 'C', text: '15°' },
          { id: 'D', text: '22.5°' }
        ],
        correctOptionId: 'B',
        explanation:
          'At 3:15 the minute hand is at 90° (on the 3), while the hour hand has advanced 15 × 0.5° = 7.5° past 3 (to 97.5°). Difference = 7.5°.',
        category: 'Aptitude & Reasoning'
      },
      {
        id: 'w2_int_4',
        question: 'Which gas makes up approximately 78% of Earth’s dry atmosphere?',
        options: [
          { id: 'A', text: 'Oxygen' },
          { id: 'B', text: 'Carbon dioxide' },
          { id: 'C', text: 'Nitrogen' },
          { id: 'D', text: 'Argon' }
        ],
        correctOptionId: 'C',
        explanation: 'Dry air consists of about 78% nitrogen (N₂), 21% oxygen (O₂), and trace gases.',
        category: 'General Knowledge'
      },
      {
        id: 'w2_int_5',
        question: 'Why is solving timed previous-year board papers recommended before final +2 exams?',
        options: [
          { id: 'A', text: 'It improves time pacing, reveals weak chapters, and builds structured answer presentation' },
          { id: 'B', text: 'It removes the need to learn underlying concepts' },
          { id: 'C', text: 'It guarantees the exact same numbers appear in every question' },
          { id: 'D', text: 'It replaces school laboratory practicals' }
        ],
        correctOptionId: 'A',
        explanation:
          'Timed practice builds exam stamina, calibrates speed per section, and surfaces conceptual gaps early.',
        category: 'Career & Industry'
      }
    ]
  },
  {
    id: 'week-2-degree',
    weekNumber: 2,
    title: 'Week 2: Degree Databases, Finance Metrics & Software Engineering',
    targetLevel: 'Degree',
    description:
      'Week 2 undergraduate quiz testing RDBMS normalization, capital budgeting (NPV), algorithmic complexity, BCG matrix, and Git workflows.',
    passingScorePercent: 70,
    questions: [
      {
        id: 'w2_deg_1',
        question: 'In an RDBMS, what specific dependency does Third Normal Form (3NF) eliminate?',
        options: [
          { id: 'A', text: 'Primary key uniqueness constraints' },
          { id: 'B', text: 'Transitive dependencies where non-key attributes depend on other non-key attributes' },
          { id: 'C', text: 'Foreign key joins across tables' },
          { id: 'D', text: 'SQL SELECT statements' }
        ],
        correctOptionId: 'B',
        explanation:
          '3NF builds on 2NF by removing transitive functional dependencies among non-prime attributes.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w2_deg_2',
        question: 'In corporate finance, what does a positive Net Present Value (NPV > 0) indicate about an investment project?',
        options: [
          { id: 'A', text: 'Expected discounted cash inflows exceed initial cost, adding value above the hurdle rate' },
          { id: 'B', text: 'The project should always be rejected immediately' },
          { id: 'C', text: 'The company has zero operating liabilities' },
          { id: 'D', text: 'Inventory turnover equals zero' }
        ],
        correctOptionId: 'A',
        explanation:
          'Positive NPV indicates the project’s discounted cash flows outweigh the initial capital outlay at the chosen cost of capital.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w2_deg_3',
        question: 'What is the worst-case time complexity of Binary Search on a sorted array of N elements?',
        options: [
          { id: 'A', text: 'O(N)' },
          { id: 'B', text: 'O(N log N)' },
          { id: 'C', text: 'O(log N)' },
          { id: 'D', text: 'O(N²)' }
        ],
        correctOptionId: 'C',
        explanation: 'Each comparison halves the remaining search interval, yielding O(log N) worst-case time.',
        category: 'Aptitude & Reasoning'
      },
      {
        id: 'w2_deg_4',
        question: 'Which strategy matrix classifies business units into Stars, Cash Cows, Question Marks, and Dogs?',
        options: [
          { id: 'A', text: 'SWOT Matrix' },
          { id: 'B', text: 'BCG Growth-Share Matrix' },
          { id: 'C', text: 'Ansoff Product Matrix' },
          { id: 'D', text: 'Herzberg Two-Factor Theory' }
        ],
        correctOptionId: 'B',
        explanation:
          'The Boston Consulting Group (BCG) Growth-Share Matrix plots market growth rate against relative market share.',
        category: 'General Knowledge'
      },
      {
        id: 'w2_deg_5',
        question: 'Why do engineering and analytics teams use version control systems like Git?',
        options: [
          { id: 'A', text: 'To track revision history, collaborate via branches, and safely roll back regressions' },
          { id: 'B', text: 'To replace database indexing' },
          { id: 'C', text: 'To automatically pay cloud hosting invoices' },
          { id: 'D', text: 'To convert PDFs into hardware drivers' }
        ],
        correctOptionId: 'A',
        explanation:
          'Git preserves commit history, isolates parallel feature branches, and makes team code review auditable.',
        category: 'AI & Technology'
      }
    ]
  },
  {
    id: 'week-2-mba',
    weekNumber: 2,
    title: 'Week 2: MBA Cost of Capital, Supply Chain & Decision Loops',
    targetLevel: 'MBA',
    description:
      'Week 2 MBA assessment covering WACC, operational agility, supply-chain AI, corporate governance, and managerial judgment.',
    passingScorePercent: 75,
    questions: [
      {
        id: 'w2_mba_1',
        question: 'What does Weighted Average Cost of Capital (WACC) represent for a corporation?',
        options: [
          { id: 'A', text: 'The average hourly wage of factory workers' },
          { id: 'B', text: 'The blended minimum return required across debt and equity providers to sustain firm value' },
          { id: 'C', text: 'Total annual advertising expenditure' },
          { id: 'D', text: 'Fixed depreciation of office furniture' }
        ],
        correctOptionId: 'B',
        explanation:
          'WACC weights the after-tax cost of debt and cost of equity by their target capital-structure proportions.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w2_mba_2',
        question: 'How does predictive AI forecasting improve multi-echelon supply chain operations?',
        options: [
          { id: 'A', text: 'It balances safety stock against demand volatility, reducing both stockouts and excess holding cost' },
          { id: 'B', text: 'It forces warehouses to stop tracking SKUs' },
          { id: 'C', text: 'It increases manual paper invoicing delays' },
          { id: 'D', text: 'It eliminates physical freight transit times completely' }
        ],
        correctOptionId: 'A',
        explanation:
          'Predictive demand sensing aligns procurement and inventory allocation with seasonality and lead-time risk.',
        category: 'AI & Technology'
      },
      {
        id: 'w2_mba_3',
        question: 'In strategic execution, what are the four steps of John Boyd’s OODA Loop?',
        options: [
          { id: 'A', text: 'Order, Organize, Deliver, Audit' },
          { id: 'B', text: 'Observe, Orient, Decide, Act' },
          { id: 'C', text: 'Open, Operate, Divide, Acquire' },
          { id: 'D', text: 'Output, Optimize, Delegate, Approve' }
        ],
        correctOptionId: 'B',
        explanation:
          'The Observe–Orient–Decide–Act loop helps leaders iterate decisions faster than competitors under uncertainty.',
        category: 'Aptitude & Reasoning'
      },
      {
        id: 'w2_mba_4',
        question: 'Which framework tracks financial, customer, internal process, and learning & growth KPIs together?',
        options: [
          { id: 'A', text: 'Balanced Scorecard' },
          { id: 'B', text: 'FIFO Inventory Method' },
          { id: 'C', text: 'Break-Even Chart' },
          { id: 'D', text: 'Straight-Line Depreciation' }
        ],
        correctOptionId: 'A',
        explanation:
          'Kaplan and Norton’s Balanced Scorecard links short-term financial results to long-term operational and capability drivers.',
        category: 'General Knowledge'
      },
      {
        id: 'w2_mba_5',
        question: 'During a consulting or product management interview case, what is the strongest first step after hearing the prompt?',
        options: [
          { id: 'A', text: 'Clarify the exact objective, constraints, and key terms before structuring an issue tree' },
          { id: 'B', text: 'Guess a final recommendation within five seconds' },
          { id: 'C', text: 'Recite unrelated textbook definitions for ten minutes' },
          { id: 'D', text: 'Ignore quantitative numbers provided by the interviewer' }
        ],
        correctOptionId: 'A',
        explanation:
          'Aligning on the exact goal and constraints prevents solving the wrong problem and frames a MECE structure.',
        category: 'Career & Industry'
      }
    ]
  },
  {
    id: 'week-2-general',
    weekNumber: 2,
    title: 'Week 2: General Fallback — Logic, Digital Safety & Communication',
    targetLevel: 'General',
    description:
      'Week 2 general fallback assessment focusing on percentages, earth science, digital security hygiene, and workplace communication.',
    passingScorePercent: 60,
    questions: [
      {
        id: 'w2_gen_1',
        question: 'A notebook marked at ₹200 is sold at a 15% discount. What is the selling price?',
        options: [
          { id: 'A', text: '₹165' },
          { id: 'B', text: '₹170' },
          { id: 'C', text: '₹175' },
          { id: 'D', text: '₹185' }
        ],
        correctOptionId: 'B',
        explanation: '15% of ₹200 = ₹30 discount. ₹200 − ₹30 = ₹170.',
        category: 'Aptitude & Reasoning'
      },
      {
        id: 'w2_gen_2',
        question: 'Why should you enable Two-Factor Authentication (2FA) on email and learning accounts?',
        options: [
          { id: 'A', text: 'It adds a second verification check so a leaked password alone cannot unlock your account' },
          { id: 'B', text: 'It slows down your computer monitor' },
          { id: 'C', text: 'It deletes old emails automatically' },
          { id: 'D', text: 'It disables Wi-Fi encryption' }
        ],
        correctOptionId: 'A',
        explanation:
          '2FA requires both something you know (password) and something you have (authenticator code/device), sharply reducing account takeovers.',
        category: 'AI & Technology'
      },
      {
        id: 'w2_gen_3',
        question: 'Which layer of Earth’s atmosphere contains the ozone layer that absorbs most harmful UV radiation?',
        options: [
          { id: 'A', text: 'Troposphere' },
          { id: 'B', text: 'Stratosphere' },
          { id: 'C', text: 'Thermosphere' },
          { id: 'D', text: 'Exosphere' }
        ],
        correctOptionId: 'B',
        explanation: 'The stratospheric ozone layer sits roughly 15–35 km above Earth and shields life from UV-B radiation.',
        category: 'General Knowledge'
      },
      {
        id: 'w2_gen_4',
        question: 'What makes a written project summary clear and persuasive for mentors or teachers?',
        options: [
          { id: 'A', text: 'Stating the goal, method used, measurable result, and what you learned concisely' },
          { id: 'B', text: 'Writing a single 600-word paragraph with no headings' },
          { id: 'C', text: 'Omitting any explanation of how the result was achieved' },
          { id: 'D', text: 'Using unexplained acronyms in every sentence' }
        ],
        correctOptionId: 'A',
        explanation:
          'Structured communication (goal → method → evidence → takeaway) makes reviews quick and actionable.',
        category: 'Career & Industry'
      },
      {
        id: 'w2_gen_5',
        question: 'Which unit measures electric current in the International System (SI)?',
        options: [
          { id: 'A', text: 'Volt' },
          { id: 'B', text: 'Ampere' },
          { id: 'C', text: 'Ohm' },
          { id: 'D', text: 'Watt' }
        ],
        correctOptionId: 'B',
        explanation: 'Ampere (A) measures electric current, Volt measures potential difference, and Ohm measures resistance.',
        category: 'Subject Knowledge'
      }
    ]
  },

  // ===========================================================================
  // WEEK 3 — INTERMEDIATE, DEGREE, MBA, GENERAL
  // ===========================================================================
  {
    id: 'week-3-intermediate',
    weekNumber: 3,
    title: 'Week 3: Intermediate (+2) Chemistry, Accounting & Analytical Logic',
    targetLevel: 'Intermediate',
    description:
      'Week 3 Intermediate test covering pH scale, financial trial balances, ratio reasoning, national symbols/history GK, and structured prompt habits.',
    passingScorePercent: 65,
    questions: [
      {
        id: 'w3_int_1',
        question: 'At 25 °C, an aqueous solution has a pH of 3. How does its hydrogen ion concentration [H⁺] compare to pure neutral water (pH 7)?',
        options: [
          { id: 'A', text: '4 times higher' },
          { id: 'B', text: '1,000 times higher' },
          { id: 'C', text: '10,000 times higher' },
          { id: 'D', text: '10,000 times lower' }
        ],
        correctOptionId: 'C',
        explanation:
          'Because pH is a base-10 logarithmic scale (pH = −log₁₀[H⁺]), a decrease of 4 pH units corresponds to 10⁴ = 10,000 times higher [H⁺].',
        category: 'Subject Knowledge'
      },
      {
        id: 'w3_int_2',
        question: 'In Intermediate Accountancy, why is a Trial Balance prepared at the end of an accounting period?',
        options: [
          { id: 'A', text: 'To check the arithmetical equality of total debits and total credits posted in ledger accounts' },
          { id: 'B', text: 'To calculate employee overtime hours' },
          { id: 'C', text: 'To replace bank statements permanently' },
          { id: 'D', text: 'To set government interest rates' }
        ],
        correctOptionId: 'A',
        explanation:
          'A Trial Balance lists closing debit and credit ledger balances to verify double-entry arithmetical accuracy before preparing final accounts.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w3_int_3',
        question: 'If the ratio of boys to girls in a coaching batch of 56 students is 4 : 3, how many girls are in the batch?',
        options: [
          { id: 'A', text: '18' },
          { id: 'B', text: '24' },
          { id: 'C', text: '32' },
          { id: 'D', text: '28' }
        ],
        correctOptionId: 'B',
        explanation: 'Total parts = 4 + 3 = 7. One part = 56 / 7 = 8. Girls = 3 × 8 = 24.',
        category: 'Aptitude & Reasoning'
      },
      {
        id: 'w3_int_4',
        question: 'Who is known as the chief architect (Chairman of the Drafting Committee) of the Constitution of India?',
        options: [
          { id: 'A', text: 'Dr. Rajendra Prasad' },
          { id: 'B', text: 'Dr. B. R. Ambedkar' },
          { id: 'C', text: 'Sardar Vallabhbhai Patel' },
          { id: 'D', text: 'C. Rajagopalachari' }
        ],
        correctOptionId: 'B',
        explanation: 'Dr. B. R. Ambedkar chaired the Constituent Assembly Drafting Committee.',
        category: 'General Knowledge'
      },
      {
        id: 'w3_int_5',
        question: 'When asking an AI tutor to explain a tricky Physics or Economics chapter, what prompt yields the clearest learning?',
        options: [
          { id: 'A', text: 'Ask for a step-by-step intuitive explanation with one worked example and then test yourself with 3 practice questions' },
          { id: 'B', text: 'Type only a single word with no class or syllabus context' },
          { id: 'C', text: 'Ask it to skip all explanations and show only final letters' },
          { id: 'D', text: 'Paste an unlabelled photo without stating what you tried' }
        ],
        correctOptionId: 'A',
        explanation:
          'Specifying your class level, asking for intuitive steps, and actively testing yourself promotes real comprehension.',
        category: 'AI & Technology'
      }
    ]
  },
  {
    id: 'week-3-degree',
    weekNumber: 3,
    title: 'Week 3: Degree APIs, Statistics, Corporate Law & Career Readiness',
    targetLevel: 'Degree',
    description:
      'Week 3 undergraduate quiz covering REST/HTTP fundamentals, statistical measures, company law basics, probability reasoning, and technical interviews.',
    passingScorePercent: 70,
    questions: [
      {
        id: 'w3_deg_1',
        question: 'In web engineering, which HTTP status code indicates that a request succeeded and a new resource was created?',
        options: [
          { id: 'A', text: '201 Created' },
          { id: 'B', text: '301 Moved Permanently' },
          { id: 'C', text: '403 Forbidden' },
          { id: 'D', text: '502 Bad Gateway' }
        ],
        correctOptionId: 'A',
        explanation: 'HTTP 201 Created confirms successful processing that resulted in one or more new resources being created.',
        category: 'AI & Technology'
      },
      {
        id: 'w3_deg_2',
        question: 'In statistics, which measure of central tendency is least affected by extreme outlier values?',
        options: [
          { id: 'A', text: 'Arithmetic Mean' },
          { id: 'B', text: 'Median' },
          { id: 'C', text: 'Range' },
          { id: 'D', text: 'Variance' }
        ],
        correctOptionId: 'B',
        explanation:
          'The median depends only on the middle ordered rank(s), whereas the arithmetic mean is pulled toward extreme outliers.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w3_deg_3',
        question: 'A fair six-sided die is rolled once. What is the probability of getting a prime number?',
        options: [
          { id: 'A', text: '1/6' },
          { id: 'B', text: '1/3' },
          { id: 'C', text: '1/2' },
          { id: 'D', text: '2/3' }
        ],
        correctOptionId: 'C',
        explanation: 'Prime numbers on a standard die {1,2,3,4,5,6} are {2, 3, 5}, so 3 out of 6 outcomes = 1/2.',
        category: 'Aptitude & Reasoning'
      },
      {
        id: 'w3_deg_4',
        question: 'What is a key legal characteristic of a registered joint-stock company compared to a sole proprietorship?',
        options: [
          { id: 'A', text: 'Separate legal entity with limited liability for shareholders' },
          { id: 'B', text: 'Automatic dissolution whenever any single shareholder transfers shares' },
          { id: 'C', text: 'No requirement to maintain statutory financial records' },
          { id: 'D', text: 'Shareholders must personally manage every daily operational task' }
        ],
        correctOptionId: 'A',
        explanation:
          'Incorporation grants separate legal personality and perpetual succession while capping shareholder liability to unpaid share capital.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w3_deg_5',
        question: 'When describing an academic project on a fresher resume, which format communicates impact best?',
        options: [
          { id: 'A', text: 'Action verb + what you built/analyzed + tools used + concrete outcome or metric' },
          { id: 'B', text: 'A generic list of course names without details' },
          { id: 'C', text: 'Copying the syllabus paragraph word-for-word' },
          { id: 'D', text: 'Listing every hobby unrelated to the role in bold uppercase' }
        ],
        correctOptionId: 'A',
        explanation:
          'Quantified action-result bullets let recruiters quickly see your technical contribution and problem-solving scope.',
        category: 'Career & Industry'
      }
    ]
  },
  {
    id: 'week-3-mba',
    weekNumber: 3,
    title: 'Week 3: MBA DuPont Analysis, Pricing Strategy & Organizational Leadership',
    targetLevel: 'MBA',
    description:
      'Week 3 MBA assessment covering financial ratio decomposition, price elasticity, change management, data governance, and boardroom communication.',
    passingScorePercent: 75,
    questions: [
      {
        id: 'w3_mba_1',
        question: 'In the classic three-step DuPont model, Return on Equity (ROE) is decomposed into which three multiplicative drivers?',
        options: [
          { id: 'A', text: 'Net Profit Margin × Asset Turnover × Financial Leverage (Equity Multiplier)' },
          { id: 'B', text: 'Gross Margin × Current Ratio × Quick Ratio' },
          { id: 'C', text: 'Debt-to-Equity × Inventory Days × Cash Conversion Cycle' },
          { id: 'D', text: 'EBITDA × Tax Rate × Dividend Yield' }
        ],
        correctOptionId: 'A',
        explanation:
          'ROE = (Net Income / Sales) × (Sales / Assets) × (Assets / Equity), isolating profitability, efficiency, and leverage.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w3_mba_2',
        question: 'If a product exhibits strongly inelastic demand (|PED| < 1), what typically happens to total sales revenue after a modest price increase?',
        options: [
          { id: 'A', text: 'Total revenue rises because percentage volume drop is smaller than percentage price gain' },
          { id: 'B', text: 'Total revenue falls to zero' },
          { id: 'C', text: 'Quantity demanded doubles immediately' },
          { id: 'D', text: 'Fixed costs increase proportionally' }
        ],
        correctOptionId: 'A',
        explanation:
          'When demand is price-inelastic, buyers reduce quantity proportionally less than the price hike, increasing total revenue.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w3_mba_3',
        question: 'A product costs ₹400 per unit to manufacture and sells for ₹500. What is the gross profit margin as a percentage of selling price?',
        options: [
          { id: 'A', text: '20%' },
          { id: 'B', text: '25%' },
          { id: 'C', text: '15%' },
          { id: 'D', text: '80%' }
        ],
        correctOptionId: 'A',
        explanation: 'Gross profit = ₹500 − ₹400 = ₹100. Gross margin = (100 / 500) × 100% = 20% (whereas markup on cost is 25%).',
        category: 'Aptitude & Reasoning'
      },
      {
        id: 'w3_mba_4',
        question: 'Which governance practice is critical before deploying generative AI tools on sensitive customer or HR datasets?',
        options: [
          { id: 'A', text: 'Data minimization, PII redaction, role-based access control, and human-in-the-loop auditability' },
          { id: 'B', text: 'Uploading raw payroll spreadsheets to public unauthenticated endpoints' },
          { id: 'C', text: 'Disabling logging so errors cannot be traced' },
          { id: 'D', text: 'Assuming model outputs never reflect training bias' }
        ],
        correctOptionId: 'A',
        explanation:
          'Enterprise AI governance protects privacy, regulatory compliance, and accountability through access controls and human oversight.',
        category: 'AI & Technology'
      },
      {
        id: 'w3_mba_5',
        question: 'Why does the Pyramid Principle (Minto) recommend leading executive memos with the main recommendation first?',
        options: [
          { id: 'A', text: 'Decision-makers grasp the conclusion immediately and then verify supporting arguments logically below it' },
          { id: 'B', text: 'It hides weak financial assumptions at the bottom' },
          { id: 'C', text: 'It doubles the page count of board decks' },
          { id: 'D', text: 'It avoids presenting quantitative evidence' }
        ],
        correctOptionId: 'A',
        explanation:
          'Top-down synthesis respects executive time and groups supporting data cleanly beneath the governing recommendation.',
        category: 'Career & Industry'
      }
    ]
  },
  {
    id: 'week-3-general',
    weekNumber: 3,
    title: 'Week 3: General Fallback — Quantitative Basics, Science & Tech Literacy',
    targetLevel: 'General',
    description:
      'Week 3 general fallback quiz covering ratio math, basic computing, geography/civics GK, and structured problem solving.',
    passingScorePercent: 60,
    questions: [
      {
        id: 'w3_gen_1',
        question: 'What does "CPU" stand for in computing?',
        options: [
          { id: 'A', text: 'Central Processing Unit' },
          { id: 'B', text: 'Core Power Utility' },
          { id: 'C', text: 'Cloud Protocol Upload' },
          { id: 'D', text: 'Compact Print Unit' }
        ],
        correctOptionId: 'A',
        explanation: 'CPU stands for Central Processing Unit, which executes program instructions.',
        category: 'AI & Technology'
      },
      {
        id: 'w3_gen_2',
        question: 'If 5 notebooks cost ₹125, how much will 8 notebooks cost at the same unit price?',
        options: [
          { id: 'A', text: '₹180' },
          { id: 'B', text: '₹200' },
          { id: 'C', text: '₹225' },
          { id: 'D', text: '₹250' }
        ],
        correctOptionId: 'B',
        explanation: 'Unit price = 125 / 5 = ₹25. Cost of 8 notebooks = 8 × 25 = ₹200.',
        category: 'Aptitude & Reasoning'
      },
      {
        id: 'w3_gen_3',
        question: 'Which river is the longest river flowing entirely or predominantly within India?',
        options: [
          { id: 'A', text: 'Ganga' },
          { id: 'B', text: 'Kaveri' },
          { id: 'C', text: 'Narmada' },
          { id: 'D', text: 'Tapi' }
        ],
        correctOptionId: 'A',
        explanation: 'The Ganga (Ganges), at over 2,500 km, is the longest river in India.',
        category: 'General Knowledge'
      },
      {
        id: 'w3_gen_4',
        question: 'In biology, what process do green plants use to convert sunlight, water, and carbon dioxide into glucose?',
        options: [
          { id: 'A', text: 'Photosynthesis' },
          { id: 'B', text: 'Fermentation' },
          { id: 'C', text: 'Evaporation' },
          { id: 'D', text: 'Condensation' }
        ],
        correctOptionId: 'A',
        explanation: 'Chlorophyll-containing plants perform photosynthesis to synthesize glucose and release oxygen.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w3_gen_5',
        question: 'What is the most effective way to prepare before attending a career mentoring session?',
        options: [
          { id: 'A', text: 'Bring 2–3 specific questions and summarize what you have already tried' },
          { id: 'B', text: 'Expect the mentor to choose your life goals without any input' },
          { id: 'C', text: 'Arrive without notes or goals' },
          { id: 'D', text: 'Skip follow-up actions afterward' }
        ],
        correctOptionId: 'A',
        explanation:
          'Prepared questions and context turn mentoring conversations into concrete next steps.',
        category: 'Career & Industry'
      }
    ]
  },

  // ===========================================================================
  // WEEK 4 — INTERMEDIATE, DEGREE, MBA, GENERAL
  // ===========================================================================
  {
    id: 'week-4-intermediate',
    weekNumber: 4,
    title: 'Week 4: Intermediate (+2) Integration, Markets & Exam Readiness',
    targetLevel: 'Intermediate',
    description:
      'Week 4 Intermediate quiz integrating core math/science/commerce principles, probability, Indian polity GK, AI awareness, and post-+2 pathway clarity.',
    passingScorePercent: 65,
    questions: [
      {
        id: 'w4_int_1',
        question: 'What is the value of the definite integral ∫₀¹ 3x² dx?',
        options: [
          { id: 'A', text: '1' },
          { id: 'B', text: '3' },
          { id: 'C', text: '1/3' },
          { id: 'D', text: '2' }
        ],
        correctOptionId: 'A',
        explanation: 'The antiderivative of 3x² is x³. Evaluating [x³] from 0 to 1 gives 1³ − 0³ = 1.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w4_int_2',
        question: 'Which macroeconomic indicator measures the total monetary value of all final goods and services produced within a country’s borders in a specific period?',
        options: [
          { id: 'A', text: 'Consumer Price Index (CPI)' },
          { id: 'B', text: 'Gross Domestic Product (GDP)' },
          { id: 'C', text: 'Fiscal Deficit' },
          { id: 'D', text: 'Balance of Trade' }
        ],
        correctOptionId: 'B',
        explanation: 'GDP quantifies domestic final output of goods and services over a quarter or fiscal year.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w4_int_3',
        question: 'A bag contains 3 red balls and 5 blue balls. One ball is drawn at random. What is the probability it is red?',
        options: [
          { id: 'A', text: '3/5' },
          { id: 'B', text: '3/8' },
          { id: 'C', text: '5/8' },
          { id: 'D', text: '1/3' }
        ],
        correctOptionId: 'B',
        explanation: 'Total balls = 3 + 5 = 8. Probability of drawing a red ball = 3 / 8.',
        category: 'Aptitude & Reasoning'
      },
      {
        id: 'w4_int_4',
        question: 'Which Fundamental Right in the Indian Constitution guarantees equality before the law?',
        options: [
          { id: 'A', text: 'Article 14 (Right to Equality)' },
          { id: 'B', text: 'Article 21A (Right to Education)' },
          { id: 'C', text: 'Article 25 (Freedom of Religion)' },
          { id: 'D', text: 'Article 32 (Constitutional Remedies)' }
        ],
        correctOptionId: 'A',
        explanation: 'Article 14 guarantees equality before the law and equal protection of the laws within India.',
        category: 'General Knowledge'
      },
      {
        id: 'w4_int_5',
        question: 'Why should Class 12 students explore both entrance exams and practical Additional Skills (spreadsheets, coding, English communication) before college?',
        options: [
          { id: 'A', text: 'Foundational digital and communication skills accelerate college projects, internships, and confidence from Semester 1' },
          { id: 'B', text: 'Additional skills replace board exam eligibility' },
          { id: 'C', text: 'Practical skills are only needed after retirement' },
          { id: 'D', text: 'College courses never require spreadsheets or presentations' }
        ],
        correctOptionId: 'A',
        explanation:
          'Combining strong board fundamentals with communication and digital fluency gives students an immediate head start in university.',
        category: 'Career & Industry'
      }
    ]
  },
  {
    id: 'week-4-degree',
    weekNumber: 4,
    title: 'Week 4: Degree Data Analytics, Cloud Concepts & Placement Prep',
    targetLevel: 'Degree',
    description:
      'Week 4 undergraduate quiz testing SQL aggregation, working capital management, data interpretation, machine learning basics, and workplace readiness.',
    passingScorePercent: 70,
    questions: [
      {
        id: 'w4_deg_1',
        question: 'In SQL, which clause filters grouped rows AFTER aggregate functions such as COUNT() or SUM() have been computed?',
        options: [
          { id: 'A', text: 'WHERE' },
          { id: 'B', text: 'HAVING' },
          { id: 'C', text: 'ORDER BY' },
          { id: 'D', text: 'DISTINCT' }
        ],
        correctOptionId: 'B',
        explanation:
          'WHERE filters individual rows before grouping, while HAVING filters groups created by GROUP BY.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w4_deg_2',
        question: 'How is Net Working Capital calculated on a company’s balance sheet?',
        options: [
          { id: 'A', text: 'Current Assets − Current Liabilities' },
          { id: 'B', text: 'Fixed Assets + Long-Term Debt' },
          { id: 'C', text: 'Total Revenue − Cost of Goods Sold' },
          { id: 'D', text: 'Share Capital ÷ Total Liabilities' }
        ],
        correctOptionId: 'A',
        explanation:
          'Net Working Capital equals Current Assets minus Current Liabilities, measuring short-term operational liquidity.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w4_deg_3',
        question: 'If a team completes a software sprint task in 12 days with 5 developers working equally, how many days would 6 developers take at the same rate?',
        options: [
          { id: 'A', text: '8 days' },
          { id: 'B', text: '10 days' },
          { id: 'C', text: '11 days' },
          { id: 'D', text: '14.4 days' }
        ],
        correctOptionId: 'B',
        explanation: 'Total effort = 5 × 12 = 60 developer-days. Divided among 6 developers: 60 / 6 = 10 days.',
        category: 'Aptitude & Reasoning'
      },
      {
        id: 'w4_deg_4',
        question: 'In supervised machine learning, what distinguishes classification from regression?',
        options: [
          { id: 'A', text: 'Classification predicts discrete categories/labels, while regression predicts continuous numerical values' },
          { id: 'B', text: 'Classification requires no training data' },
          { id: 'C', text: 'Regression can only process images' },
          { id: 'D', text: 'Both terms mean identical algorithms' }
        ],
        correctOptionId: 'A',
        explanation:
          'Supervised classification assigns class labels (e.g., spam vs. legitimate), whereas regression estimates continuous quantities (e.g., price).',
        category: 'AI & Technology'
      },
      {
        id: 'w4_deg_5',
        question: 'During campus placement group discussions or interviews, what demonstrates strong collaborative leadership?',
        options: [
          { id: 'A', text: 'Listening actively, synthesizing differing viewpoints, and keeping the team focused on solutions' },
          { id: 'B', text: 'Interrupting everyone loudly to dominate airtime' },
          { id: 'C', text: 'Staying completely silent until the session ends' },
          { id: 'D', text: 'Dismissing teammates’ points without reasoning' }
        ],
        correctOptionId: 'A',
        explanation:
          'Evaluators look for clarity, structured reasoning, and constructive listening rather than volume alone.',
        category: 'Career & Industry'
      }
    ]
  },
  {
    id: 'week-4-mba',
    weekNumber: 4,
    title: 'Week 4: MBA Mergers, Capital Allocation, AI Strategy & Leadership',
    targetLevel: 'MBA',
    description:
      'Week 4 MBA assessment covering M&A synergy logic, working capital cash conversion, executive decision bias, AI ROI, and leadership alignment.',
    passingScorePercent: 75,
    questions: [
      {
        id: 'w4_mba_1',
        question: 'Why do many corporate Mergers & Acquisitions (M&A) fail to realize projected shareholder value?',
        options: [
          { id: 'A', text: 'Overpaying for control premiums and underestimating post-merger cultural and systems integration friction' },
          { id: 'B', text: 'Having too much positive operating cash flow' },
          { id: 'C', text: 'Preparing audited financial statements' },
          { id: 'D', text: 'Measuring customer retention metrics' }
        ],
        correctOptionId: 'A',
        explanation:
          'Synergies are often overstated in valuation models while post-merger integration of people, ERP systems, and customers is complex and costly.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w4_mba_2',
        question: 'Which formula accurately defines the Cash Conversion Cycle (CCC) in working capital management?',
        options: [
          { id: 'A', text: 'DIO (Days Inventory Outstanding) + DSO (Days Sales Outstanding) − DPO (Days Payable Outstanding)' },
          { id: 'B', text: 'DSO − DIO − DPO' },
          { id: 'C', text: 'Net Income ÷ Total Equity' },
          { id: 'D', text: 'Total Debt ÷ EBITDA' }
        ],
        correctOptionId: 'A',
        explanation:
          'CCC = DIO + DSO − DPO tracks how many days cash remains tied up between paying suppliers and collecting from customers.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w4_mba_3',
        question: 'A firm evaluates an AI workflow investment costing ₹24 lakh upfront that saves ₹8 lakh annually in verified operating costs over 4 years (ignoring discounting). What is the simple payback period?',
        options: [
          { id: 'A', text: '2 years' },
          { id: 'B', text: '3 years' },
          { id: 'C', text: '4 years' },
          { id: 'D', text: '0.33 years' }
        ],
        correctOptionId: 'B',
        explanation: 'Simple payback period = ₹24 lakh / ₹8 lakh per year = 3 years.',
        category: 'Aptitude & Reasoning'
      },
      {
        id: 'w4_mba_4',
        question: 'When evaluating an enterprise AI pilot before company-wide rollout, what should leadership prioritize?',
        options: [
          { id: 'A', text: 'Clear baseline KPIs, error/hallucination tolerances, total ownership cost, and workflow adoption metrics' },
          { id: 'B', text: 'Launching without measuring baseline cycle time or accuracy' },
          { id: 'C', text: 'Replacing employee training entirely with slide decks' },
          { id: 'D', text: 'Ignoring security review until after public launch' }
        ],
        correctOptionId: 'A',
        explanation:
          'Disciplined AI pilots tie model accuracy, risk controls, and unit cost directly to measurable business workflow outcomes.',
        category: 'AI & Technology'
      },
      {
        id: 'w4_mba_5',
        question: 'What is "confirmation bias" in strategic leadership decisions, and how do high-performing teams counter it?',
        options: [
          { id: 'A', text: 'Seeking only evidence that supports an initial belief; countered by structured red-teaming and pre-mortem reviews' },
          { id: 'B', text: 'Confirming meeting calendar invites; countered by cancelling standups' },
          { id: 'C', text: 'Verifying ledger totals twice; countered by skipping audits' },
          { id: 'D', text: 'Benchmarking competitors; countered by ignoring market data' }
        ],
        correctOptionId: 'A',
        explanation:
          'Pre-mortems and designated devil’s-advocate reviews surface disconfirming evidence before irreversible capital is committed.',
        category: 'Career & Industry'
      }
    ]
  },
  {
    id: 'week-4-general',
    weekNumber: 4,
    title: 'Week 4: General Fallback — Critical Thinking, World GK & AI Habits',
    targetLevel: 'General',
    description:
      'Week 4 general fallback assessment testing averages, Earth geography, critical verification of digital information, and career planning basics.',
    passingScorePercent: 60,
    questions: [
      {
        id: 'w4_gen_1',
        question: 'The average of 4 test scores is 75. If three of the scores are 70, 80, and 72, what is the fourth score?',
        options: [
          { id: 'A', text: '74' },
          { id: 'B', text: '76' },
          { id: 'C', text: '78' },
          { id: 'D', text: '82' }
        ],
        correctOptionId: 'C',
        explanation: 'Total of 4 scores = 4 × 75 = 300. Sum of three = 70 + 80 + 72 = 222. Fourth score = 300 − 222 = 78.',
        category: 'Aptitude & Reasoning'
      },
      {
        id: 'w4_gen_2',
        question: 'Which ocean is the largest and deepest on Earth?',
        options: [
          { id: 'A', text: 'Atlantic Ocean' },
          { id: 'B', text: 'Indian Ocean' },
          { id: 'C', text: 'Pacific Ocean' },
          { id: 'D', text: 'Arctic Ocean' }
        ],
        correctOptionId: 'C',
        explanation: 'The Pacific Ocean covers roughly one-third of Earth’s surface and contains the Mariana Trench.',
        category: 'General Knowledge'
      },
      {
        id: 'w4_gen_3',
        question: 'What is "AI hallucination" in large language models?',
        options: [
          { id: 'A', text: 'When a model generates fluent, confident-sounding text that is factually incorrect or fabricated' },
          { id: 'B', text: 'When a screen brightness slider dims automatically' },
          { id: 'C', text: 'When a computer restarts for updates' },
          { id: 'D', text: 'When two spreadsheets are merged correctly' }
        ],
        correctOptionId: 'A',
        explanation:
          'Because language models predict probable tokens rather than consulting truth directly, they can invent citations, numbers, or facts unless grounded and verified.',
        category: 'AI & Technology'
      },
      {
        id: 'w4_gen_4',
        question: 'In basic scientific method, what is a testable hypothesis?',
        options: [
          { id: 'A', text: 'A proposed explanation that can be evaluated through reproducible observation or experiment' },
          { id: 'B', text: 'An opinion that cannot be checked under any condition' },
          { id: 'C', text: 'A final law proven without collecting evidence' },
          { id: 'D', text: 'A random guess kept secret' }
        ],
        correctOptionId: 'A',
        explanation:
          'Scientific hypotheses make falsifiable predictions tested against controlled evidence.',
        category: 'Subject Knowledge'
      },
      {
        id: 'w4_gen_5',
        question: 'Why is setting a small weekly learning milestone more effective than vague yearly resolutions?',
        options: [
          { id: 'A', text: 'Weekly checkpoints create immediate feedback, momentum, and measurable progress' },
          { id: 'B', text: 'Weekly milestones eliminate the need to track what you learned' },
          { id: 'C', text: 'Long-term goals never require short-term actions' },
          { id: 'D', text: 'Weekly plans prevent revising weak topics' }
        ],
        correctOptionId: 'A',
        explanation:
          'Short feedback loops make progress visible and help adjust study strategies early.',
        category: 'Career & Industry'
      }
    ]
  }
];

export function getWeeklyQuizzesForCategory(
  category: WeeklyQuizTargetLevel
): WeeklyQuizDefinition[] {
  return WEEKLY_QUIZZES_CATALOG
    .filter((q) => q.targetLevel === category)
    .sort((a, b) => a.weekNumber - b.weekNumber);
}
