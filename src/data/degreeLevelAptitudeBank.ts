import { RawMCQ } from './degreeDiplomaQuestionsPart1';

/**
 * Genuine Degree-Level Section B Aptitude Bank (25 MCQs)
 * Balanced evenly across 5 topics (5 questions per topic):
 * 1. Quantitative Aptitude
 * 2. Logical Reasoning
 * 3. Analytical Reasoning
 * 4. Data Interpretation
 * 5. Problem Solving
 *
 * Used for Undergraduate, Postgraduate, and Professional 30-MCQ assessments (10 Section B questions: 2 from each topic).
 */
export const DEGREE_LEVEL_APTITUDE_BANK: RawMCQ[] = [
  // 1. Quantitative Aptitude (5)
  {
    id: 'deg_apt_q1',
    topic: 'Quantitative Aptitude',
    question:
      'A solution contains 30% alcohol by volume in a 40-liter mixture. How many liters of pure alcohol must be added so that the resulting mixture becomes 50% alcohol?',
    options: ['16 liters', '12 liters', '20 liters', '8 liters'],
    explanation:
      'Initial alcohol = 0.30 × 40 = 12 L; water = 28 L. For 50% concentration, alcohol must equal water (28 L). Added alcohol = 28 − 12 = 16 L.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_q2',
    topic: 'Quantitative Aptitude',
    question:
      'A train 180 m long crosses a platform 270 m long in 30 seconds at uniform speed. How long will it take to overtake a cyclist moving in the same direction at 18 km/h?',
    options: ['18 seconds', '12 seconds', '24 seconds', '15 seconds'],
    explanation:
      'Train speed = (180 + 270) / 30 = 15 m/s = 54 km/h. Relative speed = 54 − 18 = 36 km/h = 10 m/s. Time = 180 / 10 = 18 s.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_q3',
    topic: 'Quantitative Aptitude',
    question:
      'In a university elective, the average score of 24 students is 68. When 1 new student’s score is added, the class average rises to 69. What did the new student score?',
    options: ['93', '92', '89', '70'],
    explanation: 'New total = 25 × 69 = 1,725; old total = 24 × 68 = 1,632. Score = 1,725 − 1,632 = 93.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_q4',
    topic: 'Quantitative Aptitude',
    question:
      'Two pipes A and B can fill a cistern in 12 hours and 15 hours respectively, while drain C empties it in 20 hours. If all three are opened together, in how many hours will the cistern fill?',
    options: ['10 hours', '8.5 hours', '12 hours', '9 hours'],
    explanation:
      'Net hourly rate = 1/12 + 1/15 − 1/20 = (5 + 4 − 3) / 60 = 6/60 = 1/10. Total time = 10 hours.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_q5',
    topic: 'Quantitative Aptitude',
    question:
      'An investor splits ₹50,000 between Scheme X (8% p.a. simple interest) and Scheme Y (12% p.a. simple interest), earning ₹5,200 total interest in 1 year. How much was placed in Scheme Y?',
    options: ['₹30,000', '₹20,000', '₹25,000', '₹35,000'],
    explanation:
      'Let Y = y: 0.12y + 0.08(50,000 − y) = 5,200 => 0.04y + 4,000 = 5,200 => 0.04y = 1,200 => y = ₹30,000.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },

  // 2. Logical Reasoning (5)
  {
    id: 'deg_apt_l1',
    topic: 'Logical Reasoning',
    question:
      'Statements: (1) All analysts are graduates. (2) Some graduates are researchers. Which conclusion MUST follow logically?',
    options: [
      'Neither "All analysts are researchers" nor "Some researchers are analysts" necessarily follows',
      'All researchers must be analysts',
      'No analyst can be a researcher',
      'Every graduate is both an analyst and a researcher'
    ],
    explanation:
      'The subset of graduates who are analysts and the subset who are researchers need not overlap under standard syllogistic rules.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_l2',
    topic: 'Logical Reasoning',
    question:
      'Five colleagues P, Q, R, S, and T sit in a row facing North. R sits strictly between P and Q. T is to the immediate right of Q, and S is at the extreme left end. Who sits in the middle?',
    options: ['R', 'Q', 'P', 'T'],
    explanation:
      'S is at left end (1). Ordering P–R–Q–T gives S, P, R, Q, T — putting R in exact position 3 (the middle).',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_l3',
    topic: 'Logical Reasoning',
    question:
      'Find the next term in the second-difference sequence: 3, 10, 24, 45, 73, ?',
    options: ['108', '104', '112', '98'],
    explanation:
      'Differences are +7, +14, +21, +28 (increasing by +7 each step). Next difference = +35; 73 + 35 = 108.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_l4',
    topic: 'Logical Reasoning',
    question:
      'A corporate policy states: "If an employee passes Compliance Level-2, they are eligible for international client leads." Suppose Meera is NOT eligible for international leads. Which deduction is valid?',
    options: [
      'Meera has not passed Compliance Level-2',
      'Meera passed Compliance Level-2 but declined travel',
      'Everyone who passes Level-2 refuses international leads',
      'Meera works in Finance rather than IT'
    ],
    explanation:
      'By contrapositive (If P then Q <=> If not Q then not P), ineligibility guarantees she has not passed Level-2.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_l5',
    topic: 'Logical Reasoning',
    question:
      'In a cipher rule, each letter shifts forward by +1, +2, +3, +4, +5 positions sequentially (so AUDIT becomes BWGMY). Using this exact +1, +2, +3, +4, +5 shift, how is RATIO coded?',
    options: ['SCWMT', 'SBUJP', 'SCUMT', 'TCUMU'],
    explanation:
      'R(+1)=S, A(+2)=C, T(+3)=W, I(+4)=M, O(+5)=T, giving SCWMT.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },

  // 3. Analytical Reasoning (5)
  {
    id: 'deg_apt_a1',
    topic: 'Analytical Reasoning',
    question:
      'A committee of 3 must be formed from 4 economists (E1–E4) and 3 statisticians (S1–S3) with at least 1 economist and 1 statistician, and E1 and S1 cannot serve together. How many valid committees exist?',
    options: ['25', '30', '20', '18'],
    explanation:
      'Total mixed committees without restriction = C(4,2)C(3,1) + C(4,1)C(3,2) = 6×3 + 4×3 = 18 + 12 = 30. Mixed committees containing BOTH E1 and S1: pick 3rd member from remaining 3 economists + 2 statisticians = 5. Valid = 30 − 5 = 25.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_a2',
    topic: 'Analytical Reasoning',
    question:
      'City X introduced a congestion toll and traffic accidents fell 18% the next quarter. Which evidence would MOST weaken the claim that the toll caused the drop?',
    options: [
      'A neighboring toll-free city with identical highway infrastructure saw a 22% accident drop due to stricter speed-camera enforcement rolled out statewide',
      'Toll booth staff wore reflective yellow vests at night',
      'Monthly petrol prices fluctuated by 2% during the quarter',
      'Taxi drivers preferred cashless FASTag lanes'
    ],
    explanation:
      'A statewide confounding policy affecting control cities equally undermines attributing the drop specifically to the local toll.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_a3',
    topic: 'Analytical Reasoning',
    question:
      'Three sealed boxes labeled "Apples", "Oranges", and "Mixed" are ALL mislabeled. You may draw just ONE fruit from ONE box without looking inside. Which box must you pick from to relabel all three accurately?',
    options: [
      'The box labeled "Mixed"',
      'The box labeled "Apples"',
      'The box labeled "Oranges"',
      'Impossible with only one pick'
    ],
    explanation:
      'Since "Mixed" is mislabeled, it contains purely Apples or purely Oranges; drawing one fruit fixes its identity and forces the other two.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_a4',
    topic: 'Analytical Reasoning',
    question:
      'To test whether a new training module improves coding accuracy, a company compares voluntary sign-up scores against non-participants. What analytical bias threatens validity?',
    options: [
      'Self-selection bias, because motivated engineers are more likely to volunteer regardless of module quality',
      'Hardware clock drift on company laptops',
      'Rounding percentages to two decimal places',
      'Using alphabetical employee IDs'
    ],
    explanation: 'Non-randomized voluntary participation confounds intrinsic motivation with treatment effect.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_a5',
    topic: 'Analytical Reasoning',
    question:
      'Tasks A (2 days), B (4 days after A), C (3 days after A), and D (2 days after both B and C finish) form a project network. What is the minimum critical-path duration?',
    options: ['8 days', '11 days', '7 days', '9 days'],
    explanation:
      'Path A->B->D = 2 + 4 + 2 = 8 days; Path A->C->D = 2 + 3 + 2 = 7 days. Critical path length = max(8, 7) = 8 days.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },

  // 4. Data Interpretation (5)
  {
    id: 'deg_apt_d1',
    topic: 'Data Interpretation',
    question:
      'Division North generated ₹120 Cr revenue at 15% operating margin; Division South generated ₹80 Cr at 25% operating margin. What is the combined company operating margin?',
    options: ['19.0%', '20.0%', '18.2%', '21.0%'],
    explanation:
      'Total Profit = (120×0.15) + (80×0.25) = 18 + 20 = ₹38 Cr. Total Revenue = 200 Cr. Combined Margin = 38 / 200 = 19.0%.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_d2',
    topic: 'Data Interpretation',
    question:
      'A hospital tested 1,000 patients: 100 actually had Disease D (test caught 90 positives, missed 10); 900 did not have D (test flagged 45 false positives). What is the Positive Predictive Value (PPV)?',
    options: ['66.7%', '90.0%', '95.0%', '10.0%'],
    explanation:
      'Total positive flags = 90 true positives + 45 false positives = 135. PPV = 90 / 135 = 66.7%.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_d3',
    topic: 'Data Interpretation',
    question:
      'Annual sales grew from ₹50 Lakh in Year 1 to ₹72 Lakh in Year 3 (2 compounding periods). What is the Compound Annual Growth Rate (CAGR)?',
    options: ['20.0%', '22.0%', '44.0%', '18.5%'],
    explanation: 'CAGR = (72 / 50)^(1/2) − 1 = √1.44 − 1 = 1.20 − 1 = 20.0%.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_d4',
    topic: 'Data Interpretation',
    question:
      'In Q1, Product A accounted for 40% of ₹50 Cr sales. In Q2, total sales grew 20% while Product A’s share fell to 35%. How much did Product A’s rupee revenue change from Q1 to Q2?',
    options: ['Increased by ₹1 Crore (5%)', 'Decreased by ₹2.5 Crore', 'Stayed unchanged at ₹20 Crore', 'Increased by ₹5 Crore'],
    explanation:
      'Q1 Prod A = 0.40×50 = ₹20 Cr. Q2 Total = 50×1.20 = ₹60 Cr; Q2 Prod A = 0.35×60 = ₹21 Cr. Net change = +₹1 Cr (+5%).',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_d5',
    topic: 'Data Interpretation',
    question:
      'University X outperformed University Y in BOTH Engineering (82% vs 78% placement) and Humanities (64% vs 60% placement), yet University Y shows a HIGHER combined placement rate overall. What statistical phenomenon explains this?',
    options: [
      'Simpson’s Paradox, caused by unequal department headcount weighting (e.g., University Y having mostly Engineering students)',
      'Zero-sum rounding error in weighted averages',
      'Negative variance across median quartiles',
      'Missing ordinal normalization'
    ],
    explanation:
      'Simpson’s Paradox occurs when confounding subgroup sizes skew aggregate averages in the opposite direction of subgroup comparisons.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },

  // 5. Problem Solving (5)
  {
    id: 'deg_apt_p1',
    topic: 'Problem Solving',
    question:
      'A delivery team faces 3 critical bugs at 4 PM before a 6 PM release: Bug X affects 100% of checkout users (45 min fix), Bug Y affects 2% admin CSV exports (20 min fix), Bug Z is a typo on About page (10 min fix). Which sequencing minimizes total user impact?',
    options: [
      'Fix Bug X first with immediate verification, then Bug Y if time remains, deferring cosmetic Bug Z post-release if needed',
      'Fix Bug Z and Bug Y first to claim "2 out of 3 bugs closed"',
      'Hold an all-hands 90-minute brainstorm before touching Bug X',
      'Deploy broken checkout to production and disable monitoring alerts'
    ],
    explanation:
      'Risk-severity and user-blast-radius triage prioritizes P0 checkout outages ahead of low-impact admin or cosmetic items.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'deg_apt_p2',
    topic: 'Problem Solving',
    question:
      'A warehouse truck holds max 1,000 kg. Four indivisible crates weigh (Value, Weight): C1=(₹40k, 400kg), C2=(₹45k, 500kg), C3=(₹50k, 600kg), C4=(₹30k, 300kg). What maximum total value fits in one trip?',
    options: ['₹90,000', '₹95,000', '₹85,000', '₹80,000'],
    explanation:
      'Valid subsets ≤1,000 kg: C1+C2=900kg (₹85k); C1+C3=1,000kg (₹90k); C2+C4=800kg (₹75k); C3+C4=900kg (₹80k); C1+C4=700kg (₹70k). Maximum value = ₹90,000.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_p3',
    topic: 'Problem Solving',
    question:
      'A support center handles 120 tickets/hour. Tier-1 automation resolves 40% instantly; human agents resolve 12 tickets/hour each. How many human agents are needed at minimum to prevent queue backlog?',
    options: ['6 agents', '10 agents', '4 agents', '8 agents'],
    explanation:
      'Remaining tickets for humans = 120 × (1 − 0.40) = 72 tickets/hour. Agents needed = 72 / 12 = 6 agents.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_apt_p4',
    topic: 'Problem Solving',
    question:
      'You must transport a critical 1-hour cold-chain medical sample across town during peak traffic. Route A averages 35 min with 25% risk of a 40-min gridlock; Route B reliably takes 44 min (metro rail). Which is better?',
    options: [
      'Route B (metro rail), because worst-case latency stays safely within the 60-min spoilage limit',
      'Route A, because its minimum possible time is faster regardless of spoilage risk',
      'Wait until midnight so Route A clears',
      'Split the vial across two scooters without cooling packs'
    ],
    explanation:
      'Under hard deadline constraints, minimizing tail-risk (bounded worst-case latency) dominates slightly lower expected time.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'deg_apt_p5',
    topic: 'Problem Solving',
    question:
      'In troubleshooting a recurring monthly billing mismatch across 3 microservices (Order, Tax, Ledger), what step isolates the faulty service fastest?',
    options: [
      'Reconcile intermediate payloads at each service boundary using a single sample Invoice_ID',
      'Rewrite all three microservices simultaneously in a new language',
      'Restart database servers weekly without inspecting logs',
      'Ask customers to recalculate taxes manually'
    ],
    explanation: 'Binary boundary tracing on a reproducible trace ID isolates where state diverges in minutes.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  }
];
