import { AssessmentQuestion, StudentProfile, QuizQuestion as DegreeSkillQuizQuestion } from '../types';
import {
  WEEKLY_QUIZZES_CATALOG,
  WeeklyQuizDefinition,
  WeeklyQuizQuestion,
  WeeklyQuizQuestionCategory,
  WeeklyQuizTargetLevel
} from '../data/weeklyQuizData';
import {
  addDaysToDateKey,
  diffCalendarDays,
  getLocalDateKey,
  parseDateKey
} from '../utils/examCountdownPlanner';
import {
  DegreeCatalogKey,
  DiplomaBranchInfo,
  DiplomaBranchKey,
  resolveDegreeCatalogKey,
  resolveDiplomaBranchInfo
} from '../utils/studentEligibility';
import { DOMAIN_BANKS_PART1, RawMCQ } from '../data/degreeDiplomaQuestionsPart1';
import { DOMAIN_BANKS_PART2, SECTION_B_APTITUDE_BANK } from '../data/degreeDiplomaQuestionsPart2';
import {
  BBA_FINANCE_SPECIALIZED_BANK,
  BBA_MARKETING_MANAGEMENT_BANK,
  BCA_AI_COMPUTING_EXTRA_BANK,
  FOUNDATION_ACCOUNTANCY_BANK,
  FOUNDATION_BIOLOGY_HEALTH_BANK,
  FOUNDATION_CHEMISTRY_BANK,
  FOUNDATION_COMMERCE_BUSINESS_BANK,
  FOUNDATION_MATH_BANK,
  FOUNDATION_PHYSICS_BANK,
  LAW_CONSTITUTIONAL_BANK,
  LAW_CONTRACTS_COMMERCIAL_BANK,
  SECTION_B_APTITUDE_EXTRA_BANK
} from '../data/degreeDiplomaQuestionsPart3';
import {
  MCA_MTECH_ADVANCED_BANK,
  TECH_CORE_ENGG_BRANCH_BANK,
  TECH_PROGRAMMING_DSA_BANK
} from '../data/engineeringAndTechPgQuestions';
import {
  DEGREE_COMMERCE_FINANCE_BANK,
  MBA_MANAGEMENT_BANK,
  MCOM_ADVANCED_BANK
} from '../data/pgAndManagementQuestions';
import { DEGREE_LEVEL_APTITUDE_BANK } from '../data/degreeLevelAptitudeBank';
import {
  MA_ECONOMICS_BANK,
  MA_HUMANITIES_PSYCH_BANK,
  MSC_BIOTECH_LIFESCI_BANK,
  MSC_CHEMISTRY_BANK,
  MSC_MATH_STATS_BANK,
  MSC_PHYSICS_BANK,
  OTHER_DEGREE_MULTIDISCIPLINARY_BANK
} from '../data/medicalHealthAndSciencePgQuestions';
import {
  BIOLOGY_QUESTIONS,
  CHEMISTRY_QUESTIONS,
  CIVICS_QUESTIONS,
  COMMERCE_QUESTIONS,
  COMPUTER_SCIENCE_QUESTIONS,
  ECONOMICS_QUESTIONS,
  HISTORY_QUESTIONS,
  MATH_QUESTIONS,
  PHYSICS_QUESTIONS
} from '../data/intermediateStreamAssessments';
import {
  CONTINUOUS_AI_TECH_BANK,
  CONTINUOUS_CAREER_BANK,
  CONTINUOUS_GK_BANK,
  DIPLOMA_BRANCH_EXTENSION_BANK,
  ExtensionRawMCQ
} from '../data/weeklyQuizBankExtensions';
import {
  AcademicTermInfo,
  getActiveAcademicTerm
} from './academicProgressionService';
import { BCOM_CATALOG } from '../data/degreeSkills/bcomSkillsData';
import { BBA_CATALOG } from '../data/degreeSkills/bbaSkillsData';
import { BCA_CATALOG } from '../data/degreeSkills/bcaSkillsData';
import { BA_CATALOG } from '../data/degreeSkills/baSkillsData';
import { BTECH_CATALOG } from '../data/degreeSkills/btechSkillsData';
import { MBA_SEMESTERS_1_TO_2 } from '../data/degreeSkills/mbaSkillsPart1';
import { DegreeSemesterEntry } from '../data/degreeSkills/shared';
import { BOARD_CURRICULUM_MAP } from '../data/boardCurriculumData';
import { ALL_DEGREE_TOPICS } from '../data/degreeCurriculumData';

/**
 * Monday of Month 1, Week 1.
 * - Month 1 (Weeks 1–4): 2026-11-02 .. 2026-11-29
 * - Month 2 (Weeks 5–8): 2026-11-30 .. 2026-12-27 (Dec 1, 2026 falls in Week 5!)
 * - Month 3+ (Weeks 9+): 2026-12-28 onward, continuing indefinitely every 7 days.
 */
export const WEEKLY_CYCLE_EPOCH_DATE_KEY = '2026-11-02';
const NO_REPEAT_WINDOW_WEEKS = 8;
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export interface WeekDateWindow {
  weekNumber: number;
  monthNumber: number;
  weekInMonth: number;
  startDateKey: string;
  endDateKey: string;
  dateRangeLabel: string;
}

export interface WeeklyCycleContext {
  todayDateKey: string;
  currentWeekNumber: number;
  currentMonthNumber: number;
  weekInMonth: number;
  currentWeekWindow: WeekDateWindow;
  nextWeekWindow: WeekDateWindow;
  daysUntilNextWeek: number;
}

interface InternalCandidateMCQ {
  id: string;
  question: string;
  options: [string, string, string, string]; // index 0 is canonical correct answer
  explanation: string;
  category: WeeklyQuizQuestionCategory;
  minYear?: 1 | 2 | 3;
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createPrng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function normalizeStem(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function formatShortDate(dateKey: string): string {
  const dt = parseDateKey(dateKey);
  if (!dt) return dateKey;
  return dt.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });
}

function formatDateRangeLabel(startKey: string, endKey: string): string {
  const startDt = parseDateKey(startKey);
  const endDt = parseDateKey(endKey);
  if (!startDt || !endDt) return `${startKey} – ${endKey}`;
  const startStr = formatShortDate(startKey);
  const endStr = endDt.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
  return `${startStr} – ${endStr}`;
}

export function getWeekDateWindow(weekNumber: number): WeekDateWindow {
  const safeWeek = Math.max(1, Math.floor(weekNumber));
  const offsetDays = (safeWeek - 1) * 7;
  const startDateKey = addDaysToDateKey(WEEKLY_CYCLE_EPOCH_DATE_KEY, offsetDays);
  const endDateKey = addDaysToDateKey(startDateKey, 6);
  const monthNumber = Math.floor((safeWeek - 1) / 4) + 1;
  const weekInMonth = ((safeWeek - 1) % 4) + 1;

  return {
    weekNumber: safeWeek,
    monthNumber,
    weekInMonth,
    startDateKey,
    endDateKey,
    dateRangeLabel: formatDateRangeLabel(startDateKey, endDateKey)
  };
}

export function getWeeklyCycleContext(referenceDate: Date = new Date()): WeeklyCycleContext {
  const todayDateKey = getLocalDateKey(referenceDate);
  const diffDays = diffCalendarDays(WEEKLY_CYCLE_EPOCH_DATE_KEY, todayDateKey) ?? 0;
  const rawWeek = Math.floor(diffDays / 7) + 1;
  // Guarantee at least Weeks 1–4 are accessible even if a device clock predates the epoch
  const currentWeekNumber = Math.max(4, rawWeek);
  const currentWeekWindow = getWeekDateWindow(currentWeekNumber);
  const nextWeekWindow = getWeekDateWindow(currentWeekNumber + 1);
  const daysUntilNextWeek = Math.max(
    1,
    diffCalendarDays(todayDateKey, nextWeekWindow.startDateKey) ?? 7
  );

  return {
    todayDateKey,
    currentWeekNumber,
    currentMonthNumber: currentWeekWindow.monthNumber,
    weekInMonth: currentWeekWindow.weekInMonth,
    currentWeekWindow,
    nextWeekWindow,
    daysUntilNextWeek
  };
}

function fromRawMCQ(
  raw: RawMCQ,
  category: WeeklyQuizQuestionCategory,
  minYear?: 1 | 2 | 3
): InternalCandidateMCQ {
  return {
    id: raw.id,
    question: raw.question,
    options: raw.options,
    explanation: raw.explanation,
    category,
    minYear
  };
}

function fromExtensionMCQ(ext: ExtensionRawMCQ): InternalCandidateMCQ {
  return {
    id: ext.id,
    question: ext.question,
    options: ext.options,
    explanation: ext.explanation,
    category: ext.category,
    minYear: ext.minYear
  };
}

function fromAssessmentQuestion(
  aq: AssessmentQuestion,
  category: WeeklyQuizQuestionCategory
): InternalCandidateMCQ | null {
  const correctOpt = aq.options.find((o) => o.id === aq.correctAnswer);
  if (!correctOpt || aq.options.length < 4) return null;
  const others = aq.options.filter((o) => o.id !== aq.correctAnswer).map((o) => o.text);
  if (others.length < 3) return null;
  return {
    id: aq.id,
    question: aq.question,
    options: [correctOpt.text, others[0], others[1], others[2]],
    explanation: aq.explanation,
    category
  };
}

function mapAssessmentPool(
  pool: AssessmentQuestion[],
  category: WeeklyQuizQuestionCategory
): InternalCandidateMCQ[] {
  return pool
    .map((q) => fromAssessmentQuestion(q, category))
    .filter((q): q is InternalCandidateMCQ => q !== null);
}

function materializeQuestion(
  candidate: InternalCandidateMCQ,
  weekNumber: number,
  targetLevel: WeeklyQuizTargetLevel,
  branchKey: string,
  slotIndex: number
): WeeklyQuizQuestion {
  const rng = createPrng(hashSeed(`${weekNumber}:${targetLevel}:${branchKey}:${slotIndex}:${candidate.id}`));
  const correctText = candidate.options[0];
  const distractors = [candidate.options[1], candidate.options[2], candidate.options[3]];

  // Deterministic Fisher-Yates for distractors
  for (let i = distractors.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [distractors[i], distractors[j]] = [distractors[j], distractors[i]];
  }

  // Deterministic balanced target slot (spread across A, B, C, D)
  const targetIdx = (weekNumber + slotIndex + Math.floor(rng() * 4)) % 4;
  const orderedTexts: string[] = [];
  let dPtr = 0;
  for (let i = 0; i < 4; i++) {
    if (i === targetIdx) {
      orderedTexts.push(correctText);
    } else {
      orderedTexts.push(distractors[dPtr++]);
    }
  }

  return {
    id: `w${weekNumber}_${targetLevel.toLowerCase()}_${branchKey}_q${slotIndex + 1}_${candidate.id}`,
    question: candidate.question,
    options: orderedTexts.map((text, idx) => ({
      id: OPTION_LETTERS[idx],
      text
    })),
    correctOptionId: OPTION_LETTERS[targetIdx],
    explanation: candidate.explanation,
    category: candidate.category
  };
}

function selectNonRepeatingCandidate(params: {
  pool: InternalCandidateMCQ[];
  weekNumber: number;
  targetLevel: WeeklyQuizTargetLevel;
  branchKey: string;
  slotIndex: number;
  lastUsedWeekByStem: Map<string, number>;
  usedStemsThisQuiz: Set<string>;
  preferredYear?: 1 | 2 | 3;
}): InternalCandidateMCQ | null {
  const {
    pool,
    weekNumber,
    targetLevel,
    branchKey,
    slotIndex,
    lastUsedWeekByStem,
    usedStemsThisQuiz,
    preferredYear
  } = params;

  const available = pool.filter((q) => !usedStemsThisQuiz.has(normalizeStem(q.question)));
  if (available.length === 0) return null;

  // Prefer questions not used within NO_REPEAT_WINDOW_WEEKS (or never used)
  const freshCandidates = available.filter((q) => {
    const lastWeek = lastUsedWeekByStem.get(normalizeStem(q.question));
    return lastWeek === undefined || weekNumber - lastWeek > NO_REPEAT_WINDOW_WEEKS;
  });

  let candidateSet = freshCandidates;
  if (candidateSet.length === 0) {
    // Fallback: pick candidates with the OLDEST last-used week (never repeat consecutive week if avoidable)
    let minLastWeek = Infinity;
    for (const q of available) {
      const lw = lastUsedWeekByStem.get(normalizeStem(q.question)) ?? -1;
      if (lw < minLastWeek) minLastWeek = lw;
    }
    candidateSet = available.filter(
      (q) => (lastUsedWeekByStem.get(normalizeStem(q.question)) ?? -1) === minLastWeek
    );
  }

  // Year/Semester tier preference for Diploma when matching items exist in candidateSet
  if (preferredYear) {
    const yearMatched = candidateSet.filter(
      (q) => q.minYear === undefined || q.minYear <= preferredYear
    );
    const exactOrClose = candidateSet.filter((q) => q.minYear === preferredYear);
    if (exactOrClose.length > 0 && weekNumber % 2 === 0) {
      candidateSet = exactOrClose;
    } else if (yearMatched.length > 0) {
      candidateSet = yearMatched;
    }
  }

  const rng = createPrng(hashSeed(`pick:${weekNumber}:${targetLevel}:${branchKey}:${slotIndex}`));
  const chosen = candidateSet[Math.floor(rng() * candidateSet.length)];
  const stem = normalizeStem(chosen.question);
  usedStemsThisQuiz.add(stem);
  lastUsedWeekByStem.set(stem, weekNumber);
  return chosen;
}

function getDiplomaBranchPools(branchKey: DiplomaBranchKey, rawBranchName: string): {
  technicalPool: InternalCandidateMCQ[];
  practicalPool: InternalCandidateMCQ[];
} {
  const lowerName = rawBranchName.toLowerCase();
  const isMechatronicsOrRobotics =
    lowerName.includes('mechatronic') || lowerName.includes('robot') || lowerName.includes('auto');

  const part2 = DOMAIN_BANKS_PART2;
  const techDip = (key: keyof typeof part2, cat: WeeklyQuizQuestionCategory) =>
    (part2[key] || []).map((q) => fromRawMCQ(q, cat));

  switch (branchKey) {
    case 'computer':
      return {
        technicalPool: [
          ...techDip('diploma_computing_ai', 'Technical Fundamentals'),
          ...TECH_PROGRAMMING_DSA_BANK.map((q) => fromRawMCQ(q, 'Technical Fundamentals', 2)),
          ...BCA_AI_COMPUTING_EXTRA_BANK.map((q) => fromRawMCQ(q, 'Technical Fundamentals', 2)),
          ...FOUNDATION_MATH_BANK.map((q) => fromRawMCQ(q, 'Technical Fundamentals', 1))
        ],
        practicalPool: [
          ...DIPLOMA_BRANCH_EXTENSION_BANK.computer.map(fromExtensionMCQ),
          ...techDip('diploma_computing_ai', 'Practical Concepts')
        ]
      };
    case 'electrical':
      return {
        technicalPool: [
          ...techDip('diploma_ece_eee', 'Technical Fundamentals'),
          ...TECH_CORE_ENGG_BRANCH_BANK.filter((q) => q.id.startsWith('engg_ee_') || q.id.startsWith('engg_ec_')).map(
            (q) => fromRawMCQ(q, 'Technical Fundamentals', 2)
          ),
          ...FOUNDATION_PHYSICS_BANK.map((q) => fromRawMCQ(q, 'Technical Fundamentals', 1))
        ],
        practicalPool: [
          ...DIPLOMA_BRANCH_EXTENSION_BANK.electrical.map(fromExtensionMCQ),
          ...techDip('diploma_ece_eee', 'Practical Concepts')
        ]
      };
    case 'electronics':
      return {
        technicalPool: [
          ...techDip('diploma_ece_eee', 'Technical Fundamentals'),
          ...TECH_CORE_ENGG_BRANCH_BANK.filter((q) => q.id.startsWith('engg_ec_') || q.id.startsWith('engg_ee_')).map(
            (q) => fromRawMCQ(q, 'Technical Fundamentals', 2)
          ),
          ...FOUNDATION_PHYSICS_BANK.map((q) => fromRawMCQ(q, 'Technical Fundamentals', 1))
        ],
        practicalPool: [
          ...DIPLOMA_BRANCH_EXTENSION_BANK.electronics.map(fromExtensionMCQ),
          ...techDip('diploma_ece_eee', 'Practical Concepts')
        ]
      };
    case 'mechanical':
      return {
        technicalPool: [
          ...techDip('diploma_mech_auto_robotics', 'Technical Fundamentals'),
          ...(isMechatronicsOrRobotics ? techDip('diploma_ece_eee', 'Technical Fundamentals') : []),
          ...TECH_CORE_ENGG_BRANCH_BANK.filter((q) => q.id.startsWith('engg_me_')).map((q) =>
            fromRawMCQ(q, 'Technical Fundamentals', 2)
          ),
          ...FOUNDATION_PHYSICS_BANK.map((q) => fromRawMCQ(q, 'Technical Fundamentals', 1))
        ],
        practicalPool: [
          ...DIPLOMA_BRANCH_EXTENSION_BANK.mechanical.map(fromExtensionMCQ),
          ...(isMechatronicsOrRobotics
            ? DIPLOMA_BRANCH_EXTENSION_BANK.electronics.slice(0, 4).map(fromExtensionMCQ)
            : []),
          ...techDip('diploma_mech_auto_robotics', 'Practical Concepts')
        ]
      };
    case 'civil':
      return {
        technicalPool: [
          ...techDip('diploma_civil_chem', 'Technical Fundamentals'),
          ...TECH_CORE_ENGG_BRANCH_BANK.filter((q) => q.id.startsWith('engg_ce_')).map((q) =>
            fromRawMCQ(q, 'Technical Fundamentals', 2)
          ),
          ...FOUNDATION_MATH_BANK.map((q) => fromRawMCQ(q, 'Technical Fundamentals', 1))
        ],
        practicalPool: [
          ...DIPLOMA_BRANCH_EXTENSION_BANK.civil.map(fromExtensionMCQ),
          ...techDip('diploma_civil_chem', 'Practical Concepts')
        ]
      };
    case 'chemical':
      return {
        technicalPool: [
          ...techDip('diploma_civil_chem', 'Technical Fundamentals'),
          ...TECH_CORE_ENGG_BRANCH_BANK.filter((q) => q.id.startsWith('engg_ch_') || q.id.startsWith('engg_me_')).map(
            (q) => fromRawMCQ(q, 'Technical Fundamentals', 2)
          ),
          ...FOUNDATION_CHEMISTRY_BANK.map((q) => fromRawMCQ(q, 'Technical Fundamentals', 1))
        ],
        practicalPool: [
          ...DIPLOMA_BRANCH_EXTENSION_BANK.chemical.map(fromExtensionMCQ),
          ...techDip('diploma_civil_chem', 'Practical Concepts')
        ]
      };
    case 'health_pharma':
      return {
        technicalPool: [
          ...techDip('diploma_health_pharma_mlt', 'Technical Fundamentals'),
          ...FOUNDATION_BIOLOGY_HEALTH_BANK.map((q) => fromRawMCQ(q, 'Technical Fundamentals', 1)),
          ...FOUNDATION_CHEMISTRY_BANK.map((q) => fromRawMCQ(q, 'Technical Fundamentals', 1))
        ],
        practicalPool: [
          ...DIPLOMA_BRANCH_EXTENSION_BANK.health_pharma.map(fromExtensionMCQ),
          ...techDip('diploma_health_pharma_mlt', 'Practical Concepts')
        ]
      };
    case 'agri_biotech':
      return {
        technicalPool: [
          ...techDip('diploma_agri_biotech', 'Technical Fundamentals'),
          ...FOUNDATION_BIOLOGY_HEALTH_BANK.map((q) => fromRawMCQ(q, 'Technical Fundamentals', 1)),
          ...FOUNDATION_CHEMISTRY_BANK.map((q) => fromRawMCQ(q, 'Technical Fundamentals', 1))
        ],
        practicalPool: [
          ...DIPLOMA_BRANCH_EXTENSION_BANK.agri_biotech.map(fromExtensionMCQ),
          ...techDip('diploma_agri_biotech', 'Practical Concepts')
        ]
      };
    case 'vocational_mgmt':
      return {
        technicalPool: [
          ...techDip('diploma_hospitality_business_design', 'Technical Fundamentals'),
          ...FOUNDATION_COMMERCE_BUSINESS_BANK.map((q) => fromRawMCQ(q, 'Technical Fundamentals', 1)),
          ...FOUNDATION_ACCOUNTANCY_BANK.map((q) => fromRawMCQ(q, 'Technical Fundamentals', 2))
        ],
        practicalPool: [
          ...DIPLOMA_BRANCH_EXTENSION_BANK.vocational_mgmt.map(fromExtensionMCQ),
          ...techDip('diploma_hospitality_business_design', 'Practical Concepts')
        ]
      };
    default:
      return {
        technicalPool: [
          ...techDip('diploma_computing_ai', 'Technical Fundamentals'),
          ...techDip('diploma_ece_eee', 'Technical Fundamentals'),
          ...techDip('diploma_mech_auto_robotics', 'Technical Fundamentals'),
          ...techDip('diploma_civil_chem', 'Technical Fundamentals'),
          ...FOUNDATION_MATH_BANK.map((q) => fromRawMCQ(q, 'Technical Fundamentals', 1)),
          ...FOUNDATION_PHYSICS_BANK.map((q) => fromRawMCQ(q, 'Technical Fundamentals', 1))
        ],
        practicalPool: [
          ...DIPLOMA_BRANCH_EXTENSION_BANK.computer.slice(0, 3).map(fromExtensionMCQ),
          ...DIPLOMA_BRANCH_EXTENSION_BANK.electrical.slice(0, 3).map(fromExtensionMCQ),
          ...DIPLOMA_BRANCH_EXTENSION_BANK.mechanical.slice(0, 3).map(fromExtensionMCQ),
          ...DIPLOMA_BRANCH_EXTENSION_BANK.civil.slice(0, 3).map(fromExtensionMCQ)
        ]
      };
  }
}

function getDiplomaAptitudePools(): {
  quantPool: InternalCandidateMCQ[];
  reasoningPool: InternalCandidateMCQ[];
} {
  const combined = [...SECTION_B_APTITUDE_BANK, ...SECTION_B_APTITUDE_EXTRA_BANK];
  const quantTopics = ['numerical', 'quantitative', 'data interpretation', 'problem solving'];
  const quantPool = combined
    .filter((q) => quantTopics.some((t) => q.topic.toLowerCase().includes(t)))
    .map((q) => fromRawMCQ(q, 'Aptitude & Reasoning'));
  const reasoningPool = combined
    .filter((q) => !quantTopics.some((t) => q.topic.toLowerCase().includes(t)))
    .map((q) => fromRawMCQ(q, 'Aptitude & Reasoning'));

  return {
    quantPool: quantPool.length > 0 ? quantPool : combined.map((q) => fromRawMCQ(q, 'Aptitude & Reasoning')),
    reasoningPool: reasoningPool.length > 0 ? reasoningPool : combined.map((q) => fromRawMCQ(q, 'Aptitude & Reasoning'))
  };
}

function fromDegreeSkillQuiz(
  q: DegreeSkillQuizQuestion,
  category: WeeklyQuizQuestionCategory
): InternalCandidateMCQ | null {
  const correctOpt = q.options.find((o) => o.id === q.correctAnswer);
  if (!correctOpt || q.options.length < 4) return null;
  const others = q.options.filter((o) => o.id !== q.correctAnswer).map((o) => o.text);
  if (others.length < 3) return null;
  return {
    id: q.id,
    question: q.question,
    options: [correctOpt.text, others[0], others[1], others[2]],
    explanation: q.explanation || q.hint || '',
    category
  };
}

function extractDegreeSemesterSkillQuestions(
  semesters: DegreeSemesterEntry[],
  semesterNumber: number,
  category: WeeklyQuizQuestionCategory
): InternalCandidateMCQ[] {
  const matchedSem =
    semesters.find((s) => s.semesterNumber === semesterNumber) ||
    semesters[Math.min(semesters.length - 1, Math.max(0, semesterNumber - 1))];
  if (!matchedSem) return [];

  const candidates: InternalCandidateMCQ[] = [];
  for (const mod of matchedSem.modules) {
    for (const les of mod.lessons) {
      if (Array.isArray(les.quiz)) {
        for (const q of les.quiz) {
          const item = fromDegreeSkillQuiz(q, category);
          if (item) candidates.push(item);
        }
      }
    }
  }
  return candidates;
}

function extractDegreeTopicsPool(
  courseKey: DegreeCatalogKey,
  semesterNumber: number,
  category: WeeklyQuizQuestionCategory
): InternalCandidateMCQ[] {
  const candidates: InternalCandidateMCQ[] = [];
  const semHintPattern = new RegExp(`semester\\s*${semesterNumber}`, 'i');

  for (const topic of ALL_DEGREE_TOPICS) {
    const hintMatch =
      semHintPattern.test(topic.semesterHint) ||
      (semesterNumber <= 2 && /year\s*1/i.test(topic.semesterHint)) ||
      (semesterNumber >= 3 && semesterNumber <= 4 && /year\s*2/i.test(topic.semesterHint)) ||
      (semesterNumber >= 5 && /year\s*3/i.test(topic.semesterHint));

    let domainMatch = false;
    if (courseKey === 'bcom' || courseKey === 'bba') domainMatch = topic.domain === 'commerce_mgmt';
    else if (courseKey === 'bca') domainMatch = topic.domain === 'cs_tech';
    else if (courseKey === 'btech') domainMatch = topic.domain === 'engineering' || topic.domain === 'cs_tech';
    else if (courseKey === 'ba') domainMatch = topic.domain === 'arts_humanities' || topic.domain === 'law';
    else if (courseKey === 'bsc') domainMatch = topic.domain === 'science_math' || topic.domain === 'life_science_medical';

    if (domainMatch && Array.isArray(topic.quiz) && (hintMatch || candidates.length < 6)) {
      for (const tq of topic.quiz) {
        if (tq.options && tq.options.length >= 4) {
          const cIdx = tq.correctIndex >= 0 && tq.correctIndex < 4 ? tq.correctIndex : 0;
          const correctText = tq.options[cIdx];
          const others = tq.options.filter((_, idx) => idx !== cIdx);
          if (others.length >= 3) {
            candidates.push({
              id: `deg_top_${topic.id}_${tq.id}`,
              question: tq.question,
              options: [correctText, others[0], others[1], others[2]],
              explanation: tq.explanation,
              category
            });
          }
        }
      }
    }
  }
  return candidates;
}

function extractBoardClassQuestions(
  classLevel: 'Class 11' | 'Class 12',
  streamFilter: string,
  category: WeeklyQuizQuestionCategory
): InternalCandidateMCQ[] {
  const cfg = BOARD_CURRICULUM_MAP['Telangana Board'] || Object.values(BOARD_CURRICULUM_MAP)[0];
  const cls = cfg?.classes?.[classLevel];
  if (!cls || !Array.isArray(cls.subjects)) return [];
  const filterLower = streamFilter.toLowerCase();

  const candidates: InternalCandidateMCQ[] = [];
  for (const subj of cls.subjects) {
    const titleLower = subj.subjectTitle.toLowerCase();
    let isRelevant = true;
    if (filterLower.includes('mpc')) {
      isRelevant = titleLower.includes('math') || titleLower.includes('phys') || titleLower.includes('chem');
    } else if (filterLower.includes('bipc')) {
      isRelevant = titleLower.includes('botan') || titleLower.includes('zool') || titleLower.includes('phys') || titleLower.includes('chem');
    } else if (filterLower.includes('mec')) {
      isRelevant = titleLower.includes('math') || titleLower.includes('comm') || titleLower.includes('econ') || titleLower.includes('account');
    } else if (filterLower.includes('cec')) {
      isRelevant = titleLower.includes('civic') || titleLower.includes('comm') || titleLower.includes('econ');
    } else if (filterLower.includes('hec')) {
      isRelevant = titleLower.includes('hist') || titleLower.includes('civic') || titleLower.includes('econ');
    }

    if (!isRelevant) continue;

    for (const ch of subj.chapters) {
      if (Array.isArray(ch.quizQuestions)) {
        for (const q of ch.quizQuestions) {
          if (q.options && q.options.length >= 4) {
            const correctIdx = q.correctAnswerIndex >= 0 && q.correctAnswerIndex < 4 ? q.correctAnswerIndex : 0;
            const correctText = q.options[correctIdx];
            const others = q.options.filter((_, idx) => idx !== correctIdx);
            if (others.length >= 3) {
              candidates.push({
                id: `brd_${classLevel.toLowerCase().replace(' ', '')}_${q.id}`,
                question: q.question,
                options: [correctText, others[0], others[1], others[2]],
                explanation: q.explanation,
                category
              });
            }
          }
        }
      }
    }
  }
  return candidates;
}

function getIntermediateSubjectPools(
  profile?: StudentProfile | null,
  activeTerm?: AcademicTermInfo
): InternalCandidateMCQ[] {
  const combinedText = `${profile?.branchOrCombination || ''} ${profile?.streamOrGroup || ''} ${profile?.specialization || ''}`.toLowerCase();
  const term = activeTerm || getActiveAcademicTerm(profile);
  const classLevel: 'Class 11' | 'Class 12' = term.termKey === 'class_12' ? 'Class 12' : 'Class 11';

  const boardClassPool = extractBoardClassQuestions(classLevel, combinedText, 'Subject Knowledge');

  const math = mapAssessmentPool(MATH_QUESTIONS, 'Subject Knowledge');
  const physics = mapAssessmentPool(PHYSICS_QUESTIONS, 'Subject Knowledge');
  const chem = mapAssessmentPool(CHEMISTRY_QUESTIONS, 'Subject Knowledge');
  const bio = mapAssessmentPool(BIOLOGY_QUESTIONS, 'Subject Knowledge');
  const comm = mapAssessmentPool(COMMERCE_QUESTIONS, 'Subject Knowledge');
  const econ = mapAssessmentPool(ECONOMICS_QUESTIONS, 'Subject Knowledge');
  const civics = mapAssessmentPool(CIVICS_QUESTIONS, 'Subject Knowledge');
  const hist = mapAssessmentPool(HISTORY_QUESTIONS, 'Subject Knowledge');
  const comp = mapAssessmentPool(COMPUTER_SCIENCE_QUESTIONS, 'Subject Knowledge');

  let baseStreamPool: InternalCandidateMCQ[] = [];
  if (combinedText.includes('bipc') || combinedText.includes('biology')) {
    baseStreamPool = [...bio, ...physics, ...chem, ...math];
  } else if (combinedText.includes('mpc')) {
    baseStreamPool = [...math, ...physics, ...chem, ...comp];
  } else if (combinedText.includes('mec') || combinedText.includes('cec') || combinedText.includes('commerce') || combinedText.includes('account')) {
    baseStreamPool = [...comm, ...econ, ...math, ...civics];
  } else if (combinedText.includes('hec') || combinedText.includes('history') || combinedText.includes('humanities')) {
    baseStreamPool = [...hist, ...econ, ...civics];
  } else {
    baseStreamPool = [...math, ...physics, ...chem, ...bio, ...comm, ...econ, ...civics, ...hist, ...comp];
  }

  // Combine board verified class questions with foundational stream items
  return boardClassPool.length > 0 ? [...boardClassPool, ...baseStreamPool] : baseStreamPool;
}

function getDegreeSubjectPools(
  profile?: StudentProfile | null,
  activeTerm?: AcademicTermInfo
): InternalCandidateMCQ[] {
  const degKey = resolveDegreeCatalogKey(profile);
  const term = activeTerm || getActiveAcademicTerm(profile);
  const semNum = term.semesterNumber || 1;

  if (degKey === 'bcom') {
    const semSkills = extractDegreeSemesterSkillQuestions(BCOM_CATALOG.semesters, semNum, 'Subject Knowledge');
    const topicsPool = extractDegreeTopicsPool('bcom', semNum, 'Subject Knowledge');
    const commerceBanks = [
      ...DEGREE_COMMERCE_FINANCE_BANK,
      ...MCOM_ADVANCED_BANK,
      ...(DOMAIN_BANKS_PART1.commerce_core || []),
      ...(DOMAIN_BANKS_PART1.commerce_banking_tax || [])
    ].map((q) => fromRawMCQ(q, 'Subject Knowledge'));

    return [...semSkills, ...topicsPool, ...commerceBanks];
  }

  if (degKey === 'bba') {
    const semSkills = extractDegreeSemesterSkillQuestions(BBA_CATALOG.semesters, semNum, 'Subject Knowledge');
    const topicsPool = extractDegreeTopicsPool('bba', semNum, 'Subject Knowledge');
    const bbaBanks = [
      ...BBA_FINANCE_SPECIALIZED_BANK,
      ...BBA_MARKETING_MANAGEMENT_BANK,
      ...DEGREE_COMMERCE_FINANCE_BANK,
      ...MBA_MANAGEMENT_BANK
    ].map((q) => fromRawMCQ(q, 'Subject Knowledge'));

    return [...semSkills, ...topicsPool, ...bbaBanks];
  }

  if (degKey === 'bca') {
    const semSkills = extractDegreeSemesterSkillQuestions(BCA_CATALOG.semesters, semNum, 'Subject Knowledge');
    const topicsPool = extractDegreeTopicsPool('bca', semNum, 'Subject Knowledge');
    const bcaBanks = [
      ...TECH_PROGRAMMING_DSA_BANK,
      ...BCA_AI_COMPUTING_EXTRA_BANK,
      ...MCA_MTECH_ADVANCED_BANK,
      ...TECH_CORE_ENGG_BRANCH_BANK
    ].map((q) => fromRawMCQ(q, 'Subject Knowledge'));

    return [...semSkills, ...topicsPool, ...bcaBanks];
  }

  if (degKey === 'btech') {
    const semSkills = extractDegreeSemesterSkillQuestions(BTECH_CATALOG.semesters, semNum, 'Subject Knowledge');
    const topicsPool = extractDegreeTopicsPool('btech', semNum, 'Subject Knowledge');
    const btechBanks = [
      ...TECH_CORE_ENGG_BRANCH_BANK.map((q) => fromRawMCQ(q, 'Subject Knowledge')),
      ...TECH_PROGRAMMING_DSA_BANK.map((q) => fromRawMCQ(q, 'Subject Knowledge')),
      ...MCA_MTECH_ADVANCED_BANK.map((q) => fromRawMCQ(q, 'Subject Knowledge')),
      ...FOUNDATION_MATH_BANK.map((q) => fromRawMCQ(q, 'Subject Knowledge', 1)),
      ...FOUNDATION_PHYSICS_BANK.map((q) => fromRawMCQ(q, 'Subject Knowledge', 1))
    ];

    return [...semSkills, ...topicsPool, ...btechBanks];
  }

  if (degKey === 'ba') {
    const semSkills = extractDegreeSemesterSkillQuestions(BA_CATALOG.semesters, semNum, 'Subject Knowledge');
    const topicsPool = extractDegreeTopicsPool('ba', semNum, 'Subject Knowledge');
    const baBanks = [
      ...MA_ECONOMICS_BANK,
      ...MA_HUMANITIES_PSYCH_BANK,
      ...LAW_CONSTITUTIONAL_BANK,
      ...LAW_CONTRACTS_COMMERCIAL_BANK
    ].map((q) => fromRawMCQ(q, 'Subject Knowledge'));

    return [...semSkills, ...topicsPool, ...baBanks];
  }

  if (degKey === 'bsc') {
    const topicsPool = extractDegreeTopicsPool('bsc', semNum, 'Subject Knowledge');
    const bscBanks = [
      ...MSC_PHYSICS_BANK,
      ...MSC_CHEMISTRY_BANK,
      ...MSC_MATH_STATS_BANK,
      ...MSC_BIOTECH_LIFESCI_BANK,
      ...FOUNDATION_MATH_BANK,
      ...FOUNDATION_PHYSICS_BANK
    ].map((q) => fromRawMCQ(q, 'Subject Knowledge'));

    return [...topicsPool, ...bscBanks];
  }

  return [
    ...TECH_PROGRAMMING_DSA_BANK,
    ...DEGREE_COMMERCE_FINANCE_BANK,
    ...BBA_MARKETING_MANAGEMENT_BANK,
    ...OTHER_DEGREE_MULTIDISCIPLINARY_BANK
  ].map((q) => fromRawMCQ(q, 'Subject Knowledge'));
}

function getMbaSubjectPools(
  profile?: StudentProfile | null,
  activeTerm?: AcademicTermInfo
): InternalCandidateMCQ[] {
  const term = activeTerm || getActiveAcademicTerm(profile);
  const semNum = term.semesterNumber || 1;

  if (semNum <= 2) {
    const mbaSkills = extractDegreeSemesterSkillQuestions(MBA_SEMESTERS_1_TO_2, semNum, 'Subject Knowledge');
    const managementBanks = [
      ...MBA_MANAGEMENT_BANK,
      ...DEGREE_COMMERCE_FINANCE_BANK,
      ...BBA_FINANCE_SPECIALIZED_BANK,
      ...BBA_MARKETING_MANAGEMENT_BANK
    ].map((q) => fromRawMCQ(q, 'Subject Knowledge'));
    return [...mbaSkills, ...managementBanks];
  }

  return [
    ...MBA_MANAGEMENT_BANK,
    ...DEGREE_COMMERCE_FINANCE_BANK,
    ...BBA_FINANCE_SPECIALIZED_BANK,
    ...BBA_MARKETING_MANAGEMENT_BANK,
    ...MCOM_ADVANCED_BANK
  ].map((q) => fromRawMCQ(q, 'Subject Knowledge'));
}

function buildDiplomaQuizForWeek(params: {
  weekNumber: number;
  branchInfo: DiplomaBranchInfo;
  activeTerm: AcademicTermInfo;
  lastUsedWeekByStem: Map<string, number>;
}): WeeklyQuizDefinition {
  const { weekNumber, branchInfo, activeTerm, lastUsedWeekByStem } = params;
  const window = getWeekDateWindow(weekNumber);
  const { technicalPool, practicalPool } = getDiplomaBranchPools(
    branchInfo.branchKey,
    branchInfo.rawBranchName
  );
  const { quantPool, reasoningPool } = getDiplomaAptitudePools();
  const gkPool = CONTINUOUS_GK_BANK.map(fromExtensionMCQ);
  const aiPool = CONTINUOUS_AI_TECH_BANK.map(fromExtensionMCQ);
  const careerPool = CONTINUOUS_CAREER_BANK.map(fromExtensionMCQ);

  const semNum = activeTerm.semesterNumber || branchInfo.semesterNumber || 1;
  const preferredYear: 1 | 2 | 3 = semNum <= 2 ? 1 : semNum <= 4 ? 2 : 3;

  const usedStemsThisQuiz = new Set<string>();
  const picks: Array<{ candidate: InternalCandidateMCQ | null; fallbackPool: InternalCandidateMCQ[] }> = [
    {
      candidate: selectNonRepeatingCandidate({
        pool: technicalPool,
        weekNumber,
        targetLevel: 'Diploma',
        branchKey: branchInfo.branchKey,
        slotIndex: 0,
        lastUsedWeekByStem,
        usedStemsThisQuiz,
        preferredYear
      }),
      fallbackPool: technicalPool
    },
    {
      candidate: selectNonRepeatingCandidate({
        pool: practicalPool,
        weekNumber,
        targetLevel: 'Diploma',
        branchKey: branchInfo.branchKey,
        slotIndex: 1,
        lastUsedWeekByStem,
        usedStemsThisQuiz,
        preferredYear
      }),
      fallbackPool: practicalPool
    },
    {
      candidate: selectNonRepeatingCandidate({
        pool: quantPool,
        weekNumber,
        targetLevel: 'Diploma',
        branchKey: branchInfo.branchKey,
        slotIndex: 2,
        lastUsedWeekByStem,
        usedStemsThisQuiz
      }),
      fallbackPool: quantPool
    },
    {
      candidate: selectNonRepeatingCandidate({
        pool: reasoningPool,
        weekNumber,
        targetLevel: 'Diploma',
        branchKey: branchInfo.branchKey,
        slotIndex: 3,
        lastUsedWeekByStem,
        usedStemsThisQuiz
      }),
      fallbackPool: reasoningPool
    },
    {
      candidate: selectNonRepeatingCandidate({
        pool: gkPool,
        weekNumber,
        targetLevel: 'Diploma',
        branchKey: branchInfo.branchKey,
        slotIndex: 4,
        lastUsedWeekByStem,
        usedStemsThisQuiz
      }),
      fallbackPool: gkPool
    },
    {
      candidate: selectNonRepeatingCandidate({
        pool: weekNumber % 2 === 1 ? aiPool : careerPool,
        weekNumber,
        targetLevel: 'Diploma',
        branchKey: branchInfo.branchKey,
        slotIndex: 5,
        lastUsedWeekByStem,
        usedStemsThisQuiz
      }),
      fallbackPool: weekNumber % 2 === 1 ? [...aiPool, ...careerPool] : [...careerPool, ...aiPool]
    }
  ];

  const questions: WeeklyQuizQuestion[] = [];
  picks.forEach((p, idx) => {
    const chosen =
      p.candidate ||
      selectNonRepeatingCandidate({
        pool: p.fallbackPool,
        weekNumber,
        targetLevel: 'Diploma',
        branchKey: branchInfo.branchKey,
        slotIndex: idx + 20,
        lastUsedWeekByStem,
        usedStemsThisQuiz
      });
    if (chosen) {
      questions.push(
        materializeQuestion(chosen, weekNumber, 'Diploma', branchInfo.branchKey, idx)
      );
    }
  });

  const yearSemesterLabel = `${activeTerm.termLabel} · AY ${activeTerm.academicYear}`;
  const subjectsDisplay = activeTerm.activeSubjects.slice(0, 3).join(', ');

  return {
    id: `week-${weekNumber}-diploma-${branchInfo.branchKey}-${activeTerm.termKey}`,
    weekNumber,
    monthNumber: window.monthNumber,
    weekInMonth: window.weekInMonth,
    dateRangeLabel: window.dateRangeLabel,
    title: `Week ${weekNumber}: Diploma ${branchInfo.shortLabel} (${activeTerm.shortLabel}) — Technical, Practical & Aptitude`,
    targetLevel: 'Diploma',
    branchKey: branchInfo.branchKey,
    branchLabel: branchInfo.branchLabel,
    yearSemesterLabel,
    academicYear: activeTerm.academicYear,
    semester: activeTerm.semesterNumber ? `Semester ${activeTerm.semesterNumber}` : activeTerm.shortLabel,
    termKey: activeTerm.termKey,
    activeSubjects: activeTerm.activeSubjects,
    curriculumSource: activeTerm.curriculumSource,
    description: `Month ${window.monthNumber} (Week ${window.weekInMonth}) Polytechnic assessment tailored for ${branchInfo.branchLabel} (${yearSemesterLabel}) covering active subjects (${subjectsDisplay}), aptitude, reasoning, GK, and AI readiness.`,
    passingScorePercent: 60,
    source: 'continuous_bank',
    questions
  };
}

function buildGeneratedWeekForStandardCategory(params: {
  weekNumber: number;
  targetLevel: Exclude<WeeklyQuizTargetLevel, 'Diploma'>;
  profile?: StudentProfile | null;
  activeTerm: AcademicTermInfo;
  lastUsedWeekByStem: Map<string, number>;
}): WeeklyQuizDefinition {
  const { weekNumber, targetLevel, profile, activeTerm, lastUsedWeekByStem } = params;
  const window = getWeekDateWindow(weekNumber);
  const usedStemsThisQuiz = new Set<string>();

  const gkPool = CONTINUOUS_GK_BANK.map(fromExtensionMCQ);
  const aiPool = CONTINUOUS_AI_TECH_BANK.map(fromExtensionMCQ);
  const careerPool = CONTINUOUS_CAREER_BANK.map(fromExtensionMCQ);

  let subjectPool: InternalCandidateMCQ[] = [];
  let aptitudePool: InternalCandidateMCQ[] = [];
  let passingScorePercent = 65;
  let title = '';
  let description = '';

  const activeSubjectsPreview = activeTerm.activeSubjects.slice(0, 3).join(', ');
  const yearSemesterLabel = `${activeTerm.termLabel} · AY ${activeTerm.academicYear}`;

  if (targetLevel === 'Intermediate') {
    subjectPool = getIntermediateSubjectPools(profile, activeTerm);
    aptitudePool = [...SECTION_B_APTITUDE_BANK, ...SECTION_B_APTITUDE_EXTRA_BANK].map((q) =>
      fromRawMCQ(q, 'Aptitude & Reasoning')
    );
    passingScorePercent = 65;
    const streamHint = profile?.branchOrCombination || profile?.streamOrGroup || 'Science & Commerce';
    title = `Week ${weekNumber}: Intermediate ${streamHint} (${activeTerm.shortLabel}) — Core Concepts & Aptitude`;
    description = `Month ${window.monthNumber} (Week ${window.weekInMonth}) continuous assessment for Intermediate ${streamHint} (${yearSemesterLabel}) testing active subjects: ${activeSubjectsPreview}.`;
  } else if (targetLevel === 'Degree') {
    subjectPool = getDegreeSubjectPools(profile, activeTerm);
    aptitudePool = DEGREE_LEVEL_APTITUDE_BANK.map((q) => fromRawMCQ(q, 'Aptitude & Reasoning'));
    passingScorePercent = 70;
    const degHint = profile?.classOrDegree || profile?.course || 'Undergraduate';
    title = `Week ${weekNumber}: Degree ${degHint} (${activeTerm.shortLabel}) — Domain Mastery & Tech`;
    description = `Month ${window.monthNumber} (Week ${window.weekInMonth}) continuous undergraduate assessment tailored to ${degHint} (${yearSemesterLabel}) testing active semester subjects: ${activeSubjectsPreview}.`;
  } else if (targetLevel === 'MBA') {
    subjectPool = getMbaSubjectPools(profile, activeTerm);
    aptitudePool = DEGREE_LEVEL_APTITUDE_BANK.map((q) => fromRawMCQ(q, 'Aptitude & Reasoning'));
    passingScorePercent = 75;
    title = `Week ${weekNumber}: MBA (${activeTerm.shortLabel}) — Strategy, Corporate Finance & Executive Reasoning`;
    description = `Month ${window.monthNumber} (Week ${window.weekInMonth}) continuous MBA diagnostic (${yearSemesterLabel}) covering active management subjects: ${activeSubjectsPreview}.`;
  } else {
    subjectPool = [
      ...FOUNDATION_MATH_BANK,
      ...FOUNDATION_PHYSICS_BANK,
      ...FOUNDATION_COMMERCE_BUSINESS_BANK,
      ...FOUNDATION_BIOLOGY_HEALTH_BANK
    ].map((q) => fromRawMCQ(q, 'Subject Knowledge'));
    aptitudePool = [...SECTION_B_APTITUDE_BANK, ...SECTION_B_APTITUDE_EXTRA_BANK].map((q) =>
      fromRawMCQ(q, 'Aptitude & Reasoning')
    );
    passingScorePercent = 60;
    title = `Week ${weekNumber}: General Foundations (${activeTerm.shortLabel}) — Reasoning, GK & AI Literacy`;
    description = `Month ${window.monthNumber} (Week ${window.weekInMonth}) continuous general assessment (${yearSemesterLabel}) covering foundational subjects: ${activeSubjectsPreview}.`;
  }

  const slotPools: InternalCandidateMCQ[][] = [
    subjectPool,
    subjectPool,
    aptitudePool,
    gkPool,
    aiPool,
    careerPool
  ];

  const questions: WeeklyQuizQuestion[] = [];
  slotPools.forEach((pool, idx) => {
    const chosen = selectNonRepeatingCandidate({
      pool,
      weekNumber,
      targetLevel,
      branchKey: 'core',
      slotIndex: idx,
      lastUsedWeekByStem,
      usedStemsThisQuiz
    });
    if (chosen) {
      questions.push(
        materializeQuestion(chosen, weekNumber, targetLevel, 'core', idx)
      );
    }
  });

  return {
    id: `week-${weekNumber}-${targetLevel.toLowerCase()}-${activeTerm.termKey}`,
    weekNumber,
    monthNumber: window.monthNumber,
    weekInMonth: window.weekInMonth,
    dateRangeLabel: window.dateRangeLabel,
    title,
    targetLevel,
    yearSemesterLabel,
    academicYear: activeTerm.academicYear,
    semester: activeTerm.semesterNumber ? `Semester ${activeTerm.semesterNumber}` : activeTerm.shortLabel,
    termKey: activeTerm.termKey,
    activeSubjects: activeTerm.activeSubjects,
    curriculumSource: activeTerm.curriculumSource,
    description,
    passingScorePercent,
    source: 'continuous_bank',
    questions
  };
}

/**
 * Builds continuous ordered weekly quizzes (Weeks 1..upToWeekNumber) for the student's active academic progression.
 * - Always maps questions to the student's actual current academic year, semester, class, stream, and active subjects.
 * - When a student progresses to the next semester or class (e.g. Sem 2 or Class 12), the quizzes immediately follow the new term's subjects.
 * - Generates quizzes without consecutive-week repeats.
 * - Merges any cached AI-generated quizzes safely.
 */
export function getContinuousWeeklyQuizzes(params: {
  targetLevel: WeeklyQuizTargetLevel;
  profile?: StudentProfile | null;
  upToWeekNumber: number;
  aiCachedByQuizId?: Record<string, WeeklyQuizDefinition>;
  termOverride?: AcademicTermInfo;
}): WeeklyQuizDefinition[] {
  const { targetLevel, profile, upToWeekNumber, aiCachedByQuizId, termOverride } = params;
  const activeTerm = termOverride || getActiveAcademicTerm(profile);
  const maxWeek = Math.max(4, Math.floor(upToWeekNumber));
  const lastUsedWeekByStem = new Map<string, number>();

  if (targetLevel === 'Diploma') {
    const branchInfo = resolveDiplomaBranchInfo(profile);
    const list: WeeklyQuizDefinition[] = [];
    for (let w = 1; w <= maxWeek; w++) {
      const built = buildDiplomaQuizForWeek({
        weekNumber: w,
        branchInfo,
        activeTerm,
        lastUsedWeekByStem
      });
      const cachedAi = aiCachedByQuizId?.[built.id];
      list.push(
        cachedAi && cachedAi.questions.length > 0
          ? { ...built, ...cachedAi, id: built.id, source: 'ai_cached' }
          : built
      );
    }
    return list;
  }

  // Non-Diploma:
  // If active term is term 0 (Semester 1 / Class 11), we can preserve curated baseline questions for Weeks 1–4,
  // decorated with the student's active term subjects and metadata.
  // If active term is term > 0 (Semester 2, 3, 4, 5, 6 or Class 12), we ALWAYS generate quizzes tailored
  // to the active term's subjects so past semester's subjects are NEVER shown for the new semester!
  const curatedMap = new Map<number, WeeklyQuizDefinition>();
  if (activeTerm.termIndex === 0) {
    for (const q of WEEKLY_QUIZZES_CATALOG) {
      if (q.targetLevel === targetLevel) {
        const win = getWeekDateWindow(q.weekNumber);
        curatedMap.set(q.weekNumber, {
          ...q,
          id: `week-${q.weekNumber}-${targetLevel.toLowerCase()}-${activeTerm.termKey}`,
          monthNumber: win.monthNumber,
          weekInMonth: win.weekInMonth,
          dateRangeLabel: win.dateRangeLabel,
          yearSemesterLabel: `${activeTerm.termLabel} · AY ${activeTerm.academicYear}`,
          academicYear: activeTerm.academicYear,
          semester: activeTerm.semesterNumber ? `Semester ${activeTerm.semesterNumber}` : activeTerm.shortLabel,
          termKey: activeTerm.termKey,
          activeSubjects: activeTerm.activeSubjects,
          curriculumSource: activeTerm.curriculumSource,
          source: 'curated'
        });
        for (const ques of q.questions) {
          lastUsedWeekByStem.set(normalizeStem(ques.question), q.weekNumber);
        }
      }
    }
  }

  const list: WeeklyQuizDefinition[] = [];
  for (let w = 1; w <= maxWeek; w++) {
    const curated = curatedMap.get(w);
    if (curated) {
      list.push(curated);
      continue;
    }
    const generated = buildGeneratedWeekForStandardCategory({
      weekNumber: w,
      targetLevel,
      profile,
      activeTerm,
      lastUsedWeekByStem
    });
    const cachedAi = aiCachedByQuizId?.[generated.id];
    list.push(
      cachedAi && cachedAi.questions.length > 0
        ? { ...generated, ...cachedAi, id: generated.id, source: 'ai_cached' }
        : generated
    );
  }

  return list;
}
