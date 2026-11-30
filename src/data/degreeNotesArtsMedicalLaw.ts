import { DegreeTopicInput, DegreeTopicRecord, hydrateDegreeTopics } from './degreeTypes';

const ARTS_MEDICAL_LAW_INPUTS: DegreeTopicInput[] = [
  // ================= BA / HUMANITIES & SOCIAL SCIENCES =================
  {
    id: 'aml_ba_economics',
    title: 'Microeconomics & Macroeconomics: Demand Elasticity, Equilibrium & GDP',
    subjectName: 'Economics (Micro & Macro)',
    semesterHint: 'Semester 1–2 (Year 1)',
    domain: 'arts_humanities',
    tags: ['ba', 'economics', 'bba', 'bcom', 'public administration', 'international relations', 'mscs', 'general'],
    introduction: 'Economics studies how households, firms, and governments allocate scarce resources efficiently and measure national prosperity.',
    beginnerExplanation: 'Think of Microeconomics like zooming in on one neighborhood market: if tomato prices double, buyers buy fewer tomatoes (Demand) while farmers want to sell more (Supply)—the price settles where both agree (Equilibrium). Macroeconomics zooms out to watch the entire country’s total output (GDP), inflation, and government budgets.',
    definitions: [
      { term: 'Law of Demand', meaning: 'Holding other factors constant (ceteris paribus), as price rises, quantity demanded falls—and vice versa.' },
      { term: 'Price Elasticity of Demand (Ed)', meaning: 'Percentage change in quantity demanded divided by percentage change in price—shows how price-sensitive buyers are.' },
      { term: 'Gross Domestic Product (GDP)', meaning: 'Total market value of all final goods and services produced inside a country’s borders in one year.' },
      { term: 'Fiscal vs Monetary Policy', meaning: 'Fiscal policy uses government taxes/spending (Finance Ministry); Monetary policy adjusts interest rates & money supply (RBI).' }
    ],
    mainConcepts: [
      {
        title: 'Market Equilibrium & Elasticity',
        summary: 'How buyers and sellers reach stable market prices.',
        keyPoints: [
          'Equilibrium occurs where Quantity Demanded (Qd) equals Quantity Supplied (Qs).',
          '|Ed| > 1 is Elastic (luxuries, smartphones); |Ed| < 1 is Inelastic (medicines, salt).'
        ]
      },
      {
        title: 'Measuring National Income (Expenditure Method)',
        summary: 'Four engines driving a nation’s GDP.',
        keyPoints: [
          'Consumption (C) + Investment (I) + Government Spending (G) + Net Exports (X - M).',
          'Real GDP adjusts for inflation using base-year prices; Nominal GDP uses current market prices.'
        ]
      }
    ],
    stepByStep: [
      'For Equilibrium Price: set Demand equation Qd = Supply equation Qs, solve for P*, then substitute back to find Q*.',
      'For Price Elasticity: compute %ΔQ = (Q2 - Q1)/Q1 and %ΔP = (P2 - P1)/P1, then take |%ΔQ / %ΔP|.',
      'For National Income GDP: sum C + I + G + (Exports - Imports), making sure intermediate goods are NOT double-counted.'
    ],
    formulas: [
      {
        label: 'Price Elasticity of Demand',
        expression: 'Ed = (% Change in Quantity Demanded) / (% Change in Price)',
        explanation: 'Measures responsiveness of demand to price changes.'
      },
      {
        label: 'Expenditure Method GDP',
        expression: 'GDP = C + I + G + (X - M)',
        explanation: 'C = Household Consumption, I = Business Investment, G = Govt Spending, (X - M) = Net Exports.'
      }
    ],
    solvedExamples: [
      {
        title: 'Finding Market Equilibrium & GDP',
        problemOrScenario: 'Part A: Demand is Qd = 100 - 2P and Supply is Qs = 20 + 2P. Find Equilibrium Price (P*) and Quantity (Q*). Part B: If C=₹80L Cr, I=₹30L Cr, G=₹20L Cr, Exports=₹15L Cr, Imports=₹18L Cr, find GDP.',
        steps: [
          'Part A: Set 100 - 2P = 20 + 2P -> 80 = 4P -> P* = ₹20.',
          'Substitute P* = 20: Q* = 100 - 2(20) = 60 units.',
          'Part B: Net Exports = 15 - 18 = -₹3L Cr. GDP = 80 + 30 + 20 - 3 = ₹127 Lakh Crore.'
        ],
        solution: 'Market clears at P* = ₹20, Q* = 60 units; National GDP is ₹127 Lakh Crore.'
      }
    ],
    realLifeApplications: [
      'Ride-sharing surge pricing balances scarce cabs against peak rain-hour demand.',
      'Finance Ministers use Fiscal Stimulus during slowdowns and RBI monitors CPI inflation.',
      'FMCG brands test price elasticity before changing ₹10 snack pack weights or prices.'
    ],
    keyTakeaways: [
      'Market Equilibrium balances Qd = Qs with zero shortage or surplus.',
      'Essentials like insulin have inelastic demand; discretionary travel has elastic demand.',
      'Only FINAL goods count toward GDP so raw materials are never double-counted.'
    ],
    quiz: [
      {
        id: 'aml_ec_q1',
        question: 'If Qd = 60 - P and Qs = 10 + P, what is the Equilibrium Price (P*)?',
        options: ['₹15', '₹20', '₹25', '₹35'],
        correctIndex: 2,
        explanation: '60 - P = 10 + P -> 2P = 50 -> P* = ₹25.'
      },
      {
        id: 'aml_ec_q2',
        question: 'Life-saving essential medicines typically have:',
        options: ['Perfectly Elastic demand', 'Inelastic demand (|Ed| < 1)', 'Zero demand', 'Negative supply'],
        correctIndex: 1,
        explanation: 'Patients still need life-saving medicine even if prices change, making demand inelastic.'
      },
      {
        id: 'aml_ec_q3',
        question: 'Which term is SUBTRACTED in the Expenditure GDP formula C + I + G + X - M?',
        options: ['Government Spending (G)', 'Business Investment (I)', 'Imports (M)', 'Exports (X)'],
        correctIndex: 2,
        explanation: 'Imports (M) represent foreign production, so they are subtracted from domestic expenditure.'
      },
      {
        id: 'aml_ec_q4',
        question: 'Real GDP differs from Nominal GDP because Real GDP:',
        options: [
          'Includes black-market transactions only',
          'Adjusts output for price inflation using constant base-year prices',
          'Excludes agriculture',
          'Counts only government salaries'
        ],
        correctIndex: 1,
        explanation: 'Real GDP removes the distortion of inflation by valuing output at constant base-year prices.'
      },
      {
        id: 'aml_ec_q5',
        question: 'When a government increases infrastructure spending and cuts income taxes to fight recession, it is using:',
        options: ['Expansionary Fiscal Policy', 'Contractionary Monetary Policy', 'Trade Embargo', 'Gold Standard'],
        correctIndex: 0,
        explanation: 'Taxes and government spending belong to Fiscal Policy; raising spending / cutting taxes expands demand.'
      }
    ]
  },
  {
    id: 'aml_ba_psychology',
    title: 'Foundations of Psychology: Cognition, Memory, Conditioning & Research',
    subjectName: 'General & Cognitive Psychology',
    semesterHint: 'Semester 1–3 (Year 1–2)',
    domain: 'arts_humanities',
    tags: ['psychology', 'ba', 'bsc', 'education', 'social work', 'sociology', 'philosophy'],
    introduction: 'Psychology scientifically studies human behavior, mental processes, learning, memory, emotion, and mental health.',
    beginnerExplanation: 'Why do you instantly recognize a friend’s ringtone, forget what you read unless you revise it, or feel calm in a quiet library? Psychology experiments uncover how attention filters sights/sounds into Short-Term Memory, how repetition encodes Long-Term Memory, and how Classical and Operant Conditioning shape everyday habits.',
    definitions: [
      { term: 'Classical Conditioning (Pavlov)', meaning: 'Learning through association—pairing a neutral stimulus (bell) with an unconditioned stimulus (food) until the bell alone triggers response.' },
      { term: 'Operant Conditioning (Skinner)', meaning: 'Learning shaped by consequences: Rewards (Reinforcement) increase a behavior; Punishments decrease it.' },
      { term: 'Working / Short-Term Memory', meaning: 'Temporary mental scratchpad holding ~7±2 chunks of information for ~15–30 seconds unless rehearsed.' },
      { term: 'Independent vs Dependent Variable', meaning: 'In experiments, the Independent Variable is manipulated by the researcher (e.g., sleep hours); Dependent Variable is measured outcome (test score).' }
    ],
    mainConcepts: [
      {
        title: 'Atkinson-Shiffrin Memory Model',
        summary: 'Three stages of human information processing.',
        keyPoints: [
          'Sensory Memory (brief milliseconds) -> Attention moves data to Short-Term/Working Memory -> Elaborative rehearsal encodes into Long-Term Memory.',
          'Chunking (e.g., grouping 10-digit phone numbers as 3-3-4) expands Working Memory capacity.'
        ]
      },
      {
        title: 'Developmental & Personality Perspectives',
        summary: 'How humans grow cognitively and emotionally across life.',
        keyPoints: [
          'Piaget’s Cognitive Stages: Sensorimotor -> Preoperational -> Concrete Operational -> Formal Operational.',
          'Big Five Personality Traits (OCEAN): Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism.'
        ]
      }
    ],
    stepByStep: [
      'Formulate a testable hypothesis clearly separating Independent Variable (cause) and Dependent Variable (measured behavior).',
      'Use random assignment between Experimental and Control groups to avoid bias.',
      'To distinguish Classical vs Operant Conditioning: ask whether behavior is an automatic reflex (Classical) or voluntary choice driven by reward/consequence (Operant).'
    ],
    solvedExamples: [
      {
        title: 'Designing a Sleep & Attention Psychology Experiment',
        problemOrScenario: 'A BA Psychology student tests whether 8 hours vs 5 hours of sleep affects morning reaction time on a computer task.',
        steps: [
          'Independent Variable (IV): Sleep duration (8 hrs vs 5 hrs).',
          'Dependent Variable (DV): Reaction time measured in milliseconds.',
          'Control Confounders: Keep caffeine intake, room lighting, and test time identical for both randomly assigned groups.'
        ],
        solution: 'Clear IV/DV separation with random assignment allows valid causal conclusions.'
      }
    ],
    realLifeApplications: [
      'App notifications and loyalty streaks apply Operant Conditioning reinforcement loops.',
      'UX designers use memory chunking (7±2 rule) so navigation menus stay effortless.',
      'Clinical & Counseling psychologists use Cognitive Behavioral Therapy (CBT) to reframe unhelpful thought habits.'
    ],
    keyTakeaways: [
      'Classical Conditioning pairs stimuli passively; Operant Conditioning shapes voluntary habits via rewards/consequences.',
      'Chunking and active recall dramatically improve Long-Term Memory encoding.',
      'Controlled experiments require an Independent Variable, Dependent Variable, and Control Group.'
    ],
    quiz: [
      {
        id: 'aml_psy_q1',
        question: 'In Pavlov’s famous experiment, salivating to the sound of a bell AFTER training is an example of:',
        options: ['Operant Punishment', 'Classical Conditioning', 'Short-Term Chunking', 'Observational Modeling'],
        correctIndex: 1,
        explanation: 'Pairing a neutral bell with food creates an automatic conditioned response—Classical Conditioning.'
      },
      {
        id: 'aml_psy_q2',
        question: 'Giving a child praise and a star sticker every time they finish homework on time is:',
        options: ['Positive Reinforcement', 'Negative Punishment', 'Sensory Decay', 'Extinction'],
        correctIndex: 0,
        explanation: 'Adding a pleasant reward after a desired behavior to encourage repeating it is Positive Reinforcement.'
      },
      {
        id: 'aml_psy_q3',
        question: 'In the Atkinson-Shiffrin model, what moves information from Sensory Memory into Short-Term Memory?',
        options: ['Attention', 'Forgetting', 'Muscle Reflex', 'Sleepwalking'],
        correctIndex: 0,
        explanation: 'Focused attention selects sensory inputs to enter Short-Term / Working Memory.'
      },
      {
        id: 'aml_psy_q4',
        question: 'What does the "C" in the Big Five (OCEAN) personality traits stand for?',
        options: ['Conditioning', 'Conscientiousness', 'Conformity', 'Creativity'],
        correctIndex: 1,
        explanation: 'OCEAN stands for Openness, Conscientiousness, Extraversion, Agreeableness, and Neuroticism.'
      },
      {
        id: 'aml_psy_q5',
        question: 'In a study testing how background music affects reading comprehension scores, the reading comprehension score is the:',
        options: ['Independent Variable', 'Dependent Variable', 'Extraneous Placebo', 'Null Sample'],
        correctIndex: 1,
        explanation: 'The outcome being measured in response to the manipulation (music) is the Dependent Variable.'
      }
    ]
  },
  {
    id: 'aml_ba_polity_history_media_lang',
    title: 'Political Science, History, Sociology, Languages & Media Studies',
    subjectName: 'Humanities, Governance, Literature & Media',
    semesterHint: 'Semester 2–4 (Year 1–2)',
    domain: 'arts_humanities',
    tags: ['political science', 'history', 'sociology', 'english', 'languages', 'journalism', 'mass communication', 'public administration', 'geography', 'anthropology', 'linguistics', 'performing arts', 'fine arts', 'ba', 'social work'],
    introduction: 'The Humanities & Social Sciences analyze constitutional democracy, historical change, social institutions, linguistic structure, and ethical public communication.',
    beginnerExplanation: 'Every society runs on three invisible pillars: Rules (Constitution & Public Administration), Shared Stories (History, Literature, Languages, Arts), and Mass Communication (Journalism & Social Institutions). Learning how primary sources, sociological perspectives, and media framing work sharpens critical thinking for civil services, law, media, and teaching.',
    definitions: [
      { term: 'Separation of Powers', meaning: 'Dividing state authority across Legislature (makes laws), Executive (implements laws), and Judiciary (interprets laws & protects rights).' },
      { term: 'Primary vs Secondary Historical Source', meaning: 'Primary sources are original eyewitness artifacts (treaties, inscriptions, letters); Secondary sources analyze them later (history textbooks).' },
      { term: 'Agenda-Setting & Gatekeeping (Media)', meaning: 'How newsrooms select which stories get published (Gatekeeping) and influence what issues the public thinks are most urgent.' },
      { term: 'Phonetics, Syntax & Semantics', meaning: 'Core branches of Linguistics/Languages studying speech sounds, sentence grammar, and word meaning.' }
    ],
    mainConcepts: [
      {
        title: 'Indian Polity, Federalism & Public Administration',
        summary: 'Balancing Central Union authority with State autonomy and Fundamental Rights.',
        keyPoints: [
          'Seventh Schedule divides powers into Union List, State List, and Concurrent List.',
          'Fundamental Rights (Part III) are enforceable by Courts; Directive Principles (Part IV) guide social policy.'
        ]
      },
      {
        title: 'Sociological & Historical Research Methods',
        summary: 'Qualitative vs Quantitative investigation of communities and past eras.',
        keyPoints: [
          'Sociological Imagination (C. Wright Mills) connects personal troubles with larger social structures.',
          'Historical verification cross-checks archaeology, inscriptions, and archival records.'
        ]
      },
      {
        title: 'Literary Criticism, Languages & Journalism Ethics',
        summary: 'Evaluating narratives, translation, and verified reporting.',
        keyPoints: [
          'Inverted Pyramid Journalism puts the 5Ws+1H (Who, What, When, Where, Why, How) in the lead paragraph.',
          'Translation & Regional Languages preserve cultural idioms while transferring exact meaning.'
        ]
      }
    ],
    stepByStep: [
      'When analyzing any social or historical issue, separate Primary Evidence (facts/statutes) from Secondary Opinion.',
      'For Constitutional/Governance analysis: check Jurisdiction (Union vs State vs Local) and Constitutional Article support.',
      'For Journalism & Literary essays: open with clear thesis/lead (5Ws+1H), support with verified sources, and acknowledge counter-perspectives.'
    ],
    solvedExamples: [
      {
        title: 'Applying the Inverted Pyramid & Source Verification in Journalism',
        problemOrScenario: 'A BA Journalism student must write a 120-word local municipal water-supply report.',
        steps: [
          'Lead Paragraph (Most critical facts): "Water supply across 12 eastern wards will pause on Sunday from 6 AM to 4 PM for main pipeline maintenance, the Municipal Water Board announced Friday."',
          'Body: Quote official circular + explain affected neighborhoods + tanker helpline number.',
          'Background: Mention previous pipeline upgrade timeline.'
        ],
        solution: 'Even if readers stop after sentence 1, they learn Who, What, When, Where, and Why immediately.'
      }
    ],
    realLifeApplications: [
      'Civil services (UPSC / State PSC) candidates rely directly on Polity, Modern History, Geography, and Sociology.',
      'Fact-checkers and editors apply Gatekeeping and Primary-source verification to fight misinformation.',
      'Translators, UX writers, and teachers use Syntax and Semantics across English, Hindi, and regional languages.'
    ],
    keyTakeaways: [
      'Legislature makes law, Executive enforces it, Judiciary reviews constitutional validity.',
      'Primary sources are firsthand evidence from the era studied; Secondary sources interpret them.',
      'The Inverted Pyramid places the most urgent 5Ws+1H facts at the very start of a news story.'
    ],
    quiz: [
      {
        id: 'aml_hum_q1',
        question: 'Which list in the Seventh Schedule of the Indian Constitution allows BOTH Parliament and State Legislatures to make laws?',
        options: ['Union List', 'State List', 'Concurrent List', 'Residuary List'],
        correctIndex: 2,
        explanation: 'Subjects on the Concurrent List (e.g., education, forests) can be legislated by both Union and State governments.'
      },
      {
        id: 'aml_hum_q2',
        question: 'An original handwritten diary from 1942 or an Ashokan rock inscription is classified by historians as a:',
        options: ['Secondary Source', 'Primary Source', 'Tertiary Encyclopedia', 'Statistical Forecast'],
        correctIndex: 1,
        explanation: 'Firsthand artifacts created during the historical period under study are Primary Sources.'
      },
      {
        id: 'aml_hum_q3',
        question: 'In Journalism, placing the most important facts (Who, What, When, Where, Why) in the very first paragraph is called:',
        options: ['Chronological Fiction', 'Inverted Pyramid Structure', 'Circular Argument', 'Poetic Meter'],
        correctIndex: 1,
        explanation: 'The Inverted Pyramid puts essential news facts first so readers grasp key information immediately.'
      },
      {
        id: 'aml_hum_q4',
        question: 'Which branch of Linguistics studies how words combine into grammatically valid sentences?',
        options: ['Phonetics', 'Syntax', 'Cartography', 'Epigraphy'],
        correctIndex: 1,
        explanation: 'Syntax governs sentence structure and grammatical rules; Phonetics studies sounds and Semantics studies meaning.'
      },
      {
        id: 'aml_hum_q5',
        question: 'Who coined the concept of "Sociological Imagination" linking personal challenges to wider social history?',
        options: ['C. Wright Mills', 'Isaac Newton', 'Adam Smith', 'Ivan Pavlov'],
        correctIndex: 0,
        explanation: 'Sociologist C. Wright Mills introduced the Sociological Imagination in 1959.'
      }
    ]
  },

  // ================= MEDICAL & HEALTHCARE =================
  {
    id: 'aml_med_anatomy_physiology',
    title: 'Human Anatomy & Physiology: Homeostasis, Cardiovascular Hemodynamics & Organ Systems',
    subjectName: 'Anatomy & Human Physiology',
    semesterHint: 'Year 1 / Semester 1–2',
    domain: 'life_science_medical',
    tags: ['mbbs', 'bds', 'bams', 'bhms', 'nursing', 'gnm', 'bpt', 'physiotherapy', 'cardiac', 'respiratory', 'emergency', 'anesthesia', 'ot', 'allied health', 'optometry', 'dialysis', 'imaging', 'radiology', 'mlt'],
    introduction: 'Anatomy maps the physical structure of the human body, while Physiology explains how organs work together to maintain stable internal balance (Homeostasis).',
    beginnerExplanation: 'Think of the human body like a self-balancing smart city. Your heart pumps ~5 liters of oxygen-rich blood every minute through arteries and veins, your lungs swap carbon dioxide for fresh oxygen, your kidneys filter waste cleanly, and feedback loops keep body temperature near 37°C even when outside weather changes.',
    definitions: [
      { term: 'Homeostasis', meaning: 'The body’s automatic ability to maintain stable internal temperature, blood pH (7.35–7.45), and blood glucose via feedback loops.' },
      { term: 'Cardiac Output (CO)', meaning: 'Volume of blood pumped by each ventricle per minute (Heart Rate × Stroke Volume).' },
      { term: 'Anatomical Position & Planes', meaning: 'Standing upright facing forward, palms forward; Sagittal (left/right), Coronal (front/back), Transverse (top/bottom) planes.' },
      { term: 'Nephron', meaning: 'Microscopic functional filtering unit of the kidney (~1 million per kidney) producing urine and regulating blood pressure.' }
    ],
    mainConcepts: [
      {
        title: 'Cardiovascular & Respiratory Coordination',
        summary: 'Delivering oxygen (O2) to tissues and clearing carbon dioxide (CO2).',
        keyPoints: [
          'Deoxygenated blood enters Right Atrium -> Right Ventricle -> Lungs (gas exchange at Alveoli) -> Left Atrium -> Left Ventricle -> Aorta.',
          'Normal resting adult vital benchmarks: HR 60–100 bpm, BP ~120/80 mmHg, SpO2 95–100%, RR 12–20 breaths/min.'
        ]
      },
      {
        title: 'Musculoskeletal & Nervous Control',
        summary: 'Foundation for MBBS, Physiotherapy (BPT), OT, and Nursing.',
        keyPoints: [
          'Action potentials travel down motor neurons releasing Acetylcholine at the neuromuscular junction to trigger muscle contraction.',
          'Sympathetic nervous system drives "Fight or Flight"; Parasympathetic drives "Rest and Digest".'
        ]
      }
    ],
    stepByStep: [
      'Always orient clinical scans (X-Ray/CT/MRI) using standard Anatomical Planes (Sagittal, Coronal, Axial/Transverse).',
      'Check vital signs systematically: Airway, Breathing (Respiratory Rate & SpO2), Circulation (Heart Rate & BP).',
      'To calculate Cardiac Output or Mean Arterial Pressure (MAP), verify units (mL -> Liters) first.'
    ],
    formulas: [
      {
        label: 'Cardiac Output (CO)',
        expression: 'CO = Heart Rate (HR) × Stroke Volume (SV)',
        explanation: 'At HR = 72 bpm and SV = 70 mL, CO ≈ 5,040 mL/min (~5.0 L/min).'
      },
      {
        label: 'Mean Arterial Pressure (MAP)',
        expression: 'MAP ≈ Diastolic BP + 1/3 × (Systolic BP - Diastolic BP)',
        explanation: 'Average perfusion pressure driving blood into organs (healthy range ~70–100 mmHg).'
      }
    ],
    solvedExamples: [
      {
        title: 'Computing Cardiac Output & Mean Arterial Pressure (MAP)',
        problemOrScenario: 'A patient has Heart Rate = 80 bpm, Stroke Volume = 70 mL, and Blood Pressure = 120/80 mmHg. Compute CO and MAP.',
        steps: [
          'Cardiac Output = 80 × 70 = 5,600 mL/min = 5.6 L/min.',
          'Pulse Pressure = Systolic - Diastolic = 120 - 80 = 40 mmHg.',
          'MAP = 80 + (1/3 × 40) = 80 + 13.3 = 93.3 mmHg.'
        ],
        solution: 'Cardiac Output is 5.6 L/min and Mean Arterial Pressure is 93.3 mmHg (normal organ perfusion).'
      }
    ],
    realLifeApplications: [
      'ICU nurses, Respiratory Therapists, and Anesthesia technicians monitor MAP and SpO2 continuously during care.',
      'Radiology & Imaging students slice 3D CT/MRI scans along Sagittal, Coronal, and Axial planes.',
      'Physiotherapists assess joint range of motion and muscle innervation using anatomical planes.'
    ],
    keyTakeaways: [
      'Negative feedback loops maintain Homeostasis (temperature, blood glucose, blood pH).',
      'Left ventricle pumps oxygenated blood through the aorta to the entire body.',
      'Normal adult blood pH is tightly regulated between 7.35 and 7.45.'
    ],
    quiz: [
      {
        id: 'aml_med_q1',
        question: 'If Heart Rate is 70 bpm and Stroke Volume is 70 mL, what is Cardiac Output?',
        options: ['1.4 L/min', '4.9 L/min', '7.0 L/min', '10.0 L/min'],
        correctIndex: 1,
        explanation: 'CO = 70 × 70 = 4,900 mL/min = 4.9 L/min.'
      },
      {
        id: 'aml_med_q2',
        question: 'Which imaging plane divides the human body into Anterior (front) and Posterior (back) halves?',
        options: ['Sagittal Plane', 'Coronal (Frontal) Plane', 'Transverse Plane', 'Oblique Axis'],
        correctIndex: 1,
        explanation: 'The Coronal/Frontal plane splits the body into front (anterior) and back (posterior) portions.'
      },
      {
        id: 'aml_med_q3',
        question: 'What is the functional filtration unit of the human kidney?',
        options: ['Alveolus', 'Nephron', 'Neuron', 'Osteon'],
        correctIndex: 1,
        explanation: 'Nephrons filter blood plasma, reabsorb water/electrolytes, and form urine.'
      },
      {
        id: 'aml_med_q4',
        question: 'Normal arterial human blood pH falls within which narrow range?',
        options: ['5.50 – 5.80', '6.80 – 7.00', '7.35 – 7.45', '8.10 – 8.40'],
        correctIndex: 2,
        explanation: 'Healthy human arterial blood pH is tightly controlled between 7.35 and 7.45.'
      },
      {
        id: 'aml_med_q5',
        question: 'Which heart chamber receives oxygenated blood directly from the lungs via pulmonary veins?',
        options: ['Right Atrium', 'Right Ventricle', 'Left Atrium', 'Left Ventricle'],
        correctIndex: 2,
        explanation: 'Four pulmonary veins deliver freshly oxygenated blood from the lungs into the Left Atrium.'
      }
    ]
  },
  {
    id: 'aml_med_pharma_clinical_nutrition',
    title: 'Pharmacology (PK/PD), Clinical Diagnostics, Nutrition & Public Health',
    subjectName: 'Pharmacology, Diagnostics & Preventive Care',
    semesterHint: 'Year 2–3 / Semester 3–6',
    domain: 'life_science_medical',
    tags: ['bpharm', 'pharmd', 'mlt', 'nutrition', 'dietetics', 'food science', 'public health', 'clinical research', 'health information', 'nursing', 'mbbs', 'bds', 'bams', 'bhms', 'dialysis'],
    introduction: 'Pharmacology, Diagnostic Lab Science, Nutrition, and Public Health explain how medicines act in the body, how lab tests detect illness, and how populations stay healthy.',
    beginnerExplanation: 'Pharmacokinetics is "what the body does to a drug" (absorbing, spreading, breaking down in the liver, and clearing via kidneys), while Pharmacodynamics is "what the drug does to the body". Meanwhile, MLT labs ensure accurate blood tests, Clinical Nutrition heals via tailored diets, and Public Health Epidemiology tracks outbreaks before they spread.',
    definitions: [
      { term: 'ADME (Pharmacokinetics)', meaning: 'Absorption, Distribution, Metabolism (mostly liver CYP450 enzymes), and Excretion (mostly kidneys).' },
      { term: 'Bioavailability (F)', meaning: 'Percentage of an administered drug dose reaching systemic blood circulation unchanged (100% for IV injection).' },
      { term: 'BMI & BMR (Nutrition)', meaning: 'Body Mass Index screens weight-for-height; Basal Metabolic Rate measures daily resting calorie burn.' },
      { term: 'Prevalence vs Incidence (Public Health)', meaning: 'Incidence measures NEW disease cases in a period; Prevalence measures ALL existing cases at a given time.' }
    ],
    mainConcepts: [
      {
        title: 'Pharmacokinetics, Half-Life & Good Clinical Practice',
        summary: 'Safe dosing, therapeutic window, and clinical trial ethics.',
        keyPoints: [
          'Half-life (t1/2) is time required for blood drug concentration to fall by 50%; steady state takes ~4–5 half-lives.',
          'Good Clinical Practice (GCP) requires informed consent and Institutional Ethics Committee approval in trials.'
        ]
      },
      {
        title: 'Diagnostic Quality, Medical Coding & Clinical Nutrition',
        summary: 'Integrating MLT, Dietetics, and Health Information Management.',
        keyPoints: [
          'MLT phases: Pre-analytical (correct sample tube/labeling), Analytical (calibration), Post-analytical (verified report).',
          'ICD-10 standardizes global disease diagnosis codes inside Electronic Health Records (EHR).',
          'Macronutrient Energy: Carbohydrates = 4 kcal/g, Proteins = 4 kcal/g, Fats = 9 kcal/g.'
        ]
      }
    ],
    stepByStep: [
      'For Half-Life (t1/2) clearance: count how many half-lives elapsed (n = Total Time / t1/2), then divide initial drug level by 2^n.',
      'For Nutrition meal planning: multiply grams of Carbs × 4, Protein × 4, and Fat × 9 to compute total kilocalories.',
      'For Public Health disease tracking: clearly separate New Cases (Incidence) from Total Active Cases (Prevalence).'
    ],
    formulas: [
      {
        label: 'Drug Remaining After n Half-Lives',
        expression: 'Concentration_remaining = Initial_Concentration / 2^n   (where n = Time / t1/2)',
        explanation: 'Models first-order drug elimination from plasma.'
      },
      {
        label: 'Dietary Energy Value (Atwater Factors)',
        expression: 'Total kcal = (4 × Carbs_g) + (4 × Protein_g) + (9 × Fat_g)',
        explanation: 'Standard energy calculation used in Nutrition & Dietetics.'
      },
      {
        label: 'Body Mass Index (BMI)',
        expression: 'BMI = Weight (kg) / [Height (m)]²',
        explanation: 'Standard anthropometric nutritional screening metric.'
      }
    ],
    solvedExamples: [
      {
        title: 'Drug Half-Life & Clinical Meal Calorie Calculation',
        problemOrScenario: 'Part A: A patient receives a drug with plasma level 80 mg/L and half-life t1/2 = 4 hours. What level remains after 12 hours? Part B: A snack has 30g Carbs, 10g Protein, 5g Fat. Find total kcal.',
        steps: [
          'Part A: Number of half-lives n = 12 / 4 = 3. Remaining = 80 / 2³ = 80 / 8 = 10 mg/L.',
          'Part B: Total kcal = (30 × 4) + (10 × 4) + (5 × 9) = 120 + 40 + 45 = 205 kcal.'
        ],
        solution: '10 mg/L of drug remains after 12 hours, and the snack provides 205 kcal.'
      }
    ],
    realLifeApplications: [
      'Pharm.D and ICU doctors adjust antibiotic and kidney-cleared drug doses using renal function and t1/2.',
      'Clinical Nutritionists design renal, diabetic, and enteral hospital feeding charts.',
      'Health Information coders assign ICD-10 codes for insurance billing and public health surveillance.'
    ],
    keyTakeaways: [
      'IV drugs always have 100% bioavailability; oral drugs undergo first-pass liver metabolism.',
      'Fats yield 9 kcal/g, more than double Carbs or Proteins (4 kcal/g).',
      'Most diagnostic lab errors happen in the Pre-analytical stage (wrong tube, hemolysis, mislabeling).'
    ],
    quiz: [
      {
        id: 'aml_ph_q1',
        question: 'Which route of drug administration always gives 100% Bioavailability?',
        options: ['Oral tablet', 'Intravenous (IV) injection', 'Topical cream', 'Subcutaneous'],
        correctIndex: 1,
        explanation: 'Intravenous injection places the full dose directly into systemic bloodstream circulation (F = 100%).'
      },
      {
        id: 'aml_ph_q2',
        question: 'A drug has an initial plasma concentration of 100 mg/L and a half-life of 6 hours. What remains after 12 hours?',
        options: ['50 mg/L', '25 mg/L', '12.5 mg/L', '0 mg/L'],
        correctIndex: 1,
        explanation: '12 hours = 2 half-lives. 100 / 2² = 25 mg/L.'
      },
      {
        id: 'aml_ph_q3',
        question: 'How many kilocalories are provided by 1 gram of dietary fat?',
        options: ['2 kcal', '4 kcal', '7 kcal', '9 kcal'],
        correctIndex: 3,
        explanation: 'Fat yields 9 kcal/g, compared to 4 kcal/g for carbohydrates and proteins.'
      },
      {
        id: 'aml_ph_q4',
        question: 'In Epidemiology, the rate of NEW cases of a disease developing in a population over a time period is called:',
        options: ['Prevalence', 'Incidence', 'Case Fatality', 'Herd Immunity'],
        correctIndex: 1,
        explanation: 'Incidence tracks new cases appearing during a period; Prevalence measures all existing cases.'
      },
      {
        id: 'aml_ph_q5',
        question: 'In Clinical Research, what is the primary international ethical standard protecting human trial participants?',
        options: ['Good Clinical Practice (GCP)', 'ISO Packaging Stamp', 'Double-Entry Ledger', 'TCP Handshake'],
        correctIndex: 0,
        explanation: 'ICH-GCP sets global ethical and scientific quality standards for designing and reporting clinical trials.'
      }
    ]
  },

  // ================= LAW (LLB / BA LLB / BBA LLB / BCom LLB / BSc LLB) =================
  {
    id: 'aml_law_contracts_constitution',
    title: 'Indian Contract Act, Constitutional Writs & Corporate / Criminal Law Foundations',
    subjectName: 'Law of Contracts, Constitution & Legal Practice',
    semesterHint: 'Semester 1–4 (Year 1–2)',
    domain: 'law',
    tags: ['llb', 'ba llb', 'bba llb', 'bcom llb', 'bsc llb', 'law', 'constitutional', 'corporate', 'criminal', 'cyber law', 'ipr', 'taxation', 'arbitration'],
    introduction: 'Legal studies train future advocates and corporate counsel in binding contracts, constitutional rights, criminal liability elements, and commercial regulations.',
    beginnerExplanation: 'Every everyday promise is not a legal contract—an invitation to dinner is social, whereas signing a job offer or buying a phone creates enforceable legal rights because both sides exchange lawful Consideration freely. At the highest level, the Constitution’s Fundamental Rights and Five Writs protect citizens whenever government power oversteps.',
    definitions: [
      { term: 'Valid Contract (Sec 10)', meaning: 'An agreement enforceable by law—requires Offer, Acceptance, Free Consent, Competent Parties, Lawful Consideration, and Lawful Object.' },
      { term: 'Consensus ad idem', meaning: 'Meeting of the minds—both parties must agree upon the exact same thing in the exact same sense.' },
      { term: 'Mens Rea & Actus Reus', meaning: 'Two pillars of criminal liability: Guilty Intention (Mens Rea) combined with an Illegal Act/Omission (Actus Reus).' },
      { term: 'Writ Jurisdiction (Art 32 & 226)', meaning: 'Constitutional orders (Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto) issued by Supreme Court & High Courts to enforce rights.' }
    ],
    mainConcepts: [
      {
        title: 'Contract Formation vs Void/Voidable Agreements',
        summary: 'Distinguishing valid contracts from invitations to offer and coerced deals.',
        keyPoints: [
          'Display of goods with price tags in a shop is an "Invitation to Offer"—the customer makes the Offer at checkout.',
          'Consent caused by Coercion, Fraud, or Misrepresentation makes a contract Voidable at the option of the aggrieved party.',
          'Agreements with a minor (under 18) are Void ab initio (void from the very beginning—Mohori Bibee v. Dharmodas Ghose).'
        ]
      },
      {
        title: 'Five Constitutional Writs (Articles 32 & 226)',
        summary: 'Citizen shields protecting liberty and lawful governance.',
        keyPoints: [
          'Habeas Corpus ("Produce the body"): Releases a person illegally detained.',
          'Mandamus ("We command"): Orders a public official to perform a mandatory public duty.',
          'Certiorari & Prohibition: Stop or quash lower court/tribunal orders exceeding jurisdiction; Quo Warranto challenges illegal holding of public office.'
        ]
      },
      {
        title: 'Corporate, IPR, Cyber & Forensic Law Tracks',
        summary: 'Specialized legal pillars across BBA/BCom/BSc LLB.',
        keyPoints: [
          'Corporate Law: Separate Legal Entity (Salomon v. Salomon) & Insolvency (IBC).',
          'IPR: Patents (inventions, 20 yrs), Copyright (creative expression), Trademarks (brand identity).'
        ]
      }
    ],
    stepByStep: [
      'For Contract problems (IRAC method): state Issue, identify Rule (Offer vs Invitation to Offer, Consideration, Capacity), Apply to facts, give Conclusion.',
      'Check Free Consent: if threat, fraud, or undue influence exists, contract is Voidable; if minor or illegal object, contract is Void.',
      'For Constitutional remedies: match the right infringed to the exact Writ under Article 32 (Supreme Court) or Article 226 (High Court).'
    ],
    solvedExamples: [
      {
        title: 'IRAC Case Analysis: Price Tag Shop Display & Minor Agreement',
        problemOrScenario: 'A bookstore displays a jacket wrongly priced at ₹50 instead of ₹5,000. A customer takes it to the counter demanding it for ₹50.',
        steps: [
          'Issue: Did picking the jacket off the rack create a binding contract at ₹50?',
          'Rule (Carlill / Pharmaceutical Society v. Boots): Price-tagged shelf displays are Invitations to Offer, NOT binding Offers.',
          'Application: The customer makes the Offer at the billing desk; the store owner has the legal right to accept or decline.'
        ],
        solution: 'No binding contract was formed yet, so the store is not legally forced to sell at ₹50.'
      }
    ],
    realLifeApplications: [
      'Startup founders and corporate lawyers draft NDAs, employment contracts, and SaaS Terms using Contract Act rules.',
      'High Courts issue Habeas Corpus and Mandamus writs daily to safeguard citizen rights.',
      'Technology and Pharma companies protect software patents, trademarks, and trade secrets using IPR law.'
    ],
    keyTakeaways: [
      'A valid contract requires Offer + Acceptance + Lawful Consideration + Free Consent + Competent Parties.',
      'An agreement with a minor is void ab initio.',
      'Article 32 (Supreme Court) and Article 226 (High Courts) empower citizens via the five Constitutional Writs.'
    ],
    quiz: [
      {
        id: 'aml_law_q1',
        question: 'Under the Indian Contract Act, an agreement entered into by a minor (below 18 years) is:',
        options: ['Valid and binding', 'Void ab initio (void from the beginning)', 'Valid if notarized', 'Enforceable against parents automatically'],
        correctIndex: 1,
        explanation: 'In Mohori Bibee v. Dharmodas Ghose, the Privy Council held that a minor’s agreement is void ab initio.'
      },
      {
        id: 'aml_law_q2',
        question: 'Which Constitutional Writ is issued to free a person from unlawful detention?',
        options: ['Mandamus', 'Quo Warranto', 'Habeas Corpus', 'Certiorari'],
        correctIndex: 2,
        explanation: 'Habeas Corpus ("may you have the body") protects personal liberty against illegal detention.'
      },
      {
        id: 'aml_law_q3',
        question: 'In Criminal Law, the Latin term "Mens Rea" refers to:',
        options: ['Guilty mind / criminal intent', 'The murder weapon', 'Court jurisdiction', 'Written bail bond'],
        correctIndex: 0,
        explanation: 'Criminal liability generally requires both Actus Reus (guilty act) and Mens Rea (guilty mental state).'
      },
      {
        id: 'aml_law_q4',
        question: 'A product sitting on a supermarket shelf with a price sticker is legally classified as:',
        options: ['A final binding acceptance', 'An Invitation to Offer', 'A unilateral warranty', 'A negotiable cheque'],
        correctIndex: 1,
        explanation: 'Shop displays invite customers to make an offer at checkout; the seller decides whether to accept.'
      },
      {
        id: 'aml_law_q5',
        question: 'Which Intellectual Property right protects an original brand logo or company name in commerce?',
        options: ['Patent', 'Trademark', 'Trade Secret', 'Habeas Corpus'],
        correctIndex: 1,
        explanation: 'Trademarks protect distinctive logos, names, and symbols identifying commercial goods/services.'
      }
    ]
  }
];

export const DEGREE_ARTS_MEDICAL_LAW_TOPICS: DegreeTopicRecord[] = hydrateDegreeTopics(ARTS_MEDICAL_LAW_INPUTS);
