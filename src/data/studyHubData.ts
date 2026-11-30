import { SmartNoteItem, StudyPlanSlot } from '../types';

export const SMART_NOTES_DATA: SmartNoteItem[] = [
  {
    id: 'note_1',
    subject: 'Mathematics & Computing',
    topic: 'Differential Calculus & Chain Rule Essentials',
    summaryBulletPoints: [
      'The derivative tells you the speed or rate of change, which is the slope of the curve at any point.',
      'Chain Rule: Use this when one function is inside another. Take the derivative of the outside function, then multiply by the derivative of the inside.',
      'Product Rule: derivative of (u * v) = u\'v + uv\'. Quotient Rule: derivative of (u / v) = (u\'v - uv\') / v^2.',
      'Turning points occur where dy/dx = 0 or where it does not exist. If the second derivative is positive, it is a local minimum (a valley).'
    ],
    keyFormulasOrConcepts: [
      'd/dx [x^n] = n * x^(n-1)',
      'd/dx [sin(x)] = cos(x) · d/dx [cos(x)] = -sin(x)',
      'd/dx [e^x] = e^x · d/dx [ln(x)] = 1/x',
      'd/dx [tan(x)] = sec^2(x) · d/dx [cot(x)] = -csc^2(x)'
    ],
    commonExamPitfalls: [
      'Forgetting to multiply by the inside derivative in the Chain Rule (for example, derivative of sin(3x) is 3cos(3x), NOT cos(3x)).',
      'Mixing up the order in Quotient Rule: always start with u\'v - uv\', never the other way around.'
    ],
    aiCrossDisciplinaryNote: 'In Machine Learning, training neural networks uses this exact chain rule repeatedly to make predictions more accurate.'
  },
  {
    id: 'note_2',
    subject: 'Life Sciences & Medicine',
    topic: 'Cellular Respiration & ATP Energy Basics',
    summaryBulletPoints: [
      'Cellular respiration turns energy from food (glucose) into usable cell energy (ATP) through 4 main stages.',
      'Stage 1: Glycolysis (in cell fluid) breaks 1 glucose into 2 pyruvate molecules and makes 2 net ATP. This step does not need oxygen.',
      'Stage 2: Pyruvate conversion (inside mitochondria) creates Acetyl-CoA and releases carbon dioxide.',
      'Stage 3: Krebs Cycle (inside mitochondria) produces energy carrier molecules (NADH, FADH2) and 2 more ATP.',
      'Stage 4: Electron Transport Chain (inner membrane) makes the bulk of cell energy (~26 to 28 ATP) using oxygen.'
    ],
    keyFormulasOrConcepts: [
      'Overall equation: C6H12O6 + 6O2 -> 6CO2 + 6H2O + ~30-32 ATP units',
      '1 NADH produces about 2.5 ATP units.',
      '1 FADH2 produces about 1.5 ATP units.',
      'Proton flow drives the spinning ATP Synthase machine in the cell.'
    ],
    commonExamPitfalls: [
      'Thinking that Glycolysis requires oxygen (it works completely without oxygen).',
      'Forgetting that each glucose molecule runs through the Krebs Cycle twice (once for each pyruvate).'
    ],
    aiCrossDisciplinaryNote: 'Scientists use computer simulations of cell energy cycles to find new ways to treat cancer cells.'
  },
  {
    id: 'note_3',
    subject: 'Commerce & Economics',
    topic: 'Price Elasticity of Demand & Market Balance',
    summaryBulletPoints: [
      'Price Elasticity of Demand measures how much customer buying changes when the price goes up or down.',
      'If Elastic (> 1): A small price increase causes a big drop in sales (like luxury goods or optional items).',
      'If Inelastic (< 1): People still buy it even if the price rises (like medicine, basic groceries, or petrol).',
      'Market Equilibrium is the sweet spot where the amount buyers want equals the amount sellers produce.'
    ],
    keyFormulasOrConcepts: [
      'Elasticity = (% Change in Quantity) / (% Change in Price)',
      'Total Revenue = Price * Quantity Sold',
      'Substitute Goods (Tea vs Coffee): Price rise in one increases demand for the other.'
    ],
    commonExamPitfalls: [
      'Forgetting that price elasticity is usually spoken as a positive number.',
      'Confusing moving along the curve (because price changed) with the whole curve shifting (because people\'s incomes or tastes changed).'
    ],
    aiCrossDisciplinaryNote: 'Online shopping websites use AI models to automatically test price elasticity and set discounts.'
  }
];

export const DEFAULT_STUDY_PLAN_SLOTS: StudyPlanSlot[] = [
  {
    id: 'slot_1',
    timeSlot: '06:30 AM - 08:00 AM',
    subject: 'Morning Math / Problem Practice',
    topic: 'Calculus & Problem Solving Drills',
    taskType: 'Deep Study',
    completed: true,
    notes: 'Finished 12 practice problems on the Chain Rule and formulas.'
  },
  {
    id: 'slot_2',
    timeSlot: '10:00 AM - 11:30 AM',
    subject: 'Core Subject Theory',
    topic: 'Key Concepts & Clear Explanations',
    taskType: 'Deep Study',
    completed: false,
    notes: 'Read textbook chapters and summarized key concept formulas in notebook.'
  },
  {
    id: 'slot_3',
    timeSlot: '03:00 PM - 04:30 PM',
    subject: 'Weak Topic Practice (4-Week Plan)',
    topic: 'Step-by-Step Practice with Hints',
    taskType: 'Problem Solving',
    completed: false,
    notes: 'Worked through Week 2 practice problems using hints when stuck.'
  },
  {
    id: 'slot_4',
    timeSlot: '06:00 PM - 07:00 PM',
    subject: 'AI Readiness & Modern Tools',
    topic: 'Learning to Use & Verify AI Tools',
    taskType: 'Revision',
    completed: false,
    notes: 'Took a quick practice quiz and checked whether AI answers were accurate.'
  },
  {
    id: 'slot_5',
    timeSlot: '08:30 PM - 09:30 PM',
    subject: 'Evening Review & Daily Reflection',
    topic: 'Review Mistakes & Journal Progress',
    taskType: 'Revision',
    completed: false,
    notes: 'Wrote down key mistakes to avoid and completed today\'s reflection question.'
  }
];
