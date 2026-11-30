import { CareerPathwayDefinition, CareerStage, RoadmapSkillNode } from '../../types/careerRoadmapTypes';
import { buildSkillNode, ytSearchResource } from './skillLibrary';

interface MedicalSpecialtySpec {
  id: string;
  title: string;
  tagline: string;
  pgPath: 'MD' | 'MS' | 'DM' | 'MCh' | 'MD/MS';
  qualificationRoute: string;
  requiresSuperSpecialty: boolean;
  whatIsIt: string;
  whatProfessionalsDo: string;
  dailyResponsibilities: string[];
  whereTheyWork: string[];
  careerOpportunities: string[];
  thingsToUnderstand: string[];
  coreClinicalSkillTitle: string;
  coreClinicalAbout: string;
  coreClinicalWhy: string;
  coreClinicalWhere: string;
  coreClinicalWhatToLearn: string[];
  coreClinicalGuidance: Array<{ heading: string; explanation: string; keyConcepts: string[] }>;
  coreClinicalActivity: { title: string; steps: string[]; outcome: string };
  specialtySkillTitle: string;
  specialtySkillAbout: string;
  specialtySkillWhy: string;
  specialtySkillWhere: string;
  specialtyWhatToLearn: string[];
  specialtyGuidance: Array<{ heading: string; explanation: string; keyConcepts: string[] }>;
  specialtyActivity: { title: string; steps: string[]; outcome: string };
  toolsAndDiagnostics: string[];
  jobDescriptionSkills: string[];
  projectTitle: string;
  projectPurpose: string;
  projectSteps: string[];
}

function createMedicalStages(spec: MedicalSpecialtySpec): CareerStage[] {
  return [
    {
      stageNumber: 1,
      title: 'Stage 1: 10+2 (PCB/BiPC) & NEET-UG Foundation',
      subtitle: 'Build Biology, Chemistry, Physics accuracy and medical career awareness',
      summary: 'Entry into Indian medical education begins by qualifying NEET-UG after Class 12 (PCB) to earn an MBBS seat.',
      educationAdaptation: {
        intermediate: 'Focus on NCERT Biology, Chemistry & Physics mastery for NEET-UG, plus ethical scientific reading.',
        undergraduate: 'If already in MBBS, build strong Anatomy, Physiology & Biochemistry foundations during 1st Professional Year.',
        graduate: 'If transitioning after MBBS, review core clinical rotations and prepare systematically for NEET-PG / INI-CET.'
      }
    },
    {
      stageNumber: 2,
      title: 'Stage 2: MBBS (4.5 Yrs) + 1-Year CRMI Internship & NMC Registration',
      subtitle: 'Complete clinical rotations, history taking, and earn licensed MBBS registration',
      summary: 'Master preclinical/paraclinical/clinical postings across wards and complete the 1-year Compulsory Rotating Medical Internship (CRMI).',
      educationAdaptation: {
        intermediate: 'Understand that MBBS takes 5.5 years total (4.5 years coursework + 1-year paid/stipend clinical internship).',
        undergraduate: 'Practice structured patient history-taking, physical examination checklists, and case-sheet documentation in postings.',
        graduate: 'Complete CRMI duties across Medicine, Surgery, OBG, Pediatrics, and Community Medicine and obtain permanent NMC/State registration.'
      }
    },
    {
      stageNumber: 3,
      title: `Stage 3: NEET-PG / INI-CET & Residency (${spec.pgPath === 'MS' || spec.pgPath === 'MCh' ? 'MS / DNB Surgery' : 'MD / DNB'} — 3 Years)`,
      subtitle: 'Earn postgraduate specialty training through supervised residency & thesis research',
      summary: spec.requiresSuperSpecialty
        ? 'Clear NEET-PG/INI-CET for broad MD/MS residency first, complete 3 years of inpatient/procedural care + PG thesis, then target NEET-SS.'
        : `Clear NEET-PG / INI-CET to enter 3-year ${spec.title} residency with progressive clinical independence and a mandatory PG thesis.`,
      educationAdaptation: {
        intermediate: 'Recognize that postgraduate specialization requires clearing competitive NEET-PG after MBBS—never rush without understanding residency hours.',
        undergraduate: 'Read clinical case reports, understand evidence-based guidelines, and shadow specialty OPDs during MBBS.',
        graduate: 'Focus on clinical case presentation, diagnostic interpretation, procedure logs, and PG thesis rigor.'
      }
    },
    {
      stageNumber: 4,
      title: spec.requiresSuperSpecialty
        ? `Stage 4: NEET-SS Super-Specialty (${spec.pgPath} — 3 Years) & Consultant Readiness`
        : `Stage 4: Senior Residency, Specialty Practice & Lifelong CME`,
      subtitle: spec.requiresSuperSpecialty
        ? `Complete ${spec.pgPath} ${spec.title} super-specialty training and transition to consultant practice`
        : `Transition from Senior Resident / Fellow to independent Consultant in ${spec.title}`,
      summary: 'Integrate specialty procedures, multidisciplinary tumor/clinical boards, patient counseling, and lifelong continuing medical education.',
      educationAdaptation: {
        intermediate: 'Appreciate the 8.5–11.5 year total education horizon so your career decision is realistic and informed.',
        undergraduate: 'Observe how multidisciplinary teams (doctors, nurses, pharmacists, technicians) collaborate in hospitals.',
        graduate: 'Prepare Senior Residency / NEET-SS / fellowship applications and maintain ethical clinical audit logs.'
      }
    }
  ];
}

function createMedicalCareer(spec: MedicalSpecialtySpec): CareerPathwayDefinition {
  const stages = createMedicalStages(spec);

  const nodes: RoadmapSkillNode[] = [
    buildSkillNode({
      id: `${spec.id}_n1`,
      stageNumber: 1,
      stageTitle: stages[0].title,
      orderInStage: 1,
      title: 'Pre-Medical Ethics, Biology Literacy & NEET-UG Readiness',
      level: 'Foundation',
      estimatedDuration: 'Class 11–12 / Pre-Med',
      aboutSkill:
        'Building accurate human biology, chemistry, and scientific reasoning alongside an honest understanding of medical training demands and patient empathy.',
      whyItMatters:
        `In India, qualifying NEET-UG after Class 12 (Physics, Chemistry, Biology) is the mandatory gateway to MBBS before specializing in ${spec.title}.`,
      whereUsedInRealWork:
        'Underpins every preclinical subject (Anatomy, Physiology, Biochemistry) in 1st-year MBBS.',
      whatToLearn: [
        'Human physiology, cellular biology, genetics, and organic/biochemistry fundamentals',
        'Reading clinical terminology cleanly (prefixes, roots, anatomical planes)',
        'Understanding the 5.5-year MBBS + PG timeline realistically before committing'
      ],
      learningGuidance: [
        {
          heading: '1. From Biology Memorization to Mechanism Thinking',
          explanation:
            'Instead of memorizing organ facts blindly, always ask: "How does structure support function, and what happens when that regulation fails?" That habit makes MBBS Physiology and Pathology click naturally.',
          keyConcepts: ['Homeostasis', 'Structure-function links', 'Medical root words']
        },
        {
          heading: '2. Indian Medical Education Sequence',
          explanation:
            'Class 12 (PCB) -> NEET-UG -> 4.5 yrs MBBS + 1 yr CRMI Internship -> NMC/State License -> NEET-PG/INI-CET -> 3 yrs MD/MS/DNB -> (optional NEET-SS -> 3 yrs DM/MCh).',
          keyConcepts: ['NEET-UG', 'MBBS + CRMI', 'NMC Registration', 'NEET-PG / NEET-SS']
        }
      ],
      freeResources: [
        { title: 'National Medical Commission (NMC) Regulations', provider: 'NMC India', url: 'https://www.nmc.org.in/', resourceType: 'Official Docs' },
        { title: 'NCERT Class 11 & 12 Biology', provider: 'NCERT', url: 'https://ncert.nic.in/textbook.php', resourceType: 'Official Docs' },
        ytSearchResource('MBBS & Medical Specialization Roadmap in India', 'MBBS MD MS DM career pathway India NMC NEET UG PG SS explained')
      ],
      practicalActivity: {
        title: 'Map Your Personal Medical Education Timeline & Glossary',
        steps: [
          'Write down every exam and duration stage from your current class to independent practice in this specialty.',
          'Define 15 medical root words (e.g., cardio-, neuro-, nephro-, -itis, -ectomy) in plain English.'
        ],
        outcome: 'Clear, realistic medical roadmap and terminology starter.'
      },
      jobDescriptionRelevance:
        'MBBS admission and medical council registration are statutory prerequisites for every licensed doctor role in India.',
      prerequisiteIds: [],
      nextRecommendedIds: [`${spec.id}_n2`]
    }),

    buildSkillNode({
      id: `${spec.id}_n2`,
      stageNumber: 2,
      stageTitle: stages[1].title,
      orderInStage: 1,
      title: spec.coreClinicalSkillTitle,
      level: 'Intermediate',
      estimatedDuration: 'MBBS + 1-Yr CRMI',
      aboutSkill: spec.coreClinicalAbout,
      whyItMatters: spec.coreClinicalWhy,
      whereUsedInRealWork: spec.coreClinicalWhere,
      whatToLearn: spec.coreClinicalWhatToLearn,
      learningGuidance: spec.coreClinicalGuidance,
      freeResources: [
        { title: 'NMC Competency-Based Medical Education (CBME)', provider: 'NMC India', url: 'https://www.nmc.org.in/information-desk/for-colleges/ug-curriculum/', resourceType: 'Official Docs' },
        { title: 'OpenStax Anatomy & Physiology (Free Textbook)', provider: 'OpenStax', url: 'https://openstax.org/details/books/anatomy-and-physiology-2e', resourceType: 'Free Course' },
        ytSearchResource(`Clinical Foundations for ${spec.title}`, `${spec.title} clinical examination history taking MBBS students`)
      ],
      practicalActivity: spec.coreClinicalActivity,
      handsOnProjectId: `${spec.id}-proj-1`,
      jobDescriptionRelevance:
        'Hospital Medical Officer and Junior Resident roles expect accurate history taking, vitals triage, red-flag recognition, and ethical documentation.',
      prerequisiteIds: [`${spec.id}_n1`],
      nextRecommendedIds: [`${spec.id}_n3`]
    }),

    buildSkillNode({
      id: `${spec.id}_n3`,
      stageNumber: 3,
      stageTitle: stages[2].title,
      orderInStage: 1,
      title: spec.specialtySkillTitle,
      level: 'Advanced',
      estimatedDuration: '3-Yr PG Residency',
      aboutSkill: spec.specialtySkillAbout,
      whyItMatters: spec.specialtySkillWhy,
      whereUsedInRealWork: spec.specialtySkillWhere,
      whatToLearn: spec.specialtyWhatToLearn,
      learningGuidance: spec.specialtyGuidance,
      freeResources: [
        { title: 'NBEMS / NEET-PG & DNB Information', provider: 'NBEMS India', url: 'https://natboard.edu.in/', resourceType: 'Official Docs' },
        { title: 'PubMed Clinical Evidence Search', provider: 'NCBI / NIH', url: 'https://pubmed.ncbi.nlm.nih.gov/', resourceType: 'Guide' },
        ytSearchResource(`${spec.title} Specialty Case Discussions`, `${spec.title} postgraduate residency case discussion approach`)
      ],
      practicalActivity: spec.specialtyActivity,
      handsOnProjectId: `${spec.id}-proj-2`,
      jobDescriptionRelevance:
        `Specialty Senior Resident and Consultant descriptions require completed ${spec.qualificationRoute}, diagnostic precision, and evidence-based treatment planning.`,
      prerequisiteIds: [`${spec.id}_n2`],
      nextRecommendedIds: [`${spec.id}_n4`]
    }),

    buildSkillNode({
      id: `${spec.id}_n4`,
      stageNumber: 4,
      stageTitle: stages[3].title,
      orderInStage: 1,
      title: spec.requiresSuperSpecialty
        ? `Super-Specialty Mastery (${spec.pgPath}), Multidisciplinary Care & Patient Counseling`
        : `Independent Consultant Practice, Multidisciplinary Care & Patient Counseling`,
      level: 'Specialization',
      estimatedDuration: spec.requiresSuperSpecialty ? '3-Yr SS + Consultant' : 'Senior Residency -> Consultant',
      aboutSkill:
        `Integrating advanced ${spec.title} clinical judgment, clear empathetic communication with patients/families, ethical informed consent, and clinical research/audit.`,
      whyItMatters:
        'Technical knowledge alone does not make a trusted specialist—explaining risks, options, and prognosis clearly to anxious families is equally vital.',
      whereUsedInRealWork:
        'OPD consultations, ICU family briefings, multidisciplinary tumor/case boards, and continuing medical education (CME).',
      whatToLearn: [
        'Breaking difficult news and obtaining genuine informed consent (SPIKES / AETCOM)',
        'Collaborating across specialties, nursing, radiology, and pathology',
        'Reading clinical trials critically and maintaining lifelong CME'
      ],
      learningGuidance: [
        {
          heading: '1. AETCOM & Empathetic Informed Consent',
          explanation:
            'Under NMC’s AETCOM framework, doctors explain diagnosis, benefits, realistic risks, and alternatives in the patient’s everyday language—never rushing signatures.',
          keyConcepts: ['AETCOM communication', 'Informed consent', 'Shared decision-making']
        },
        {
          heading: '2. Multidisciplinary & Evidence-Based Practice',
          explanation:
            'Modern medicine relies on tumor boards, cath-lab/surgical teams, and updated national/international guidelines rather than isolated guesswork.',
          keyConcepts: ['Clinical audit', 'Peer case reviews', 'Guideline updates']
        }
      ],
      freeResources: [
        { title: 'NMC AETCOM Attitude, Ethics & Communication Module', provider: 'NMC India', url: 'https://www.nmc.org.in/', resourceType: 'Official Docs' },
        { title: 'ICMR Clinical Guidelines & Ethics', provider: 'ICMR India', url: 'https://www.icmr.gov.in/', resourceType: 'Official Docs' },
        ytSearchResource('Doctor Patient Communication & Informed Consent Medical Ethics', 'AETCOM medical communication breaking bad news informed consent')
      ],
      practicalActivity: {
        title: 'Write a Plain-Language Patient Consent & Info Sheet',
        steps: [
          `Pick one common test or treatment in ${spec.title}.`,
          'Write a 200-word patient explanation covering purpose, preparation, common side effects, and warning signs—without confusing jargon.'
        ],
        outcome: 'Empathetic, patient-friendly counseling script.'
      },
      handsOnProjectId: `${spec.id}-proj-2`,
      jobDescriptionRelevance:
        'Hospitals prioritize specialists with strong clinical communication, low avoidable complications, and collaborative multidisciplinary habits.',
      prerequisiteIds: [`${spec.id}_n3`],
      nextRecommendedIds: []
    })
  ];

  return {
    id: spec.id,
    categoryId: 'medical',
    categoryLabel: 'Medical',
    title: spec.title,
    tagline: spec.tagline,
    educationSystemNote: `Indian Medical Pathway: ${spec.qualificationRoute}. All clinical practice requires valid NMC / State Medical Council registration.`,
    about: {
      whatIsIt: spec.whatIsIt,
      whatProfessionalsDo: spec.whatProfessionalsDo,
      dailyResponsibilities: spec.dailyResponsibilities,
      whereTheyWork: spec.whereTheyWork,
      relevantIndustries: ['Hospitals & Tertiary Healthcare', 'Medical Colleges & Teaching Hospitals', 'Clinical Research & Public Health'],
      careerOpportunities: spec.careerOpportunities,
      educationalQualifications: [
        '10+2 with Physics, Chemistry, Biology (PCB / BiPC) + NEET-UG qualification',
        'MBBS (4.5 years coursework + 1-year Compulsory Rotating Medical Internship) & NMC/State registration',
        spec.qualificationRoute
      ],
      thingsToUnderstandBeforeChoosing: spec.thingsToUnderstand
    },
    stages,
    nodes,
    jobRequirements: {
      jobDescriptionSkills: spec.jobDescriptionSkills,
      technicalSkills: [
        'Structured History Taking & Clinical Examination',
        'Diagnostic Test Interpretation',
        'Emergency Triage & Red-Flag Recognition',
        'Evidence-Based Clinical Documentation'
      ],
      softSkills: [
        'Calm Decision-Making Under Pressure',
        'Empathetic Patient & Family Communication',
        'Ethical Integrity & Confidentiality',
        'Multidisciplinary Teamwork'
      ],
      softwareAndTools: spec.toolsAndDiagnostics,
      commonResponsibilities: spec.dailyResponsibilities,
      typicalWorkTasks: [
        'Reviewing inpatient charts, labs, and imaging before rounds',
        'Conducting outpatient consultations & counseling',
        'Coordinating referrals, procedures, and discharge summaries'
      ],
      qualificationsNeeded: [
        'MBBS + 1-year CRMI + Valid NMC / State Medical Council Registration',
        spec.qualificationRoute
      ],
      waysToDemonstrateCompetency: [
        'Verified clinical logbooks and procedure counts during residency',
        'PG/SS thesis, case reports, or clinical audit presentations',
        'Pre-med/student learning: anatomical/clinical case-literacy summaries (non-clinical educational exercises only)'
      ],
      honestyNote:
        'Clinical practice in India is strictly regulated by NMC and requires formal medical degrees, supervised residency, and registration. PathFinder activities are strictly educational—not clinical training.'
    },
    practicalProjects: [
      {
        id: `${spec.id}-proj-1`,
        title: spec.projectTitle,
        level: 'Beginner',
        purpose: spec.projectPurpose,
        skillsRequired: ['Medical Terminology', 'Pathophysiology Logic', 'Structured Summary'],
        instructions: `Create an educational, non-clinical study dossier exploring how ${spec.title} clinicians evaluate a classic textbook presentation.`,
        stepsToComplete: spec.projectSteps,
        toolsRequired: ['OpenStax Anatomy/Physiology', 'PubMed / MedlinePlus', 'Docs / Slides'],
        whatYouWillLearn: [
          `How doctors in ${spec.title} connect anatomy/physiology clues to diagnostic reasoning.`,
          'Why structured checklists prevent missed red flags.'
        ],
        whatYouCanDemonstrate: `Clear pre-medical / MBBS-readiness case reasoning notebook for ${spec.title}.`
      },
      {
        id: `${spec.id}-proj-2`,
        title: `Patient-Friendly Guide & Public Health Literacy Brief (${spec.title})`,
        level: 'Intermediate',
        purpose: 'Practice translating complex medical procedures or chronic conditions into accurate, calm patient guidance.',
        skillsRequired: ['Health Literacy Communication', 'Evidence Verification', 'AETCOM Empathy'],
        instructions: `Using verified public health guidelines (ICMR / WHO / NIH MedlinePlus), create a 2-page plain-language patient guide on a major condition treated in ${spec.title}.`,
        stepsToComplete: [
          'Verify all facts from ICMR, WHO, or NIH MedlinePlus (never unverified blogs).',
          'Explain symptoms, standard diagnostic tests, prevention habits, and urgent red flags in everyday English.',
          'Include a short Q&A answering 3 common patient myths.'
        ],
        toolsRequired: ['WHO / ICMR / MedlinePlus', 'Canva / Google Docs'],
        whatYouWillLearn: ['Communicating medical concepts accurately without frightening or confusing patients.'],
        whatYouCanDemonstrate: 'Patient communication & health-literacy portfolio artifact.'
      }
    ]
  };
}

const MEDICAL_SPECS: MedicalSpecialtySpec[] = [
  {
    id: 'general-medicine',
    title: 'General Medicine',
    tagline: 'Diagnose and manage complex adult illnesses across heart, lung, metabolic, and infectious systems without surgery.',
    pgPath: 'MD',
    qualificationRoute: 'NEET-PG / INI-CET -> MD General Medicine / DNB General Medicine (3 Years)',
    requiresSuperSpecialty: false,
    whatIsIt: 'General Medicine (Internal Medicine) is the foundational non-surgical adult medical specialty focused on diagnosing, treating, and coordinating care for multi-system diseases.',
    whatProfessionalsDo: 'Consultant Physicians evaluate undifferentiated fevers, diabetes, hypertension, infections, autoimmune disorders, and multi-organ ICU admissions.',
    dailyResponsibilities: ['Lead morning inpatient ward and ICU rounds', 'Run high-volume outpatient clinics for chronic and acute adult illnesses', 'Interpret blood panels, ECGs, ABGs, and imaging together', 'Coordinate referrals with surgical or super-specialty teams', 'Counsel patients on long-term medication adherence and lifestyle control'],
    whereTheyWork: ['Multi-Specialty & Tertiary Hospitals', 'Government District & Medical College Hospitals', 'Polyclinics & Diagnostic Centers'],
    careerOpportunities: ['Consultant Physician (MD/DNB)', 'DM Super-Specialist (Cardiology, Neurology, Nephrology, etc.)', 'Medical College Faculty', 'ICU / Critical Care Lead'],
    thingsToUnderstand: ['Requires wide knowledge across almost every organ system rather than one narrow procedure.', 'High OPD patient volume and frequent night/ICU calls during residency demand stamina.', 'Forms the base degree for most medical DM super-specialties in India.'],
    coreClinicalSkillTitle: 'Systematic Adult History Taking, Vitals & Red-Flag Triage',
    coreClinicalAbout: 'Collecting a focused medical history (HPI, comorbidities, drug allergies) and interpreting vital signs (BP, HR, SpO2, respiratory rate) systematically.',
    coreClinicalWhy: 'In Internal Medicine, 70%+ of diagnostic direction comes from listening carefully and examining logically before ordering expensive tests.',
    coreClinicalWhere: 'Every outpatient visit, emergency admission, and morning ward round.',
    coreClinicalWhatToLearn: ['SOCRATES pain & symptom framework', 'ABCDE acute deterioration check', 'General physical & systemic exam flow (CVS, RS, CNS, Abdomen)'],
    coreClinicalGuidance: [
      { heading: '1. History Before Lab Panels', explanation: 'Organize chief complaints chronologically, ask associated negative symptoms to rule out dangerous mimics, and review current prescriptions carefully.', keyConcepts: ['Chronological HPI', 'Red-flag screening', 'Medication reconciliation'] },
      { heading: '2. Interpreting Basic Labs Together', explanation: 'Never read a single lab number in isolation—correlate CBC, creatinine, electrolytes, LFT, and ECG with how the patient actually looks.', keyConcepts: ['Clinical correlation', 'ABG basics', 'Differential diagnosis'] }
    ],
    coreClinicalActivity: { title: 'Differential Diagnosis Reasoning Map (Fever or Chest Discomfort)', steps: ['Pick an adult symptom like persistent cough or fever.', 'List 4 possible organ-system causes and note 2 history questions that distinguish them.'], outcome: 'Structured clinical reasoning mindset.' },
    specialtySkillTitle: 'Multi-System Management, Chronic Care & Rational Diagnostics',
    specialtySkillAbout: 'Managing overlapping conditions (e.g., diabetes + kidney disease + hypertension) safely while avoiding unnecessary polypharmacy.',
    specialtySkillWhy: 'Real adult patients rarely have just one textbook disease at a time.',
    specialtySkillWhere: 'Chronic OPD follow-ups, medical wards, and acute care units.',
    specialtyWhatToLearn: ['Rational antibiotic stewardship', 'Chronic diabetes/hypertension titration principles', 'Reading 12-lead ECG & chest X-ray red flags'],
    specialtyGuidance: [
      { heading: '1. Managing Comorbidities Safely', explanation: 'Check renal/liver function before dosing medications and watch closely for drug-drug interactions in elderly patients.', keyConcepts: ['Polypharmacy review', 'Renal dose adjustments', 'Antimicrobial stewardship'] }
    ],
    specialtyActivity: { title: 'Build a Chronic Care Checklist (Hypertension + Diabetes)', steps: ['List key annual screening checks (eye, kidney, foot, lipids) recommended in standard public guidelines.', 'Organize them into a 1-page follow-up tracker.'], outcome: 'Preventive chronic-care checklist.' },
    toolsAndDiagnostics: ['12-Lead ECG & Pulse Oximetry', 'Point-of-Care Glucometer & ABG Analyzers', 'EHR / Hospital Clinical Systems', 'Chest X-Ray & Lab Panels'],
    jobDescriptionSkills: ['Adult Multi-System Diagnosis', 'Inpatient & ICU Management', 'Chronic Disease Titration', 'Rational Prescribing', 'Family Counseling'],
    projectTitle: 'Multi-System Differential Reasoning Case Study (Educational)',
    projectPurpose: 'Understand how Internal Medicine doctors connect symptoms across organs to narrow down possibilities.',
    projectSteps: ['Select a common symptom (fatigue or shortness of breath) using OpenStax/MedlinePlus.', 'Map 4 organ systems (Heart, Lungs, Blood/Endocrine, Kidney) and list what clues point toward each.']
  },
  {
    id: 'general-surgery',
    title: 'General Surgery',
    tagline: 'Perform abdominal, trauma, endocrine, and soft-tissue surgical operations alongside pre- and post-operative care.',
    pgPath: 'MS',
    qualificationRoute: 'NEET-PG / INI-CET -> MS General Surgery / DNB General Surgery (3 Years)',
    requiresSuperSpecialty: false,
    whatIsIt: 'General Surgery is the core surgical specialty managing conditions requiring operative treatment—especially abdomen/GI tract, hernia, thyroid/breast, trauma, and emergency surgery.',
    whatProfessionalsDo: 'Surgeons evaluate whether a patient needs surgery or conservative care, perform open and laparoscopic operations, and manage post-operative recovery and complications.',
    dailyResponsibilities: ['Conduct pre-op assessment and surgical ward rounds', 'Perform scheduled and emergency OT procedures (appendectomy, hernia, cholecystectomy, trauma)', 'Monitor surgical drains, wounds, fluid balance, and infection control post-op', 'Run outpatient surgical clinics and follow-up dressings', 'Respond to emergency trauma and acute abdomen calls'],
    whereTheyWork: ['Tertiary & District Hospitals', 'Trauma & Emergency Surgical Centers', 'Medical Colleges & Teaching Hospitals'],
    careerOpportunities: ['Consultant General / Laparoscopic Surgeon', 'MCh Super-Specialist (Neurosurgery, GI Surgery, Urology, Plastic, Cardio-Thoracic)', 'Trauma Surgeon', 'Surgical Faculty'],
    thingsToUnderstand: ['Surgical residency involves long standing OT hours, emergency night duties, and high physical/mental stamina.', 'Great surgeons are judged as much by knowing when NOT to operate and managing post-op complications as by hand skill.', 'MS General Surgery is the prerequisite for surgical MCh super-specialties.'],
    coreClinicalSkillTitle: 'Surgical Anatomy, Asepsis & Acute Abdomen Triage',
    coreClinicalAbout: 'Mastering anatomical planes, sterile surgical scrub/asepsis discipline, and recognizing life-threatening surgical emergencies early.',
    coreClinicalWhy: 'Breakdowns in asepsis cause surgical-site infections, and missed acute surgical signs delay life-saving intervention.',
    coreClinicalWhere: 'Operation theatres, emergency trauma bays, and surgical wards.',
    coreClinicalWhatToLearn: ['Surgical hand scrub, gowning, and sterile field rules', 'Evaluating acute abdomen vs non-surgical pain', 'Basic suturing, knot tying, and wound healing biology'],
    coreClinicalGuidance: [
      { heading: '1. Sterile Field & Pre-Op Safety Checklist', explanation: 'WHO Surgical Safety Checklists (Sign In, Time Out, Sign Out) prevent wrong-site errors, missed allergies, and retained instruments.', keyConcepts: ['WHO Surgical Checklist', 'Aseptic technique', 'Wound healing phases'] }
    ],
    coreClinicalActivity: { title: 'WHO Surgical Safety Checklist Walkthrough', steps: ['Download the official WHO Surgical Safety Checklist.', 'Note what happens before anesthesia, before skin incision, and before leaving the OT, and why each item exists.'], outcome: 'Clear grasp of patient-safety discipline in surgery.' },
    specialtySkillTitle: 'Operative Decision-Making, Laparoscopy & Post-Op Care',
    specialtySkillAbout: 'Balancing conservative vs. operative options, learning minimally invasive laparoscopic principles, and managing post-operative fluid/pain recovery.',
    specialtySkillWhy: 'Safe post-op monitoring catches bleeding, sepsis, or ileus hours before crisis.',
    specialtySkillWhere: 'OT suites, surgical ICUs, and recovery wards.',
    specialtyWhatToLearn: ['Pre-op fitness & anesthesia coordination', 'Open vs laparoscopic trade-offs', 'Post-op monitoring (vitals, urine output, drain output, early mobilization)'],
    specialtyGuidance: [
      { heading: '1. ERAS (Enhanced Recovery After Surgery)', explanation: 'Modern surgery reduces hospital stay via good pre-op nutrition, targeted pain control, early mobilization, and avoiding unnecessary prolonged fasting.', keyConcepts: ['ERAS protocols', 'Fluid balance', 'Complication surveillance'] }
    ],
    specialtyActivity: { title: 'Compare Open vs Laparoscopic Approaches (Educational Table)', steps: ['Research laparoscopic vs open cholecystectomy using MedlinePlus/WHO resources.', 'Compare incision size, recovery time, visibility, and when conversion to open surgery is safer.'], outcome: 'Balanced surgical reasoning table.' },
    toolsAndDiagnostics: ['Laparoscopic Towers & Endoscopes', 'Electrocautery & Surgical Instruments', 'Ultrasound / CT Abdomen', 'WHO Surgical Safety Checklists'],
    jobDescriptionSkills: ['Open & Laparoscopic Surgery', 'Emergency Trauma Triage', 'Pre-Op & Post-Op Management', 'Asepsis & Patient Safety', 'Informed Surgical Consent'],
    projectTitle: 'Surgical Safety & Anatomical Planes Study Brief',
    projectPurpose: 'Understand how surgical teams verify safety and protect healing tissues.',
    projectSteps: ['Review the WHO Surgical Safety Checklist and OpenStax abdominal anatomy.', 'Write a 1-page summary of how anatomical landmarks and checklists reduce surgical risk.']
  },
  {
    id: 'cardiology',
    title: 'Cardiology',
    tagline: 'Prevent, diagnose, and treat heart and vascular diseases through clinical care, imaging, and catheter procedures.',
    pgPath: 'DM',
    qualificationRoute: 'MBBS -> NEET-PG -> MD General Medicine / Pediatrics (3 Yrs) -> NEET-SS -> DM / DrNB Cardiology (3 Yrs)',
    requiresSuperSpecialty: true,
    whatIsIt: 'Cardiology is a super-specialty of Internal Medicine focused on disorders of the heart and blood vessels, including coronary artery disease, heart failure, arrhythmias, and congenital heart defects.',
    whatProfessionalsDo: 'Cardiologists interpret ECGs and echocardiograms, manage acute heart attacks in CCUs, run preventive lipid/BP clinics, and (in interventional cardiology) perform angiograms, angioplasty/stenting, and pacemaker implants.',
    dailyResponsibilities: ['Manage Coronary Care Unit (CCU) patients with acute chest pain or arrhythmias', 'Perform and interpret 2D Echocardiography, TMT stress tests, and Holter monitors', 'Perform coronary angiography or stenting in the Cath Lab (interventional track)', 'Titrate heart-failure, blood-pressure, and anticoagulation therapies in OPD', 'Educate families on cardiac rehabilitation, diet, and smoking cessation'],
    whereTheyWork: ['Cardiac Care Hospitals & Heart Institutes', 'Tertiary Multi-Specialty Cath Labs', 'Medical Colleges & Cardiac Prevention Clinics'],
    careerOpportunities: ['Non-Invasive / Clinical Cardiologist', 'Interventional Cardiologist', 'Cardiac Electrophysiologist', 'Preventive Cardiology & Academic Lead'],
    thingsToUnderstand: ['Cardiology in India is a long super-specialty path: 5.5 yrs MBBS + 3 yrs MD Medicine + 3 yrs DM Cardiology (~11.5 years).', 'Cath lab emergencies (primary angioplasty for STEMI heart attacks) require irregular night/emergency calls.', 'Radiation protection (lead aprons, ALARA safety) is part of daily interventional practice.'],
    coreClinicalSkillTitle: 'Cardiovascular Exam & 12-Lead ECG Fundamentals',
    coreClinicalAbout: 'Understanding cardiac cycle physiology, heart sounds, blood pressure hemodynamics, and systematic 12-lead ECG interpretation.',
    coreClinicalWhy: 'Speedy, accurate ECG reading in emergency rooms saves heart muscle within minutes ("time is muscle").',
    coreClinicalWhere: 'ER chest-pain triage, CCUs, and cardiac OPDs.',
    coreClinicalWhatToLearn: ['Cardiac electrical conduction (SA node -> AV node -> His-Purkinje)', 'Rate, rhythm, axis, P-QRS-T waves on a 12-lead ECG', 'Recognizing acute ischemic vs arrhythmia warning patterns'],
    coreClinicalGuidance: [
      { heading: '1. Systematic 6-Step ECG Reading', explanation: 'Never jump straight to ST changes—always check calibration, rate, rhythm regularity, axis, intervals (PR, QRS, QTc), and then ST-T segments across contiguous leads.', keyConcepts: ['Rate & Rhythm', 'PR/QRS/QT intervals', 'Contiguous leads'] }
    ],
    coreClinicalActivity: { title: 'Cardiac Conduction & ECG Wave Mapping', steps: ['Draw or label the heart’s electrical pathway alongside P, QRS, and T waves.', 'Explain in 1 sentence what mechanical event each electrical wave triggers.'], outcome: 'Clear link between heart electricity and blood pumping.' },
    specialtySkillTitle: 'Echocardiography, Risk Prevention & Cath-Lab Principles',
    specialtySkillAbout: 'Combining non-invasive imaging (2D Echo ejection fraction, valves), guideline-directed medical therapy, and coronary intervention concepts.',
    specialtySkillWhy: 'Modern cardiology pairs timely cath-lab procedures with lifelong preventive medication.',
    specialtySkillWhere: 'Echo labs, CCUs, and cardiac catheterization suites.',
    specialtyWhatToLearn: ['Ejection fraction (EF) & valve flow concepts on Echo', 'Primary vs secondary cardiovascular prevention', 'Basics of coronary angiography and stenting indications'],
    specialtyGuidance: [
      { heading: '1. Prevention + Intervention Partnership', explanation: 'A stent opens one blocked segment, while statins, BP control, diabetes control, and cardiac rehab protect every remaining vessel long-term.', keyConcepts: ['Ejection fraction', 'GDMT heart failure care', 'Cardiac rehabilitation'] }
    ],
    specialtyActivity: { title: 'Cardiovascular Risk Factors & Prevention Guide', steps: ['Review WHO/ICMR cardiovascular prevention guidance.', 'List modifiable vs non-modifiable risk factors and why lifestyle + medicine work together.'], outcome: 'Evidence-based cardiac prevention brief.' },
    toolsAndDiagnostics: ['12-Lead ECG & Holter Monitors', '2D/Doppler Echocardiography', 'TMT Stress Testing', 'Cath Lab Angiography Suites'],
    jobDescriptionSkills: ['Acute Cardiac / CCU Care', 'ECG & Echocardiography Interpretation', 'Heart Failure & Hypertension Management', 'Cath-Lab / Interventional Assistance', 'Preventive Cardiology'],
    projectTitle: 'Heart Electrical Pathway & Risk Prevention Educational Model',
    projectPurpose: 'Connect cardiac physiology to how cardiologists read ECGs and prevent heart disease.',
    projectSteps: ['Map the 4 chambers, 4 valves, and conduction nodes using OpenStax Physiology.', 'Write a short plain-English explanation of coronary blockage vs electrical arrhythmia.']
  },
  {
    id: 'neurology',
    title: 'Neurology',
    tagline: 'Diagnose and treat disorders of the brain, spinal cord, nerves, and muscles using non-surgical clinical precision.',
    pgPath: 'DM',
    qualificationRoute: 'MBBS -> NEET-PG -> MD General Medicine / Pediatrics (3 Yrs) -> NEET-SS -> DM / DrNB Neurology (3 Yrs)',
    requiresSuperSpecialty: true,
    whatIsIt: 'Neurology is the medical (non-surgical) super-specialty focused on stroke, epilepsy, headaches, Parkinson’s disease, neuropathies, multiple sclerosis, and dementias.',
    whatProfessionalsDo: 'Neurologists localize lesions precisely along the nervous system through detailed neurological exams, interpret brain/spine MRIs, EEGs, and NCS/EMG tests, and manage acute stroke thrombolysis.',
    dailyResponsibilities: ['Evaluate acute stroke patients within the critical "golden window"', 'Perform systematic cranial nerve, motor, sensory, cerebellar, and gait exams', 'Interpret EEGs (epilepsy), Nerve Conduction Studies (NCS), and Brain MRIs', 'Manage chronic epilepsy, migraine, movement disorders, and neuro-rehab plans', 'Collaborate with neurosurgeons, physiotherapists, and speech therapists'],
    whereTheyWork: ['Neuro-Specialty & Stroke Centers', 'Tertiary Multi-Specialty Hospitals', 'Academic Medical Colleges'],
    careerOpportunities: ['Consultant Neurologist', 'Stroke & Neuro-Intervention Specialist', 'Epilepsy / Movement Disorder Specialist', 'Academic Neuroscience Researcher'],
    thingsToUnderstand: ['Requires 11.5+ years total education in India (MBBS -> MD Medicine/Pediatrics -> DM Neurology).', 'Neurological localization feels like detective work—patience in detailed physical exams is essential.', 'Acute stroke shifts demand rapid emergency readiness ("time is brain").'],
    coreClinicalSkillTitle: 'Neuroanatomy Localization & Neurological Examination',
    coreClinicalAbout: 'Mapping symptoms (weakness, numbness, double vision, balance loss) to exact locations in the brain, brainstem, spinal cord, or peripheral nerves.',
    coreClinicalWhy: 'In neurology, knowing WHERE the lesion is ("localization") narrows down WHAT caused it before imaging is even ordered.',
    coreClinicalWhere: 'Stroke ER bays, neurology wards, and outpatient clinics.',
    coreClinicalWhatToLearn: ['Upper vs Lower Motor Neuron (UMN vs LMN) signs', '12 Cranial Nerves screening basics', 'Stroke warning signs (BE-FAST)'],
    coreClinicalGuidance: [
      { heading: '1. Localization Before Imaging', explanation: 'Ask two questions first: Where in the nervous system is the problem (cortex, brainstem, spine, nerve, muscle), and how fast did it start (sudden = vascular/stroke vs gradual = degenerative)?', keyConcepts: ['UMN vs LMN', 'Time-course clue', 'BE-FAST stroke check'] }
    ],
    coreClinicalActivity: { title: 'BE-FAST Stroke Recognition & Localization Chart', steps: ['Study the BE-FAST acronym (Balance, Eyes, Face, Arm, Speech, Time).', 'Explain why sudden onset calls for emergency CT/stroke-unit evaluation immediately.'], outcome: 'Acute stroke literacy chart.' },
    specialtySkillTitle: 'Neurodiagnostics (EEG, NCS/EMG, MRI) & Chronic Neuro Care',
    specialtySkillAbout: 'Combining brain electrical recordings (EEG), nerve conduction tests, and MRI patterns to tailor epilepsy, stroke, and movement-disorder care.',
    specialtySkillWhy: 'Accurate seizure classification and stroke subtype identification completely change medication choice.',
    specialtySkillWhere: 'Neurophysiology labs, stroke units, and neurology OPDs.',
    specialtyWhatToLearn: ['What EEG measures vs MRI vs Nerve Conduction Study (NCS)', 'Emergency vs outpatient seizure management principles', 'Long-term neuro-rehabilitation teamwork'],
    specialtyGuidance: [
      { heading: '1. Matching Test to Question', explanation: 'MRI shows brain structure; EEG records electrical seizure activity; NCS/EMG tests peripheral nerve and muscle signaling.', keyConcepts: ['MRI structure', 'EEG electricity', 'NCS/EMG nerve speed'] }
    ],
    specialtyActivity: { title: 'Neurodiagnostic Comparison Matrix', steps: ['Create a 3-row table comparing Brain MRI, EEG, and NCS/EMG.', 'Include what each measures and 1 condition it helps evaluate.'], outcome: 'Clean diagnostic comparison guide.' },
    toolsAndDiagnostics: ['Brain/Spine MRI & CT Angiography', 'EEG (Electroencephalography)', 'NCS / EMG Machines', 'NIH Stroke Scale (NIHSS)'],
    jobDescriptionSkills: ['Neurological Localization', 'Acute Stroke Management', 'EEG & NCS Interpretation', 'Epilepsy & Movement Disorders', 'Neuro-Rehab Coordination'],
    projectTitle: 'Nervous System Localization & Stroke Awareness Guide',
    projectPurpose: 'Understand how neurologists connect symptoms to pathways and why stroke response speed matters.',
    projectSteps: ['Map central vs peripheral nervous system roles from OpenStax.', 'Write a 1-page public guide on recognizing BE-FAST stroke signs without delay.']
  },
  {
    id: 'neurosurgery',
    title: 'Neurosurgery',
    tagline: 'Perform delicate surgical interventions on the brain, spine, and peripheral nerves for trauma, tumors, and vascular lesions.',
    pgPath: 'MCh',
    qualificationRoute: 'MBBS -> NEET-PG -> MS General Surgery (3 Yrs) -> NEET-SS -> MCh Neurosurgery (3 Yrs) [or direct 6-Yr MCh via INI-CET/NEET-SS where offered]',
    requiresSuperSpecialty: true,
    whatIsIt: 'Neurosurgery is a surgical super-specialty dedicated to operative treatment of brain tumors, head/spine trauma, aneurysms, spinal disc compression, and congenital neural defects.',
    whatProfessionalsDo: 'Neurosurgeons evaluate neuro-imaging alongside neurological deficits, perform microsurgical and endoscopic brain/spine procedures, manage Neuro-ICUs, and lead emergency head-injury trauma care.',
    dailyResponsibilities: ['Perform microsurgical craniotomies, spine decompressions, or neuro-endoscopy', 'Manage emergency head trauma and intracranial pressure in Neuro-ICU', 'Plan surgical trajectories using 3D MRI/CT neuronavigation', 'Counsel families transparently on surgical benefits and neurological risks', 'Coordinate rehab with neurologists and physiotherapists'],
    whereTheyWork: ['Neuroscience & Trauma Institutes', 'Tertiary Corporate & Govt Medical College Hospitals', 'Specialized Spine Centers'],
    careerOpportunities: ['Consultant Neurosurgeon', 'Spine / Cerebrovascular / Pediatric Neurosurgeon', 'Neuro-Oncology Surgical Lead', 'Academic Professor of Neurosurgery'],
    thingsToUnderstand: ['One of the longest, most physically demanding surgical paths (6–11.5 years after 12th depending on 6-yr vs post-MS route).', 'Demands extreme hand steadiness, microsurgical patience, and emotional resilience in critical trauma.', 'High medico-legal responsibility requires meticulous informed consent.'],
    coreClinicalSkillTitle: 'Neuro-Trauma Assessment (GCS) & 3D Neuroanatomy',
    coreClinicalAbout: 'Assessing consciousness rapidly using the Glasgow Coma Scale (GCS), pupillary reflexes, and visualizing 3D skull/brain/spine anatomy.',
    coreClinicalWhy: 'In head trauma and spinal compression, rapid GCS tracking and anatomical precision prevent irreversible brain herniation or paralysis.',
    coreClinicalWhere: 'Emergency trauma bays, Neuro-ICUs, and surgical planning rooms.',
    coreClinicalWhatToLearn: ['Glasgow Coma Scale (Eye, Verbal, Motor)', 'Cranial nerves, brainstem & spinal tract spatial relationships', 'Recognizing raised intracranial pressure warning signs'],
    coreClinicalGuidance: [
      { heading: '1. GCS & Pupil Checks First', explanation: 'Before complex imaging, trauma teams document Eye-Verbal-Motor GCS scores and pupil symmetry every hour to detect swelling early.', keyConcepts: ['Glasgow Coma Scale', 'Pupillary light reflex', 'Intracranial pressure'] }
    ],
    coreClinicalActivity: { title: 'Glasgow Coma Scale (GCS) & Spine Anatomy Breakdown', steps: ['Review the 3 components of GCS (E4 V5 M6) using standard public medical resources.', 'Label cervical, thoracic, lumbar, and sacral spine segments and their protective role.'], outcome: 'Clear foundational neuro-trauma summary.' },
    specialtySkillTitle: 'Microsurgery Principles, Neuronavigation & Neuro-ICU Care',
    specialtySkillAbout: 'Understanding operative microscopes, minimally invasive endoscopic approaches, neuronavigation imaging, and post-craniotomy ICU care.',
    specialtySkillWhy: 'Millimeters separate eloquent speech/motor cortex from removable tumor or clot.',
    specialtySkillWhere: 'Neuro-OTs and dedicated Neuro-ICUs.',
    specialtyWhatToLearn: ['Concepts of microsurgery and neuronavigation', 'Spine stability vs decompression principles', 'Post-op Neuro-ICU monitoring and infection prevention'],
    specialtyGuidance: [
      { heading: '1. Precision Planning Before Incision', explanation: 'Modern neurosurgeons combine functional MRI, tractography, and neuronavigation to map safe corridors before entering the operating room.', keyConcepts: ['Neuronavigation', 'Eloquent cortex mapping', 'Neuro-ICU vigilance'] }
    ],
    specialtyActivity: { title: 'Compare Neurologist vs Neurosurgeon Roles', steps: ['List 4 conditions each primarily treats and 2 conditions (like stroke or epilepsy) where both collaborate closely.'], outcome: 'Clear career differentiation between Neurology and Neurosurgery.' },
    toolsAndDiagnostics: ['Operative Microscopes & Neuro-Endoscopes', 'Neuronavigation Systems', '3D Brain/Spine CT & MRI', 'ICP Monitors & Neuro-ICU Ventilators'],
    jobDescriptionSkills: ['Cranial & Spine Microsurgery', 'Emergency Neuro-Trauma Care', 'Neuro-ICU Management', '3D Neuro-Imaging Planning', 'High-Risk Informed Consent'],
    projectTitle: 'Brain & Spine Protective Anatomy & Trauma Triage Brief',
    projectPurpose: 'Understand how neurosurgeons evaluate head/spine emergencies and plan safe surgical corridors.',
    projectSteps: ['Diagram the meninges, CSF flow, and spinal regions from OpenStax.', 'Summarize why GCS changes trigger urgent neurosurgical review.']
  },
  {
    id: 'dermatology',
    title: 'Dermatology',
    tagline: 'Diagnose and treat disorders of the skin, hair, nails, and mucous membranes through visual pattern mastery and clinical procedures.',
    pgPath: 'MD',
    qualificationRoute: 'MBBS -> NEET-PG / INI-CET -> MD Dermatology, Venereology & Leprosy (DVL) / DNB (3 Years)',
    requiresSuperSpecialty: false,
    whatIsIt: 'Dermatology (DVL in India) focuses on medical, pediatric, autoimmune, infectious, and procedural care of skin, hair, nails, and sexually transmitted infections.',
    whatProfessionalsDo: 'Dermatologists examine skin lesions with dermoscopes, perform skin biopsies, manage chronic conditions like psoriasis and eczema, and perform safe dermatologic/laser procedures.',
    dailyResponsibilities: ['Run busy outpatient dermatology clinics inspecting rashes, pigmentation, hair, and nail issues', 'Use dermoscopy and KOH/skin scrapings or order skin biopsies for accurate diagnosis', 'Manage systemic biologics/immunosuppressants for autoimmune skin disorders', 'Perform minor procedures (cryotherapy, electrocautery, biopsies, laser/procedural dermatology)', 'Counsel patients on realistic timelines, sun protection, and avoiding harmful OTC steroid creams'],
    whereTheyWork: ['Multi-Specialty & Medical College Hospitals', 'Dedicated Dermatology Clinics', 'Dermatopathology & Clinical Trials'],
    careerOpportunities: ['Consultant Dermatologist (MD DVL)', 'Pediatric Dermatologist / Dermatopathologist', 'Procedural & Laser Dermatologist', 'Medical College Faculty'],
    thingsToUnderstand: ['MD DVL is among the highest-cutoff NEET-PG branches in India due to balanced lifestyle and high outpatient demand.', 'True dermatology is deep internal medicine visible on the skin—not merely cosmetic facials.', 'Combating steroid-cream misuse and misinformation requires strong patient education.'],
    coreClinicalSkillTitle: 'Visual Morphology & Systemic Skin Clues',
    coreClinicalAbout: 'Describing skin lesions accurately (macule, papule, plaque, vesicle, scale) and spotting when skin rashes reflect internal organ disease.',
    coreClinicalWhy: 'Accurate lesion terminology prevents misdiagnosing fungal infections, autoimmune lupus, or drug reactions.',
    coreClinicalWhere: 'Dermatology OPDs, inpatient consults, and primary care clinics.',
    coreClinicalWhatToLearn: ['Primary vs secondary skin lesions', 'Skin layers (epidermis, dermis, subcutis) and barrier function', 'Why irrational OTC topical steroids worsen fungal infections'],
    coreClinicalGuidance: [
      { heading: '1. Morphology Before Guessing a Name', explanation: 'Describe color, border, shape, scale, and distribution (sun-exposed vs flexural) first—pattern matching becomes reliable instead of random guessing.', keyConcepts: ['Primary lesion terms', 'Distribution clues', 'Skin barrier science'] }
    ],
    coreClinicalActivity: { title: 'Skin Layer & Lesion Morphology Reference Sheet', steps: ['Label epidermis, dermis, and subcutis functions.', 'Define 6 basic dermatology terms (macule, papule, plaque, vesicle, pustule, scale) in simple English.'], outcome: 'Clean dermatology visual vocabulary sheet.' },
    specialtySkillTitle: 'Dermoscopy, Biopsy Correlation & Evidence-Based Therapeutics',
    specialtySkillAbout: 'Using magnified dermoscopy, pathology correlation, and targeted topical/systemic regimens safely.',
    specialtySkillWhy: 'Distinguishing benign moles from melanoma or inflammatory rashes from infections requires microscopic and dermoscopic correlation.',
    specialtySkillWhere: 'Dermatology clinics, pathology labs, and procedural suites.',
    specialtyWhatToLearn: ['Role of skin biopsy & KOH mount in confirming diagnosis', 'Sunscreen UV protection science & chronic disease maintenance', 'Ethical boundaries in cosmetic vs medical dermatology'],
    specialtyGuidance: [
      { heading: '1. Evidence Over Commercial Trends', explanation: 'Ground every skincare or procedural recommendation in peer-reviewed safety, realistic expectations, and skin-type suitability.', keyConcepts: ['Clinicopathologic correlation', 'Photoprotection', 'Ethical counseling'] }
    ],
    specialtyActivity: { title: 'Myth-Busting Skin Health Brief (Steroid Creams & Sun Protection)', steps: ['Research WHO/ICMR or dermatology society advisories on topical steroid misuse.', 'Draft a 1-page patient alert explaining why prescription creams require medical diagnosis.'], outcome: 'Public skin-safety awareness brief.' },
    toolsAndDiagnostics: ['Dermoscopes & Wood’s Lamp', 'Skin Punch Biopsy Kits', 'KOH Microscopy', 'Cryotherapy & Medical Lasers'],
    jobDescriptionSkills: ['Clinical Skin/Hair/Nail Diagnosis', 'Dermoscopy & Biopsy Planning', 'Chronic Inflammatory Skin Care', 'Minor Dermatologic Procedures', 'Patient Myth Counseling'],
    projectTitle: 'Skin Barrier Anatomy & Safe Dermatology Literacy Guide',
    projectPurpose: 'Connect skin biology to accurate visual diagnosis and safe public skin health practices.',
    projectSteps: ['Diagram skin layers and protective barrier roles.', 'Create a plain-language guide explaining why self-medicating rashes delays accurate care.']
  },
  {
    id: 'pediatrics',
    title: 'Pediatrics',
    tagline: 'Care for infants, children, and adolescents across growth, immunization, acute illness, and NICU/PICU care.',
    pgPath: 'MD',
    qualificationRoute: 'MBBS -> NEET-PG / INI-CET -> MD Pediatrics / DNB Pediatrics (3 Years) [Optional DM Neonatology / Pediatric super-specialties via NEET-SS]',
    requiresSuperSpecialty: false,
    whatIsIt: 'Pediatrics is the medical specialty devoted to the physical, developmental, and preventive healthcare of newborns, infants, children, and adolescents.',
    whatProfessionalsDo: 'Pediatricians monitor growth and developmental milestones, manage childhood vaccinations, treat acute pediatric infections and NICU newborns, and guide parents gently through recovery.',
    dailyResponsibilities: ['Examine newborns in delivery rooms and Neonatology (NICU) units', 'Track growth percentiles, nutrition, and developmental milestones in OPD', 'Calculate weight-based pediatric drug doses and IV fluids accurately', 'Administer and counsel families on national immunization schedules', 'Manage acute pediatric emergencies (dehydration, asthma, febrile seizures) in PICU'],
    whereTheyWork: ['Children’s Hospitals & Multi-Specialty NICU/PICUs', 'District Hospitals & Medical Colleges', 'Dedicated Pediatric Clinics & Public Health Programs'],
    careerOpportunities: ['Consultant Pediatrician (MD/DNB)', 'Neonatologist (DM Neonatology)', 'Pediatric Cardiologist / Neurologist / Intensivist', 'Child Health & Immunization Policy Specialist'],
    thingsToUnderstand: ['Children are NOT small adults—vital sign ranges, fluid needs, and drug doses change sharply by age and weight.', 'You communicate with both the child (reducing fear) and anxious parents.', 'NICU and pediatric emergency rotations involve intense night calls and high emotional responsibility.'],
    coreClinicalSkillTitle: 'Growth Charts, Milestones & Pediatric Vital Norms',
    coreClinicalAbout: 'Interpreting WHO growth charts (weight-for-age, height-for-age), age-specific vital signs, and developmental milestones.',
    coreClinicalWhy: 'Spotting growth faltering, dehydration, or developmental delay early can transform a child’s lifelong health.',
    coreClinicalWhere: 'Well-baby immunization clinics, pediatric wards, and NICUs.',
    coreClinicalWhatToLearn: ['Age-wise normal heart rate and respiratory rate shifts', 'Gross motor, fine motor, speech, and social milestones', 'ORS & dehydration assessment principles'],
    coreClinicalGuidance: [
      { heading: '1. Weight-Based Precision & Hydration Safety', explanation: 'Every pediatric medication dose is calculated per kilogram of body weight—double-checking decimal math is a daily non-negotiable habit.', keyConcepts: ['mg/kg dosing safety', 'WHO growth curves', 'Dehydration signs'] }
    ],
    coreClinicalActivity: { title: 'Child Milestone & Immunization Timeline Organizer', steps: ['Review the official Indian Universal Immunization Programme (UIP) & WHO milestone chart.', 'Organize key checkpoints from birth to 5 years in a clear parent-friendly table.'], outcome: 'Accurate pediatric preventive care chart.' },
    specialtySkillTitle: 'Neonatal Care (NICU), Acute Triage & Parent Counseling',
    specialtySkillAbout: 'Stabilizing newborns, recognizing pediatric respiratory distress or sepsis early, and guiding worried families calmly.',
    specialtySkillWhy: 'Children compensate until late and then deteriorate fast—early recognition in the Pediatric Assessment Triangle is crucial.',
    specialtySkillWhere: 'NICU, PICU, delivery rooms, and pediatric emergency.',
    specialtyWhatToLearn: ['Pediatric Assessment Triangle (Appearance, Breathing, Circulation)', 'Newborn resuscitation & breastfeeding support principles', 'Communicating calmly with anxious parents'],
    specialtyGuidance: [
      { heading: '1. Look Before Touching', explanation: 'In pediatrics, observe appearance, breathing effort, and skin color across the room before a crying exam changes the child’s vitals.', keyConcepts: ['Pediatric Assessment Triangle', 'NICU thermoregulation', 'Parent reassurance'] }
    ],
    specialtyActivity: { title: 'Pediatric Assessment Triangle Summary Card', steps: ['Summarize the 3 arms of the Pediatric Assessment Triangle (Appearance, Work of Breathing, Circulation).', 'Note 2 warning signs under each arm.'], outcome: 'Quick visual triage reference.' },
    toolsAndDiagnostics: ['WHO Growth Charts', 'NICU Incubators & Phototherapy', 'Pediatric Pulse Oximeters & Nebulizers', 'Weight-Based Dosing Calculators'],
    jobDescriptionSkills: ['Newborn & NICU Care', 'Growth & Immunization Tracking', 'Weight-Based Prescribing', 'Acute Pediatric Emergency Care', 'Empathetic Parent Counseling'],
    projectTitle: 'Childhood Immunization & Milestone Literacy Guide',
    projectPurpose: 'Understand preventive child health and why accurate milestone & vaccine tracking matters.',
    projectSteps: ['Use MoHFW UIP and WHO child-growth materials to build a birth-to-5-years parent literacy sheet.', 'Include 3 signs that warrant urgent pediatric evaluation.']
  },
  {
    id: 'orthopedics',
    title: 'Orthopedics',
    tagline: 'Restore bone, joint, ligament, and spine mobility through trauma surgery, arthroscopy, joint replacement, and rehab.',
    pgPath: 'MS',
    qualificationRoute: 'MBBS -> NEET-PG / INI-CET -> MS Orthopedics / DNB Orthopedics (3 Years) [Optional Fellowships in Joint Replacement / Spine / Sports]',
    requiresSuperSpecialty: false,
    whatIsIt: 'Orthopedics is the surgical specialty caring for the musculoskeletal system—bones, joints, ligaments, tendons, muscles, and spine injuries or degeneration.',
    whatProfessionalsDo: 'Orthopedic surgeons treat fractures and road-traffic trauma, perform joint replacements and arthroscopic ligament repairs, manage osteoarthritis and back pain, and coordinate physiotherapy.',
    dailyResponsibilities: ['Evaluate fracture X-rays/MRIs and apply casts, splints, or traction', 'Perform trauma fixation surgeries (plates, nails), arthroscopies, or joint replacements', 'Manage orthopedic emergency trauma admissions', 'Run outpatient clinics for joint pain, sports injuries, and pediatric deformities', 'Design post-op physiotherapy and weight-bearing rehab plans'],
    whereTheyWork: ['Trauma & Multi-Specialty Hospitals', 'Sports Medicine & Joint Replacement Centers', 'Medical Colleges & Rehab Institutes'],
    careerOpportunities: ['Consultant Orthopedic & Trauma Surgeon', 'Joint Replacement (Arthroplasty) Specialist', 'Sports Injury & Arthroscopy Surgeon', 'Spine Surgeon'],
    thingsToUnderstand: ['Orthopedic trauma care demands strong physical endurance in OT and emergency night calls.', 'Imaging (X-rays, CT, MRI) and mechanical biomechanics thinking are central daily tools.', 'Surgery only succeeds when paired with disciplined patient physiotherapy afterward.'],
    coreClinicalSkillTitle: 'Musculoskeletal Anatomy, Trauma ATLS & Fracture X-Ray Basics',
    coreClinicalAbout: 'Reading limb/joint anatomy, neurovascular checks distal to fractures, and basic AP/Lateral X-ray interpretation.',
    coreClinicalWhy: 'Missing a nerve or blood-vessel injury alongside a bone fracture can threaten the entire limb.',
    coreClinicalWhere: 'Emergency trauma rooms, plaster rooms, and orthopedic OPDs.',
    coreClinicalWhatToLearn: ['Major bones, joints, and peripheral nerve/pulse checks', 'Open vs closed fractures & compartment syndrome red flags', 'Why two X-ray views (AP + Lateral) are always needed'],
    coreClinicalGuidance: [
      { heading: '1. Check Pulses & Nerves Every Time', explanation: 'Before and after splinting any limb injury, document distal pulse, capillary refill, sensation, and finger/toe movement.', keyConcepts: ['Distal neurovascular check', 'AP & Lateral X-rays', 'Compartment syndrome'] }
    ],
    coreClinicalActivity: { title: 'Joint & Fracture Safety Checklist', steps: ['Review major upper and lower limb bones/joints via OpenStax.', 'Explain why two perpendicular X-ray views and nerve/pulse checks prevent missed injuries.'], outcome: 'Foundational orthopedic assessment notes.' },
    specialtySkillTitle: 'Fracture Fixation Principles, Arthroscopy & Rehab Integration',
    specialtySkillAbout: 'Choosing between non-operative casting vs internal fixation, arthroscopic sports repair, and progressive weight-bearing rehabilitation.',
    specialtySkillWhy: 'Over-operating simple fractures adds surgical risk; under-treating unstable joints causes lifelong stiffness.',
    specialtySkillWhere: 'Orthopedic OTs, sports clinics, and physiotherapy coordination meetings.',
    specialtyWhatToLearn: ['Principles of bone healing & AO fracture stability', 'Non-surgical conservative management vs arthroplasty/arthroscopy', 'Partnering with physiotherapists on post-op range of motion'],
    specialtyGuidance: [
      { heading: '1. Biology + Biomechanics Balance', explanation: 'Bone healing needs both mechanical stability and intact blood supply—protecting soft tissue around the fracture speeds recovery.', keyConcepts: ['Soft-tissue preservation', 'Joint preservation', 'Rehab milestones'] }
    ],
    specialtyActivity: { title: 'Conservative vs Surgical Mobility Brief', steps: ['Summarize how rest, targeted physiotherapy, and surgery fit together in knee or back care using verified patient guides.'], outcome: 'Balanced orthopedic literacy brief.' },
    toolsAndDiagnostics: ['Digital X-Ray & C-Arm Fluoroscopy', 'Musculoskeletal MRI & CT', 'Arthroscopy Towers', 'Orthopedic Power Tools & Implants'],
    jobDescriptionSkills: ['Trauma & Fracture Management', 'Arthroscopy / Joint Replacement', 'Musculoskeletal Imaging Reading', 'Plaster & Splinting Craft', 'Post-Op Rehab Planning'],
    projectTitle: 'Musculoskeletal Biomechanics & Injury Prevention Guide',
    projectPurpose: 'Connect bone/ligament anatomy to how orthopedic specialists stabilize injuries and restore movement.',
    projectSteps: ['Map the knee or shoulder joint structures (bones, cartilage, ligaments, tendons).', 'Write a 1-page sports injury prevention and safe warm-up guide.']
  },
  {
    id: 'radiology',
    title: 'Radiology',
    tagline: 'See inside the human body via X-ray, Ultrasound, CT, MRI, and image-guided minimally invasive procedures.',
    pgPath: 'MD',
    qualificationRoute: 'MBBS -> NEET-PG / INI-CET -> MD Radiodiagnosis / DNB Radiodiagnosis (3 Years) [Optional Fellowships in Neuroradiology / Interventional Radiology]',
    requiresSuperSpecialty: false,
    whatIsIt: 'Radiology (Radiodiagnosis) is the medical specialty that uses medical imaging—X-rays, ultrasound, Doppler, CT, and MRI—to detect disease and guide minimally invasive treatments.',
    whatProfessionalsDo: 'Radiologists choose the safest imaging modality for each question, perform diagnostic ultrasounds and biopsies, interpret CT/MRI scans accurately, and consult directly with surgeons and physicians.',
    dailyResponsibilities: ['Perform diagnostic abdominal, obstetric, and Doppler ultrasound scans', 'Interpret hundreds of X-ray, CT, and MRI studies with structured reports', 'Perform ultrasound/CT-guided biopsies, drainages, or vascular interventions', 'Advise clinical teams on optimal imaging protocols and radiation safety (ALARA)', 'Lead multidisciplinary radiology-pathology-clinical case conferences'],
    whereTheyWork: ['Multi-Specialty & Tertiary Hospitals', 'Diagnostic Imaging Centers', 'Teleradiology & Medical Colleges'],
    careerOpportunities: ['Consultant Radiologist (MD/DNB)', 'Interventional Radiologist (DM/Fellowship)', 'Neuroradiologist / Musculoskeletal Radiologist', 'Teleradiology & Medical AI Validation Advisor'],
    thingsToUnderstand: ['One of the top-ranked NEET-PG branches in India; relies heavily on 3D cross-sectional anatomy and pattern recognition.', 'Combines technology and clinical medicine—radiologists spend significant time at high-res reporting workstations and ultrasound rooms.', 'AI tools increasingly assist triage/measurements, while final diagnostic accountability remains with the radiologist.'],
    coreClinicalSkillTitle: 'Cross-Sectional Anatomy & Imaging Physics Basics',
    coreClinicalAbout: 'Recognizing organs across axial, coronal, and sagittal slices and understanding X-ray/CT vs Ultrasound vs MRI physics.',
    coreClinicalWhy: 'Knowing how each modality creates contrast—and which uses ionizing radiation vs sound waves or magnets—protects patients from unnecessary radiation.',
    coreClinicalWhere: 'CT/MRI consoles, ultrasound suites, and ER trauma reads.',
    coreClinicalWhatToLearn: ['Axial, coronal, and sagittal anatomical planes', 'Ionizing (X-ray/CT) vs non-ionizing (Ultrasound/MRI) safety', 'ALARA radiation safety principle'],
    coreClinicalGuidance: [
      { heading: '1. Right Test, First Time', explanation: 'Avoid ordering CT where ultrasound answers the question safely (especially in children and pregnancy), and know when MRI beats CT for soft tissue or brain detail.', keyConcepts: ['ALARA principle', '3D anatomical planes', 'Contrast safety & kidney check'] }
    ],
    coreClinicalActivity: { title: 'Imaging Modality Decision Table', steps: ['Compare X-Ray, Ultrasound, CT, and MRI across energy source, best tissue seen, radiation risk, and 1 common medical use.'], outcome: 'Clear imaging selection reference.' },
    specialtySkillTitle: 'Structured Reporting, Contrast Safety & Image-Guided Procedures',
    specialtySkillAbout: 'Writing clear, actionable radiology reports that answer the clinician’s exact question and assisting image-guided interventions.',
    specialtySkillWhy: 'A vague radiology report delays emergency surgery or causes unnecessary repeat scans.',
    specialtySkillWhere: 'PACS workstations, interventional radiology suites, and tumor boards.',
    specialtyWhatToLearn: ['Structured reporting templates & incidental-finding follow-up', 'Checking kidney function (eGFR) and allergies before contrast scans', 'How AI triage tools are evaluated responsibly in radiology'],
    specialtyGuidance: [
      { heading: '1. Clinical Context Sharpens Every Scan Read', explanation: 'Always check why the clinician ordered the scan and compare with prior old scans before finalizing your impression.', keyConcepts: ['PACS comparison', 'Structured impression', 'Interventional guidance'] }
    ],
    specialtyActivity: { title: 'Structured Observation Exercise', steps: ['Look at a labeled educational chest or skeletal anatomy diagram.', 'Practice describing location, symmetry, and borders cleanly in 4 systematic bullet points.'], outcome: 'Disciplined visual reporting habit.' },
    toolsAndDiagnostics: ['PACS & DICOM Workstations', 'Ultrasound & Color Doppler', 'Multi-Slice CT & MRI Scanners', 'Interventional Fluoroscopy'],
    jobDescriptionSkills: ['CT / MRI / X-Ray Interpretation', 'Diagnostic & Doppler Ultrasound', 'Radiation Safety (ALARA)', 'Structured Clinical Reporting', 'Image-Guided Interventions'],
    projectTitle: 'Medical Imaging Modalities & Radiation Safety Guide',
    projectPurpose: 'Understand how radiologists pick between X-ray, Ultrasound, CT, and MRI safely.',
    projectSteps: ['Create a comparison chart of X-ray, Ultrasound, CT, and MRI.', 'Explain ALARA radiation protection and why ultrasound/MRI avoid ionizing radiation.']
  },
  {
    id: 'anesthesiology',
    title: 'Anesthesiology',
    tagline: 'Keep patients safe, pain-free, and physiologically stable before, during, and after surgery—and lead Critical Care ICUs.',
    pgPath: 'MD',
    qualificationRoute: 'MBBS -> NEET-PG / INI-CET -> MD Anesthesiology / DNB Anesthesiology (3 Years) [Optional DM Critical Care / Cardiac / Neuro Anesthesia]',
    requiresSuperSpecialty: false,
    whatIsIt: 'Anesthesiology is the medical specialty focused on perioperative life support, pain relief during surgery, airway management, regional nerve blocks, and intensive care medicine.',
    whatProfessionalsDo: 'Anesthesiologists evaluate patient surgical fitness (PAC), manage airways and anesthesia during operations while continuously stabilizing blood pressure/breathing, and run Critical Care ICUs and pain clinics.',
    dailyResponsibilities: ['Conduct Pre-Anesthetic Checkups (PAC) assessing heart, lung, and airway risk', 'Perform airway intubation, spinal/epidural blocks, and ultrasound-guided nerve blocks', 'Monitor ECG, oxygen, capnography, blood pressure, and fluid/blood replacement second-by-second in OT', 'Manage post-operative pain and Post-Anesthesia Care Units (PACU)', 'Lead emergency resuscitation (Code Blue) and multi-organ ICU ventilation'],
    whereTheyWork: ['Hospital Operation Theatres & Surgical ICUs', 'Trauma & Emergency Resuscitation Units', 'Chronic Pain & Palliative Care Clinics'],
    careerOpportunities: ['Consultant Anesthesiologist', 'Critical Care Intensivist (DM/IDCCM)', 'Cardiac / Pediatric / Neuro-Anesthesiologist', 'Pain Medicine Specialist'],
    thingsToUnderstand: ['Anesthesiologists are the physiological guardians of the operating room—emergencies require split-second calm and pharmacology mastery.', 'Most work happens inside OTs and ICUs with less public visibility than surgeons, though every major surgery relies on them.', 'Strong gateway into high-demand Critical Care Medicine (ICU).'],
    coreClinicalSkillTitle: 'Airway Physiology, Pharmacology & Cardiorespiratory Monitoring',
    coreClinicalAbout: 'Understanding oxygen delivery, airway anatomy, intravenous/inhaled anesthetic pharmacology, and continuous vital-sign monitoring.',
    coreClinicalWhy: 'In anesthesia and ICU emergencies, protecting the airway and oxygen delivery within minutes prevents brain injury.',
    coreClinicalWhere: 'OT induction rooms, ICUs, and emergency crash-cart teams.',
    coreClinicalWhatToLearn: ['Respiratory gas exchange & pulse oximetry / capnography concepts', 'Airway evaluation & basic life support (BLS/ACLS) sequence', 'Dose-response pharmacology safety checks'],
    coreClinicalGuidance: [
      { heading: '1. Anticipate Crisis Before Induction', explanation: 'Check airway anatomy, fasting status, equipment suction, and backup airway tools BEFORE giving any sedative medication.', keyConcepts: ['Pre-anesthetic checkup', 'Airway readiness', 'Capnography (ETCO2)'] }
    ],
    coreClinicalActivity: { title: 'Pre-Operative Safety & Airway Readiness Summary', steps: ['Review standard CPR/BLS steps and surgical fasting principles via public WHO/AHA materials.', 'List 4 safety checks an anesthesiologist verifies before surgery begins.'], outcome: 'Clear perioperative safety understanding.' },
    specialtySkillTitle: 'Regional Nerve Blocks, ICU Ventilation & Acute Pain Control',
    specialtySkillAbout: 'Using ultrasound to numb targeted nerves safely, managing mechanical ventilators in ICUs, and tailoring multimodal pain relief.',
    specialtySkillWhy: 'Targeted nerve blocks reduce systemic opioid side effects and speed post-surgery breathing and walking.',
    specialtySkillWhere: 'Surgical OTs, recovery rooms, and intensive care units.',
    specialtyWhatToLearn: ['General vs spinal/epidural vs peripheral nerve block concepts', 'Mechanical ventilation goals (protecting lungs)', 'Multimodal post-op pain pathways'],
    specialtyGuidance: [
      { heading: '1. Vigilance Throughout Maintenance & Emergence', explanation: 'Waking a patient safely after surgery requires just as much vigilance as inducing anesthesia—checking temperature, muscle strength, and airway reflexes.', keyConcepts: ['Regional blocks', 'Lung-protective ventilation', 'Safe emergence'] }
    ],
    specialtyActivity: { title: 'Compare Anesthesia Types (General vs Regional vs Local)', steps: ['Create a clean comparison table explaining how General, Spinal/Epidural, and Local anesthesia work and when each is chosen.'], outcome: 'Patient-friendly perioperative guide.' },
    toolsAndDiagnostics: ['Anesthesia Workstations & Ventilators', 'Video Laryngoscopes', 'Point-of-Care Ultrasound (POCUS)', 'Multiparameter & Capnography Monitors'],
    jobDescriptionSkills: ['Airway & Resuscitation Mastery', 'General & Regional Anesthesia', 'ICU & Ventilator Management', 'Pre-Anesthetic Risk Assessment', 'Multimodal Pain Control'],
    projectTitle: 'Perioperative Physiology & Anesthesia Safety Literacy Brief',
    projectPurpose: 'Understand the vital behind-the-scenes role anesthesiologists play in keeping surgery and ICUs safe.',
    projectSteps: ['Study heart-lung oxygen transport using OpenStax.', 'Write a plain-English patient FAQ explaining Pre-Anesthetic Checkups and types of anesthesia.']
  },
  {
    id: 'psychiatry',
    title: 'Psychiatry',
    tagline: 'Treat mental health, mood, psychotic, neurodevelopmental, and addiction disorders with medical & therapeutic science.',
    pgPath: 'MD',
    qualificationRoute: 'MBBS -> NEET-PG / INI-CET -> MD Psychiatry / DNB Psychiatry (3 Years) [Optional DM Child/Addiction/Geriatric Psychiatry]',
    requiresSuperSpecialty: false,
    whatIsIt: 'Psychiatry is the medical specialty focused on diagnosing, treating, and preventing mental, emotional, behavioral, and substance-use disorders using both medication and psychotherapy.',
    whatProfessionalsDo: 'Psychiatrists conduct thorough psychiatric interviews and Mental Status Examinations (MSE), rule out medical mimics (thyroid, B12, neurological causes), prescribe psychiatric medications safely, and collaborate with clinical psychologists.',
    dailyResponsibilities: ['Conduct empathetic, confidential psychiatric evaluations and Mental Status Exams', 'Distinguish primary psychiatric disorders from endocrine, metabolic, or drug causes', 'Monitor psychiatric medications, side effects, and suicide/safety risks', 'Deliver supportive/CBT-informed counseling alongside psychologists', 'Educate families gently to reduce stigma and build treatment support'],
    whereTheyWork: ['Multi-Specialty & Psychiatric Hospitals', 'Medical Colleges & Community Mental Health Programs', 'De-addiction, Child Guidance & Outpatient Clinics'],
    careerOpportunities: ['Consultant Psychiatrist (MD/DNB)', 'Child & Adolescent Psychiatrist', 'Addiction / Consultation-Liaison Psychiatrist', 'Mental Health Policy & Research Lead'],
    thingsToUnderstand: ['Unlike psychologists, psychiatrists are medical doctors (MBBS + MD) who can rule out medical causes and prescribe medication.', 'Emotional boundaries, deep listening without judgment, and patience with slow chronic recovery are vital.', 'Stigma around mental health means family counseling is often half the job.'],
    coreClinicalSkillTitle: 'Empathetic Interviewing & Mental Status Examination (MSE)',
    coreClinicalAbout: 'Building non-judgmental rapport while systematically observing appearance, speech, mood, thought process, perception, insight, and safety.',
    coreClinicalWhy: 'Psychiatry has no single blood test for depression or psychosis—careful listening, collateral history, and MSE precision drive diagnosis.',
    coreClinicalWhere: 'Outpatient mental health clinics, emergency crisis bays, and hospital wards.',
    coreClinicalWhatToLearn: ['Biopsychosocial model (Biology + Psychology + Social environment)', 'Mental Status Examination (MSE) domains', 'Ruling out organic medical causes (thyroid, anemia, infections, substance effects)'],
    coreClinicalGuidance: [
      { heading: '1. Biopsychosocial Formulation', explanation: 'Never reduce a person to a label—understand biological vulnerabilities, psychological stressors/coping habits, and social/family supports together.', keyConcepts: ['Biopsychosocial model', 'MSE structure', 'Active non-judgmental listening'] }
    ],
    coreClinicalActivity: { title: 'Biopsychosocial Factor Mapping Exercise', steps: ['Take a common academic stress or sleep-loss scenario.', 'Separate biological (sleep, caffeine, thyroid), psychological (perfectionism, fear), and social (isolation, pressure) factors cleanly.'], outcome: 'Structured mental-health formulation habit.' },
    specialtySkillTitle: 'Psychopharmacology Safety, Crisis Triage & Integrated Therapy',
    specialtySkillAbout: 'Balancing medication benefits vs side effects, screening suicide/self-harm risk safely, and working with therapists/counselors.',
    specialtySkillWhy: 'Sudden stopping of psychiatric medications or missed safety warning signs can trigger relapse or crisis.',
    specialtySkillWhere: 'Inpatient psychiatry wards, emergency consults, and follow-up clinics.',
    specialtyWhatToLearn: ['Neurotransmitter pathways (serotonin, dopamine, GABA) at a foundational level', 'Safety planning and crisis helplines', 'How medication and psychotherapy complement each other'],
    specialtyGuidance: [
      { heading: '1. Stigma-Free Family Partnership', explanation: 'Explain mental health conditions with the same scientific clarity as diabetes or asthma—helping families support adherence without blame.', keyConcepts: ['Medication adherence', 'Crisis safety plan', 'Psychiatrist vs Psychologist roles'] }
    ],
    specialtyActivity: { title: 'Psychiatrist vs Clinical Psychologist Comparison Guide', steps: ['Compare education, prescribing authority, therapy roles, and how both collaborate in a clinic.'], outcome: 'Clear mental-health career comparison.' },
    toolsAndDiagnostics: ['Structured MSE & Screening Scales (PHQ-9, GAD-7)', 'Organic Workup Labs (TSH, B12, Metabolic Panel)', 'Psychotherapy Frameworks (CBT / Motivational Interviewing)', 'Tele-MANAS / Crisis Support Protocols'],
    jobDescriptionSkills: ['Psychiatric Interview & MSE', 'Psychopharmacology Management', 'Crisis & Risk Assessment', 'Biopsychosocial Care Planning', 'Stigma-Free Family Counseling'],
    projectTitle: 'Mental Health Literacy & Biopsychosocial Awareness Brief',
    projectPurpose: 'Understand evidence-based psychiatry and help replace mental-health stigma with accurate science.',
    projectSteps: ['Use WHO / NIMHANS / Tele-MANAS public resources to summarize the biopsychosocial model.', 'Explain clearly when to seek professional medical evaluation and list official helpline concepts.']
  },
  {
    id: 'obstetrics-gynecology',
    title: 'Obstetrics and Gynecology',
    tagline: 'Support women’s reproductive health, pregnancy care, safe childbirth, and gynecological surgery.',
    pgPath: 'MS',
    qualificationRoute: 'MBBS -> NEET-PG / INI-CET -> MS Obstetrics & Gynecology / DNB OBG (3 Years) [Optional MCh Gynec Oncology / Fellowships in Fetal Medicine / Reproductive Med]',
    requiresSuperSpecialty: false,
    whatIsIt: 'Obstetrics & Gynecology (OBG) combines medical and surgical care of women’s reproductive health—covering antenatal pregnancy care, childbirth (Obstetrics), and reproductive-system disorders/surgeries (Gynecology).',
    whatProfessionalsDo: 'OBG specialists monitor high-risk pregnancies, conduct normal and Cesarean deliveries, manage menstrual/PCOS/menopause conditions, screen for cervical/breast cancers, and perform laparoscopic or open pelvic surgeries.',
    dailyResponsibilities: ['Manage labor rooms, fetal monitoring, normal deliveries, and emergency C-sections', 'Run antenatal pregnancy clinics tracking maternal BP, hemoglobin, and fetal growth', 'Perform gynecological procedures (hysteroscopy, laparoscopy, hysterectomy)', 'Screen for gestational diabetes, pre-eclampsia, and cervical cancer', 'Counsel women and families sensitively across adolescence, pregnancy, and menopause'],
    whereTheyWork: ['Maternity & Multi-Specialty Hospitals', 'Government District & Medical College Hospitals', 'Women’s Health & Fertility Centers'],
    careerOpportunities: ['Consultant Obstetrician & Gynecologist (MS/DNB)', 'Maternal-Fetal Medicine Specialist', 'Gynecologic Oncologist (MCh)', 'Reproductive Medicine & Urogynecology Specialist'],
    thingsToUnderstand: ['Labor emergencies arrive unpredictably at any hour—night duties and high-stakes delivery-room stress are real.', 'Balances joyful moments of safe childbirth with intense responsibility for both mother and baby.', 'Combines OPD continuity, ultrasound skills, and major pelvic surgery.'],
    coreClinicalSkillTitle: 'Maternal-Fetal Physiology, Antenatal Screening & Pelvic Anatomy',
    coreClinicalAbout: 'Understanding pregnancy physiology, antenatal nutrition/iron checks, fetal heart monitoring, and pelvic organ anatomy.',
    coreClinicalWhy: 'Early detection of anemia, gestational diabetes, or pregnancy hypertension prevents life-threatening maternal and newborn complications.',
    coreClinicalWhere: 'Antenatal OPDs, maternity wards, and labor suites.',
    coreClinicalWhatToLearn: ['Normal menstrual & pregnancy physiology', 'Key antenatal checks (BP, urine protein, hemoglobin, glucose, ultrasound milestones)', 'Warning signs in pregnancy requiring urgent hospital review'],
    coreClinicalGuidance: [
      { heading: '1. Caring for Two Lives Simultaneously', explanation: 'Every antenatal check and medication choice must weigh both maternal stability and fetal safety carefully.', keyConcepts: ['Antenatal risk screening', 'Pre-eclampsia warning signs', 'Safe childbirth preparation'] }
    ],
    coreClinicalActivity: { title: 'Antenatal Health & Warning Signs Checklist', steps: ['Review MoHFW/WHO maternal health guidelines.', 'Summarize routine antenatal visits, iron-folic nutrition, and 4 urgent warning signs during pregnancy.'], outcome: 'Clear maternal-health literacy guide.' },
    specialtySkillTitle: 'Intrapartum Care, Gynec Laparoscopy & Preventive Screening',
    specialtySkillAbout: 'Managing safe labor progression, deciding timely C-sections, performing minimally invasive gynecological surgeries, and running cancer screening.',
    specialtySkillWhy: 'Timely intervention during obstructed labor or hemorrhage saves maternal and neonatal lives.',
    specialtySkillWhere: 'Labor rooms, OBG operation theatres, and preventive clinics.',
    specialtyWhatToLearn: ['Partograph labor monitoring concept', 'Preventive cervical screening (Pap smear / HPV awareness)', 'PCOS & adolescent reproductive health counseling without stigma'],
    specialtyGuidance: [
      { heading: '1. Preventive Women’s Health Beyond Pregnancy', explanation: 'OBG care spans the whole life cycle—from adolescent menstrual health and cervical screening to perimenopause bone and heart protection.', keyConcepts: ['Cervical screening', 'Life-cycle care', 'Minimally invasive surgery'] }
    ],
    specialtyActivity: { title: 'Preventive Women’s Health Lifecycle Chart', steps: ['Map key health screenings and preventive habits across Adolescence, Reproductive Years, and Post-Menopause using WHO guidelines.'], outcome: 'Holistic women’s health reference.' },
    toolsAndDiagnostics: ['Obstetric Ultrasound & CTG Fetal Monitors', 'Hysteroscopy & Laparoscopy Suites', 'Partograph Tracking', 'Colposcopy & Pap Screening'],
    jobDescriptionSkills: ['Antenatal & High-Risk Pregnancy Care', 'Normal & Cesarean Delivery', 'Gynecological & Laparoscopic Surgery', 'Obstetric Emergency Readiness', 'Sensitive Women’s Counseling'],
    projectTitle: 'Maternal Health & Preventive Gynecology Literacy Guide',
    projectPurpose: 'Understand how OBG specialists protect maternal/fetal safety and lifelong reproductive health.',
    projectSteps: ['Use WHO/MoHFW maternal guides to map routine pregnancy checkpoints and preventive cervical/iron care.']
  },
  {
    id: 'ophthalmology',
    title: 'Ophthalmology',
    tagline: 'Preserve and restore human vision through microsurgery, retinal diagnostics, and specialized eye care.',
    pgPath: 'MS',
    qualificationRoute: 'MBBS -> NEET-PG / INI-CET -> MS Ophthalmology / DNB Ophthalmology (3 Years) [Optional Fellowships in Retina, Cornea, Glaucoma, Pediatric Eye]',
    requiresSuperSpecialty: false,
    whatIsIt: 'Ophthalmology is the medical and surgical specialty dedicated to eye anatomy, vision disorders, cataracts, glaucoma, diabetic retinopathy, corneal diseases, and ocular trauma.',
    whatProfessionalsDo: 'Ophthalmologists perform slit-lamp and retinal exams, interpret OCT scans and visual fields, manage glaucoma and eye infections medically, and perform delicate microscopic surgeries like phacoemulsification cataract surgery or retinal repair.',
    dailyResponsibilities: ['Examine patients in eye OPDs using slit-lamps, tonometry, and indirect ophthalmoscopy', 'Interpret Optical Coherence Tomography (OCT), perimetry, and corneal topography', 'Perform microsurgical cataract, glaucoma, or retinal procedures under operating microscopes', 'Screen diabetic and premature-infant eyes early to prevent permanent blindness', 'Supervise optometrists and eye-bank/community vision outreach'],
    whereTheyWork: ['Specialized Eye Hospitals & Institutes', 'Multi-Specialty Hospitals & Medical Colleges', 'Community Vision & Outreach Programs'],
    careerOpportunities: ['Comprehensive Ophthalmologist (MS/DNB)', 'Vitreoretinal / Cornea / Glaucoma Surgeon', 'Oculoplasty & Pediatric Ophthalmologist', 'Blindness Prevention Program Lead'],
    thingsToUnderstand: ['Requires extreme fine-motor precision under a microscope—even a millimeter matters inside the eye.', 'Combines outpatient clinic technology with high-volume microsurgery.', 'Sub-specialty fellowships (Retina, Cornea, Glaucoma) are common after MS for complex practice.'],
    coreClinicalSkillTitle: 'Ocular Anatomy, Visual Acuity & Fundus Fundamentals',
    coreClinicalAbout: 'Understanding light focusing through the cornea, lens, retina, and optic nerve, plus basic vision testing and red-eye triage.',
    coreClinicalWhy: 'Distinguishing harmless conjunctivitis from sight-threatening acute glaucoma, corneal ulcer, or retinal detachment prevents permanent blindness.',
    coreClinicalWhere: 'Eye OPDs, emergency clinics, and diabetic screening camps.',
    coreClinicalWhatToLearn: ['Layers and structures of the eye (cornea, iris, lens, retina, optic nerve)', 'Visual acuity (Snellen) and intraocular pressure concepts', 'Sudden painless vs painful vision loss red flags'],
    coreClinicalGuidance: [
      { heading: '1. Red-Eye & Vision-Loss Triage', explanation: 'Any eye redness accompanied by severe pain, blurred vision, light sensitivity, or chemical splash requires urgent specialist slit-lamp examination—never blind steroid drops.', keyConcepts: ['Ocular emergency signs', 'Retinal blood supply', 'No blind steroid drops'] }
    ],
    coreClinicalActivity: { title: 'Eye Structure-to-Condition Diagram', steps: ['Label cornea, anterior chamber, lens, retina, and optic nerve from OpenStax.', 'Match one major condition (keratitis, glaucoma, cataract, diabetic retinopathy) to each part.'], outcome: 'Clear visual eye-disease map.' },
    specialtySkillTitle: 'Slit-Lamp Microscopy, OCT Imaging & Microsurgical Principles',
    specialtySkillAbout: 'Using optical instruments to inspect microscopic ocular layers and learning delicate hand-foot coordination under surgical microscopes.',
    specialtySkillWhy: 'Early glaucoma and macular disease are painless until late; OCT and pressure checks catch damage before vision disappears.',
    specialtySkillWhere: 'Diagnostic eye clinics and ophthalmic microsurgery OTs.',
    specialtyWhatToLearn: ['How OCT cross-sections map retinal layers non-invasively', 'Phacoemulsification cataract principles', 'Diabetic eye screening intervals'],
    specialtyGuidance: [
      { heading: '1. Protecting Sight Silently Threatened by Diabetes & Glaucoma', explanation: 'Regular dilated fundus and eye-pressure checks detect silent nerve or retinal damage years before patients notice blind spots.', keyConcepts: ['OCT imaging', 'Glaucoma screening', 'Diabetic retinopathy'] }
    ],
    specialtyActivity: { title: 'Diabetic & Glaucoma Eye Screening Awareness Brief', steps: ['Research WHO/NPCBI (National Programme for Control of Blindness) guides.', 'Write a 1-page public explainer on why annual eye checks matter in diabetes.'], outcome: 'Preventive vision-care brief.' },
    toolsAndDiagnostics: ['Slit-Lamp Biomicroscopes', 'Optical Coherence Tomography (OCT)', 'Automated Perimetry & Tonometry', 'Ophthalmic Operating Microscopes & Phaco Units'],
    jobDescriptionSkills: ['Slit-Lamp & Retinal Examination', 'Cataract & Microsurgical Skill', 'OCT & Visual Field Interpretation', 'Glaucoma & Diabetic Retinopathy Care', 'Ocular Emergency Triage'],
    projectTitle: 'Eye Optics & Preventable Blindness Literacy Guide',
    projectPurpose: 'Connect optical anatomy to how ophthalmologists preserve vision through early screening and microsurgery.',
    projectSteps: ['Map how light travels through cornea -> lens -> retina -> optic nerve.', 'Explain cataract vs glaucoma vs diabetic retinopathy in everyday English.']
  },
  {
    id: 'ent',
    title: 'ENT',
    tagline: 'Treat ear, hearing, sinus, throat, voice, airway, and head-and-neck surgical conditions.',
    pgPath: 'MS',
    qualificationRoute: 'MBBS -> NEET-PG / INI-CET -> MS ENT (Otorhinolaryngology) / DNB ENT (3 Years) [Optional Fellowships in Head & Neck Oncology, Skull Base, Cochlear Implant]',
    requiresSuperSpecialty: false,
    whatIsIt: 'ENT (Otorhinolaryngology & Head-Neck Surgery) is the medical and surgical specialty covering disorders of the ear, hearing, balance, nose, sinuses, throat, voice box, and neck.',
    whatProfessionalsDo: 'ENT surgeons examine tight anatomical spaces with endoscopes and microscopes, restore hearing and sinus drainage surgically, manage airway emergencies (tracheostomy/foreign bodies), and treat head-and-neck tumors.',
    dailyResponsibilities: ['Run ENT clinics performing diagnostic nasal endoscopy and video laryngoscopy', 'Evaluate hearing loss (audiometry) and vertigo/balance disorders', 'Perform micro-ear surgeries (tympanoplasty, mastoidectomy), endoscopic sinus surgery (FESS), and tonsil/thyroid/neck operations', 'Manage emergency airway obstruction, nosebleeds, and pediatric ear/throat foreign bodies', 'Collaborate with audiologists, speech therapists, and oncologists'],
    whereTheyWork: ['Multi-Specialty Hospitals & Medical Colleges', 'Specialized ENT, Cochlear Implant & Voice Clinics', 'Head-and-Neck Cancer Centers'],
    careerOpportunities: ['Consultant ENT Surgeon', 'Otologist / Cochlear Implant Surgeon', 'Rhinologist & Endoscopic Skull-Base Surgeon', 'Head & Neck Surgical Oncologist'],
    thingsToUnderstand: ['ENT operates inside tiny, millimeter-scale cavities right next to facial nerves, eyes, and brain—endoscopic coordination is vital.', 'Offers an appealing mix of outpatient procedures, pediatric cases, microsurgery, and head-neck oncology.', 'Requires comfort with emergency airway interventions when breathing is blocked.'],
    coreClinicalSkillTitle: 'Head-and-Neck Anatomy, Otoscopy & Airway Vigilance',
    coreClinicalAbout: 'Understanding ear, sinus, pharynx, and larynx anatomy alongside recognizing airway stridor or ear-infection complications early.',
    coreClinicalWhy: 'Upper airway swelling or pediatric swallowed/inhaled foreign objects can become life-threatening within minutes.',
    coreClinicalWhere: 'ENT clinics, pediatric emergencies, and trauma units.',
    coreClinicalWhatToLearn: ['Outer, middle, and inner ear hearing & balance roles', 'Sinus drainage and laryngeal airway anatomy', 'Recognizing airway emergency signs (stridor, drooling, voice change)'],
    coreClinicalGuidance: [
      { heading: '1. Narrow Cavities, Critical Neighbors', explanation: 'The middle ear and sinuses sit millimeters away from the eye, cranial nerves, and brain—knowing exact anatomical boundaries guides safe diagnosis and surgery.', keyConcepts: ['Ear conduction vs sensorineural', 'Sinus drainage', 'Airway red flags'] }
    ],
    coreClinicalActivity: { title: 'Ear, Nose & Throat Pathway Diagram', steps: ['Map how sound waves move from pinna -> eardrum -> ossicles -> cochlea -> auditory nerve.', 'Note the difference between conductive and sensorineural hearing loss.'], outcome: 'Clear hearing-mechanism reference.' },
    specialtySkillTitle: 'Endoscopic & Micro-Surgical Precision (FESS & Otology)',
    specialtySkillAbout: 'Using rigid nasal endoscopes, ear microscopes, and audiological testing to treat sinus, voice, and hearing disorders.',
    specialtySkillWhy: 'Endoscopic minimally invasive tools avoid external facial scars while restoring natural sinus ventilation and hearing.',
    specialtySkillWhere: 'ENT procedure rooms and microsurgical OTs.',
    specialtyWhatToLearn: ['Pure-tone audiometry & tympanometry basics', 'Principles of FESS (Functional Endoscopic Sinus Surgery)', 'Voice hygiene and early screening for persistent hoarseness or neck lumps'],
    specialtyGuidance: [
      { heading: '1. Never Ignore Persistent Hoarseness or Neck Lumps', explanation: 'Hoarseness or painless neck swelling lasting beyond 3 weeks—especially with tobacco/alcohol history—needs prompt laryngoscopy to rule out head-neck malignancy early.', keyConcepts: ['Endoscopic visualization', 'Audiometry', 'Early head-neck screening'] }
    ],
    specialtyActivity: { title: 'Hearing Protection & Voice Care Public Guide', steps: ['Use WHO "Make Listening Safe" guidance to write a 1-page guide on preventing noise-induced hearing loss in students.'], outcome: 'Evidence-based hearing-care brief.' },
    toolsAndDiagnostics: ['Nasal Endoscopes & Video Laryngoscopes', 'Operating Ear Microscopes', 'Pure-Tone Audiometry & Tympanometry', 'CT Paranasal Sinuses & Temporal Bone'],
    jobDescriptionSkills: ['Diagnostic Nasal/Laryngeal Endoscopy', 'Micro-Ear & Sinus Surgery (FESS)', 'Hearing & Vertigo Evaluation', 'Airway Emergency Management', 'Head & Neck Screening'],
    projectTitle: 'Hearing Mechanism & Noise-Induced Hearing Loss Guide',
    projectPurpose: 'Connect auditory anatomy to preventive ENT health and diagnostic reasoning.',
    projectSteps: ['Diagram the outer/middle/inner ear pathway.', 'Summarize WHO safe-listening decibel principles for young people.']
  },
  {
    id: 'pathology',
    title: 'Pathology',
    tagline: 'Deliver the definitive tissue, blood, and molecular diagnosis that guides every cancer and complex medical decision.',
    pgPath: 'MD',
    qualificationRoute: 'MBBS -> NEET-PG / INI-CET -> MD Pathology / DNB Pathology (3 Years) [Optional DM Oncopathology / Hematopathology / Fellowships]',
    requiresSuperSpecialty: false,
    whatIsIt: 'Pathology is the diagnostic backbone of medicine—studying biopsies, surgical tumors, cytology smears, blood/bone-marrow disorders, and laboratory biomarkers to establish exact diagnoses.',
    whatProfessionalsDo: 'Pathologists dissect surgical specimens, examine stained tissue slides under microscopes, oversee hematology and blood-bank safety, run immunohistochemistry/molecular tests, and guide oncologists and surgeons on tumor margins and staging.',
    dailyResponsibilities: ['Examine biopsy and surgical tumor specimens grossly and microscopically', 'Interpret blood smears, bone marrow aspirates, and Pap/FNAC cytology slides', 'Order and interpret immunohistochemistry (IHC) and molecular tumor markers', 'Verify blood-bank crossmatching, transfusion safety, and lab quality control', 'Present definitive tissue diagnoses at hospital tumor boards'],
    whereTheyWork: ['Hospital Histopathology & Hematology Labs', 'National Diagnostic Chains & Blood Banks', 'Cancer Centers & Medical Colleges'],
    careerOpportunities: ['Consultant Histopathologist / Hematopathologist', 'Oncopathologist / Molecular Pathologist', 'Blood Bank & Transfusion Director', 'Digital Pathology & Diagnostic R&D Lead'],
    thingsToUnderstand: ['Pathologists rarely run high-volume general OPDs, yet surgeons and oncologists rely on their final tissue report before starting chemo or radical surgery.', 'Requires intense visual attention, patience at the microscope, and deep grasp of disease mechanisms across every organ.', 'Digital slide scanning and molecular genomics are transforming modern pathology.'],
    coreClinicalSkillTitle: 'Cellular Injury, Inflammation & Tissue Sampling Basics',
    coreClinicalAbout: 'Understanding normal cell histology vs inflammation, infection, benign tumors, and malignant invasion, plus proper sample fixation.',
    coreClinicalWhy: 'Even the world’s best pathologist cannot read a biopsy properly if tissue was placed in saline instead of formalin or mislabeled.',
    coreClinicalWhere: 'Surgical biopsy rooms, grossing stations, and histology labs.',
    coreClinicalWhatToLearn: ['Normal epithelial vs connective tissue architecture', 'Acute vs chronic inflammation and neoplasia basics', 'Pre-analytical specimen integrity (fixation, labeling, chain of custody)'],
    coreClinicalGuidance: [
      { heading: '1. Pre-Analytical Integrity Saves Lives', explanation: 'Most laboratory errors happen BEFORE the microscope—wrong patient label, delayed formalin fixation, or hemolyzed blood tubes. Rigorous barcoding and specimen checklists are foundational.', keyConcepts: ['Pre-analytical quality', 'Formalin fixation', 'Benign vs Malignant features'] }
    ],
    coreClinicalActivity: { title: 'From Biopsy to Diagnosis Workflow Map', steps: ['Trace the steps a tissue biopsy follows: Surgical collection -> Fixation -> Processing/Sectioning -> H&E Staining -> Microscopy -> IHC/Molecular -> Final Report.'], outcome: 'Clear diagnostic lab workflow diagram.' },
    specialtySkillTitle: 'Histopathology, Hematology, IHC & Lab Quality Control',
    specialtySkillAbout: 'Integrating H&E morphology with immunohistochemistry markers, blood-bank safety, and NABL laboratory quality audits.',
    specialtySkillWhy: 'Two tumors can look similar on H&E yet require completely different targeted therapies based on IHC/molecular receptors.',
    specialtySkillWhere: 'Histopathology sign-out desks, hematology labs, and tumor boards.',
    specialtyWhatToLearn: ['How H&E staining highlights nuclei vs cytoplasm', 'Role of IHC & molecular markers in precision oncology', 'Internal Quality Control (IQC) & NABL accreditation basics'],
    specialtyGuidance: [
      { heading: '1. Precision Reporting for Oncology & Surgery', explanation: 'Modern cancer synoptic reports give surgeons exact margin clearance, lymph-node counts, grade, and biomarker status—leaving zero ambiguity.', keyConcepts: ['Synoptic reporting', 'IHC biomarkers', 'NABL lab QA'] }
    ],
    specialtyActivity: { title: 'Precision Diagnostics vs Routine Labs Summary', steps: ['Compare CBC blood counts, FNAC cytology, tissue biopsy H&E, and IHC/molecular testing in a 4-row table.'], outcome: 'Diagnostic pathology overview.' },
    toolsAndDiagnostics: ['Multi-Head Microscopes & Digital Slide Scanners', 'Automated Tissue Processors & Microtomes', 'IHC & Flow Cytometry Analyzers', 'LIS (Laboratory Information Systems)'],
    jobDescriptionSkills: ['Histopathology & Cytology Sign-Out', 'Hematology & Bone Marrow Reporting', 'IHC & Molecular Integration', 'Blood Bank & Lab Quality (NABL)', 'Tumor Board Collaboration'],
    projectTitle: 'Tissue Biopsy Pipeline & Precision Cancer Diagnostics Brief',
    projectPurpose: 'Understand how pathologists turn raw tissue samples into life-guiding diagnostic reports.',
    projectSteps: ['Map the biopsy-to-report pipeline and explain why pre-analytical labeling and IHC biomarkers matter.']
  },
  {
    id: 'oncology',
    title: 'Oncology',
    tagline: 'Treat cancer through precision systemic therapies, radiation planning, or surgical tumor removal and compassionate care.',
    pgPath: 'DM',
    qualificationRoute: 'MBBS -> NEET-PG -> MD Medicine/Pediatrics -> DM Medical Oncology (NEET-SS) | OR MS Surgery -> MCh Surgical Oncology | OR MD Radiation Oncology (3 Yrs post-MBBS)',
    requiresSuperSpecialty: true,
    whatIsIt: 'Oncology is the multidisciplinary specialty dedicated to diagnosing, staging, and treating cancers across three core pillars: Medical Oncology (chemo/immunotherapy/targeted drugs), Radiation Oncology, and Surgical Oncology.',
    whatProfessionalsDo: 'Oncologists stage tumors accurately, participate in multidisciplinary tumor boards, tailor systemic/radiation/surgical protocols to tumor genetics, manage side effects, and support patients and families empathetically.',
    dailyResponsibilities: ['Present and review complex cancer cases in Multidisciplinary Tumor Boards', 'Design chemotherapy, immunotherapy, targeted therapy, or radiation plans', 'Monitor blood counts, organ function, and treatment toxicities closely', 'Enroll eligible patients in ethical clinical trials and palliative symptom care', 'Communicate prognosis, treatment intent (curative vs control), and support honestly'],
    whereTheyWork: ['Comprehensive Cancer Centers', 'Tertiary Hospitals & Medical Colleges', 'Clinical Oncology Research Units'],
    careerOpportunities: ['Medical Oncologist (DM)', 'Surgical Oncologist (MCh)', 'Radiation Oncologist (MD)', 'Hematologist / Immuno-Oncology Researcher'],
    thingsToUnderstand: ['Medical & Surgical Oncology require 11.5 yrs (MBBS + MD/MS + DM/MCh), while Radiation Oncology is a direct 3-yr MD after MBBS.', 'Requires immense emotional maturity—combining cutting-edge molecular science with deep compassion.', 'Early screening and prevention dramatically change outcomes compared to late-stage disease.'],
    coreClinicalSkillTitle: 'Cancer Biology, TNM Staging & Early Screening Literacy',
    coreClinicalAbout: 'Understanding uncontrolled cell growth, metastasis, TNM staging (Tumor, Nodes, Metastasis), and why early screening saves lives.',
    coreClinicalWhy: 'Accurate staging prevents both under-treating aggressive cancer and over-treating early localized disease.',
    coreClinicalWhere: 'Oncology clinics, pathology reviews, and community screening camps.',
    coreClinicalWhatToLearn: ['Benign growth vs malignant invasion & metastasis', 'TNM staging logic (Tumor size, lymph Nodes, distant Metastasis)', 'Evidence-based screening (cervical, breast, oral/tobacco prevention)'],
    coreClinicalGuidance: [
      { heading: '1. Staging + Tissue + Biomarkers First', explanation: 'Oncologists never start cancer drugs blindly without tissue biopsy confirmation, staging scans, and molecular/receptor tests.', keyConcepts: ['Biopsy confirmation', 'TNM staging', 'Early screening'] }
    ],
    coreClinicalActivity: { title: 'Three Pillars of Cancer Care Diagram', steps: ['Compare Medical Oncology, Radiation Oncology, and Surgical Oncology and show how a Tumor Board combines all three with Pathology and Radiology.'], outcome: 'Clear overview of oncology sub-paths.' },
    specialtySkillTitle: 'Precision Oncology, Toxicity Management & Palliative Empathy',
    specialtySkillAbout: 'Balancing targeted/immunotherapy regimens against side effects while integrating palliative pain and symptom relief early.',
    specialtySkillWhy: 'Managing febrile neutropenia or infusion reactions promptly keeps curative therapy safe; early palliative care improves quality of life.',
    specialtySkillWhere: 'Chemotherapy daycare units, radiation bunkers, and oncology wards.',
    specialtyWhatToLearn: ['Targeted therapy & immunotherapy vs traditional chemotherapy concepts', 'SPIKES framework for delivering difficult news kindly', 'Preventable cancer risk reduction (tobacco cessation, HPV/HBV vaccination)'],
    specialtyGuidance: [
      { heading: '1. Treating the Person, Not Just the Scan', explanation: 'Pair aggressive tumor control with nutrition, pain relief, psychological support, and honest goals-of-care conversations.', keyConcepts: ['Precision biomarkers', 'Toxicity surveillance', 'Holistic supportive care'] }
    ],
    specialtyActivity: { title: 'Preventable Cancers & Early Warning Guide', steps: ['Use WHO/ICMR cancer control guides to list 5 modifiable cancer risks and why early medical checkups improve survival.'], outcome: 'Public cancer-prevention brief.' },
    toolsAndDiagnostics: ['PET-CT & MRI Staging', 'NGS Genomic & Receptor Panels', 'Linear Accelerators (Radiation)', 'Multidisciplinary Tumor Boards'],
    jobDescriptionSkills: ['Cancer Staging & Protocol Design', 'Systemic / Radiation / Surgical Oncology', 'Multidisciplinary Tumor Boards', 'Toxicity & Neutropenia Management', 'Compassionate Communication'],
    projectTitle: 'Multidisciplinary Tumor Board & Cancer Prevention Explainer',
    projectPurpose: 'Understand how Medical, Surgical, and Radiation Oncologists collaborate with Pathologists and Radiologists.',
    projectSteps: ['Map the 5 specialists inside a Tumor Board and what decision each contributes.', 'Include an ICMR-grounded tobacco/HPV prevention note.']
  },
  {
    id: 'emergency-medicine',
    title: 'Emergency Medicine',
    tagline: 'Stabilize acute trauma, cardiac arrest, poisoning, stroke, and life-threatening emergencies in the golden hour.',
    pgPath: 'MD',
    qualificationRoute: 'MBBS -> NEET-PG / INI-CET -> MD Emergency Medicine / DNB Emergency Medicine (3 Years)',
    requiresSuperSpecialty: false,
    whatIsIt: 'Emergency Medicine is the frontline specialty dedicated to rapid triage, resuscitation, stabilization, and initial diagnosis of undifferentiated acute illness and injury across all ages.',
    whatProfessionalsDo: 'Emergency physicians run 24x7 hospital Emergency Departments (EDs)—managing cardiac arrests, polytrauma, acute asthma, sepsis, snakebites/poisonings, and mass-casualty triage before handing stabilized patients to specialists.',
    dailyResponsibilities: ['Triage incoming patients rapidly by life-threat severity (Red/Yellow/Green)', 'Lead trauma and cardiac-arrest resuscitation (BLS, ACLS, ATLS protocols)', 'Perform bedside POCUS ultrasound, central lines, chest tubes, and intubations', 'Stabilize acute poisonings, sepsis, anaphylaxis, and stroke within minutes', 'Coordinate seamless handoffs to ICU, cardiology, surgery, or orthopedics'],
    whereTheyWork: ['24x7 Hospital Emergency & Trauma Centers', 'Medical Colleges & Disaster Response Teams', 'Pre-Hospital EMS & Air Ambulance Systems'],
    careerOpportunities: ['Consultant Emergency Physician', 'Emergency Department (ED) Director', 'Trauma / Disaster Medicine Lead', 'Toxicology or Pre-Hospital EMS Specialist'],
    thingsToUnderstand: ['Shift-based 24x7 work (nights, weekends, festivals) with intense high-adrenaline unpredictability.', 'You must make decisive stabilization moves with incomplete information in the first 5 minutes.', 'Recognized rapidly growing MD/DNB branch in India following NMC expansion of Emergency Medicine departments.'],
    coreClinicalSkillTitle: 'ABCDE Primary Survey & Triage Prioritization',
    coreClinicalAbout: 'Evaluating Airway, Breathing, Circulation, Disability (Neuro), and Exposure systematically in under 60 seconds.',
    coreClinicalWhy: 'Treating a blocked airway or tension pneumothorax immediately matters far more than taking a 20-minute family history first.',
    coreClinicalWhere: 'ED resuscitation bays, ambulances, and disaster triage zones.',
    coreClinicalWhatToLearn: ['ABCDE primary survey order (Airway -> Breathing -> Circulation -> Disability -> Exposure)', 'Color-coded triage logic (Immediate vs Urgent vs Delayed)', 'Recognizing shock, anaphylaxis, and sepsis early'],
    coreClinicalGuidance: [
      { heading: '1. Fix What Kills First (ABCDE)', explanation: 'Never move past Airway if the airway is obstructed; stabilize Breathing before Circulation; fix Circulation before full neurological details.', keyConcepts: ['ABCDE sequence', 'Triage tags', 'Golden hour'] }
    ],
    coreClinicalActivity: { title: 'ABCDE Rapid Assessment Flowchart', steps: ['Draw a 5-step ABCDE emergency checklist showing 1 key check and 1 immediate stabilizing goal at each step.'], outcome: 'Clear emergency prioritization diagram.' },
    specialtySkillTitle: 'Resuscitation Leadership, Bedside POCUS & Toxicology',
    specialtySkillAbout: 'Leading calm closed-loop code teams, using bedside ultrasound (eFAST) during trauma, and managing regional poisonings/envenomations.',
    specialtySkillWhy: 'Clear closed-loop communication ("Asha, please give 1 mg adrenaline IV and confirm back") prevents fatal errors during chaotic codes.',
    specialtySkillWhere: 'Trauma resuscitation bays and acute observation units.',
    specialtyWhatToLearn: ['Closed-loop team communication during codes', 'Concept of bedside eFAST trauma ultrasound', 'First-aid myths vs real medical care (e.g., snakebite, burns, choking)'],
    specialtyGuidance: [
      { heading: '1. Calm Leadership in Chaos', explanation: 'An effective ER team leader speaks steadily, assigns one role per person, and summarizes findings aloud every few minutes.', keyConcepts: ['Closed-loop communication', 'eFAST POCUS', 'First-aid safety'] }
    ],
    specialtyActivity: { title: 'First-Aid Myth vs Fact Sheet (Burns, Choking, Fainting)', steps: ['Verify WHO/Red Cross first-aid guidance and debunk 4 dangerous household myths (like applying toothpaste on burns or tourniquets blindly).'], outcome: 'Life-saving community first-aid guide.' },
    toolsAndDiagnostics: ['Defibrillators & Resuscitation Carts', 'Bedside POCUS / eFAST Ultrasound', 'Point-of-Care Blood Gas & ECG', 'Airway Intubation & Trauma Splints'],
    jobDescriptionSkills: ['ABCDE Rapid Resuscitation', 'ACLS / ATLS Trauma Leadership', 'Bedside POCUS Ultrasound', 'Acute Toxicology & Sepsis', 'Closed-Loop Team Coordination'],
    projectTitle: 'Golden Hour Triage & Evidence-Based First-Aid Guide',
    projectPurpose: 'Understand how ER doctors prioritize threats in seconds and empower communities with safe first aid.',
    projectSteps: ['Map the ABCDE resuscitation order.', 'Create a verified 1-page community first-aid reference for choking, burns, and stroke warning signs.']
  },
  {
    id: 'pulmonology',
    title: 'Pulmonology',
    tagline: 'Treat asthma, COPD, tuberculosis, sleep apnea, lung infections, and critical respiratory failure.',
    pgPath: 'DM',
    qualificationRoute: 'MBBS -> NEET-PG -> MD Respiratory Medicine / Pulmonary Medicine (3 Yrs) [or MD Gen Medicine -> NEET-SS -> DM Pulmonary & Critical Care Medicine (3 Yrs)]',
    requiresSuperSpecialty: true,
    whatIsIt: 'Pulmonology (Respiratory Medicine) focuses on diseases of the airways, lungs, pleura, and breathing control—from asthma and tuberculosis to interstitial lung disease, sleep apnea, and ICU respiratory failure.',
    whatProfessionalsDo: 'Pulmonologists interpret chest CT scans and spirometry lung-function tests, perform flexible bronchoscopy, manage drug-resistant tuberculosis and COPD, prescribe inhalers accurately, and run respiratory ICUs.',
    dailyResponsibilities: ['Evaluate chronic cough, breathlessness, wheezing, and occupational lung exposures', 'Interpret Pulmonary Function Tests (spirometry PFTs), sleep studies, and HRCT chest scans', 'Perform diagnostic/therapeutic bronchoscopy, EBUS, and pleural fluid procedures', 'Manage noninvasive (BiPAP/CPAP) and mechanical ventilation in respiratory ICUs', 'Train patients carefully on proper inhaler and spacer technique'],
    whereTheyWork: ['Multi-Specialty Hospitals & Respiratory ICUs', 'Chest & TB Care Institutes (NTEP Centers)', 'Sleep Clinics & Medical Colleges'],
    careerOpportunities: ['Consultant Pulmonologist / Chest Physician', 'Interventional Pulmonologist (EBUS / Bronchoscopy)', 'Critical Care & Sleep Medicine Specialist', 'Public Health TB / Air-Quality Advisor'],
    thingsToUnderstand: ['Two paths exist in India: direct 3-yr MD Respiratory Medicine after MBBS, or MD General Medicine followed by 3-yr DM Pulmonary/Critical Care.', 'In India, tuberculosis, COPD/biomass smoke, and urban air-pollution lung disease form huge clinical workloads.', 'Teaching proper inhaler technique often improves asthma more than changing drugs.'],
    coreClinicalSkillTitle: 'Respiratory Physiology, Gas Exchange & Lung Auscultation',
    coreClinicalAbout: 'Understanding airway resistance, alveolar oxygen/CO2 exchange, and reading breathing patterns and pulse oximetry.',
    coreClinicalWhy: 'Distinguishing obstructive airway narrowing (asthma/COPD) from restrictive stiffness or fluid overload guides emergency oxygen and therapy.',
    coreClinicalWhere: 'Chest OPDs, emergency wards, and respiratory ICUs.',
    coreClinicalWhatToLearn: ['Ventilation vs perfusion basics & SpO2 monitoring', 'Obstructive vs restrictive lung pattern concepts', 'Environmental & smoking/biomass lung triggers'],
    coreClinicalGuidance: [
      { heading: '1. Oxygen Is a Medicine, Not a Blanket', explanation: 'Learn why target oxygen saturation matters—especially in chronic COPD patients where excessive unmonitored oxygen can worsen CO2 retention.', keyConcepts: ['Gas exchange', 'Target SpO2', 'Obstructive vs Restrictive'] }
    ],
    coreClinicalActivity: { title: 'Gas Exchange & Breathing Mechanics Visual Summary', steps: ['Trace air from nose -> trachea -> bronchi -> alveoli -> hemoglobin.', 'Explain how airway narrowing (asthma) differs from fluid in alveoli (pneumonia).'], outcome: 'Clear respiratory physiology map.' },
    specialtySkillTitle: 'Spirometry (PFT), Bronchoscopy & Sleep / ICU Care',
    specialtySkillAbout: 'Interpreting flow-volume loops, coordinating bronchoscopy diagnostics, and managing sleep apnea (CPAP) and respiratory failure.',
    specialtySkillWhy: 'Without spirometry, asthma and COPD are frequently misdiagnosed as simple recurrent infections.',
    specialtySkillWhere: 'PFT labs, bronchoscopy suites, sleep labs, and ICUs.',
    specialtyWhatToLearn: ['FEV1/FVC ratio logic on Spirometry', 'Why inhalers work locally with fewer side effects than oral steroids', 'Tuberculosis adherence & infection control principles'],
    specialtyGuidance: [
      { heading: '1. Inhaler Technique Check Every Visit', explanation: 'Up to half of uncontrolled asthma patients simply struggle with inhaler coordination—demonstrating and checking technique is core clinical craft.', keyConcepts: ['Spirometry FEV1/FVC', 'Inhaler + spacer craft', 'TB infection control'] }
    ],
    specialtyActivity: { title: 'Air Quality, Inhaler Myths & Lung Health Brief', steps: ['Use WHO/NTEP India public health guides to write a 1-page explainer busting common myths around inhalers and TB completion.'], outcome: 'Patient-friendly lung health guide.' },
    toolsAndDiagnostics: ['Spirometry / PFT Labs', 'Flexible Bronchoscopes & EBUS', 'HRCT Chest Imaging', 'Polysomnography (Sleep) & BiPAP/Ventilators'],
    jobDescriptionSkills: ['Asthma, COPD & ILD Management', 'Spirometry & HRCT Interpretation', 'Bronchoscopy & Pleural Procedures', 'Non-Invasive & ICU Ventilation', 'TB & Sleep Medicine Care'],
    projectTitle: 'Respiratory Mechanics & Preventive Lung Health Brief',
    projectPurpose: 'Connect alveolar physiology to lung-function testing and public prevention of chronic respiratory disease.',
    projectSteps: ['Map the bronchial tree and alveolar gas exchange.', 'Compare obstructive vs restrictive patterns and summarize WHO clean-air/TB adherence basics.']
  },
  {
    id: 'gastroenterology',
    title: 'Gastroenterology',
    tagline: 'Diagnose and treat digestive, liver, biliary, and pancreatic diseases using clinical care and therapeutic endoscopy.',
    pgPath: 'DM',
    qualificationRoute: 'MBBS -> NEET-PG -> MD General Medicine / Pediatrics (3 Yrs) -> NEET-SS -> DM Gastroenterology (3 Yrs) [or MS Surgery -> MCh Surgical Gastroenterology]',
    requiresSuperSpecialty: true,
    whatIsIt: 'Gastroenterology is the super-specialty covering the entire digestive tract—esophagus, stomach, intestines, liver (Hepatology), gallbladder, and pancreas.',
    whatProfessionalsDo: 'Gastroenterologists investigate chronic acidity, GI bleeding, inflammatory bowel disease, fatty liver, cirrhosis, and pancreatitis, and perform endoscopic/colonoscopic diagnostic and life-saving bleeding-control procedures.',
    dailyResponsibilities: ['Perform upper GI endoscopies, colonoscopies, and therapeutic ERCP/banding', 'Manage acute GI bleeding, acute pancreatitis, and decompensated liver disease', 'Evaluate chronic abdominal pain, celiac disease, IBD, and viral hepatitis', 'Interpret liver function panels, fibroscans, and abdominal CT/MRCP imaging', 'Counsel patients on hepatitis vaccination, alcohol avoidance, and digestive nutrition'],
    whereTheyWork: ['Multi-Specialty & Liver/GI Institutes', 'Endoscopy Suites & Transplant Centers', 'Academic Medical Colleges'],
    careerOpportunities: ['Medical Gastroenterologist (DM)', 'Hepatologist / Liver Transplant Physician', 'Advanced Therapeutic Endoscopist (ERCP/EUS)', 'Surgical Gastroenterologist (MCh route)'],
    thingsToUnderstand: ['Requires 11.5 years in India (MBBS -> MD Medicine/Pediatrics -> DM Gastroenterology via NEET-SS).', 'Combines cognitive internal medicine (liver/IBD) with hands-on endoscopic procedure skill.', 'Emergency GI bleeds require urgent out-of-hours endoscopy readiness.'],
    coreClinicalSkillTitle: 'Digestive & Hepatobiliary Anatomy + Abdominal Evaluation',
    coreClinicalAbout: 'Mapping abdominal quadrants, digestive absorption roles, and interpreting liver enzymes (ALT/AST, bilirubin, albumin) logically.',
    coreClinicalWhy: 'Distinguishing hepatocellular injury from bile-duct blockage or benign indigestion from GI alarm signs guides safe triage.',
    coreClinicalWhere: 'GI clinics, emergency bays, and medical wards.',
    coreClinicalWhatToLearn: ['GI tract segments & liver/pancreas/gallbladder functions', 'Alarm signs (blood in stool/vomit, trouble swallowing, unexplained weight loss)', 'Hepatocellular vs obstructive jaundice patterns'],
    coreClinicalGuidance: [
      { heading: '1. Never Miss GI Alarm Symptoms', explanation: 'While mild reflux or IBS is common, dysphagia (food sticking), GI bleeding, or new late-age weight loss always warrants timely endoscopic evaluation.', keyConcepts: ['GI alarm symptoms', 'Liver enzyme patterns', 'Hepatitis B/A prevention'] }
    ],
    coreClinicalActivity: { title: 'Digestive Organ & Function Flow Map', steps: ['Trace food and bile pathways from esophagus -> stomach -> duodenum/liver/pancreas -> small & large intestine.', 'Note 1 major enzyme or digestive role at each stop.'], outcome: 'Clear GI physiology flowchart.' },
    specialtySkillTitle: 'Diagnostic/Therapeutic Endoscopy & Chronic Liver/IBD Care',
    specialtySkillAbout: 'Understanding endoscopic visualization, managing portal hypertension/cirrhosis complications, and metabolic fatty-liver prevention.',
    specialtySkillWhy: 'Early variceal banding and Hepatitis B/C antiviral therapy prevent fatal bleeding and cirrhosis progression.',
    specialtySkillWhere: 'Endoscopy suites, hepatology clinics, and GI ICUs.',
    specialtyWhatToLearn: ['Upper GI endoscopy vs colonoscopy vs ERCP roles', 'Fatty liver (MASLD) lifestyle & metabolic links', 'Preventing viral hepatitis transmission & safe blood/needle practices'],
    specialtyGuidance: [
      { heading: '1. Liver Health Starts with Prevention', explanation: 'Vaccination against Hepatitis B, moderating alcohol, and controlling metabolic weight/diabetes prevent huge burdens of chronic liver failure.', keyConcepts: ['Endoscopy vs ERCP', 'Hepatitis prevention', 'GI bleed stabilization'] }
    ],
    specialtyActivity: { title: 'Fatty Liver & Hepatitis Prevention Public Guide', steps: ['Use WHO/ICMR liver health materials to write a 1-page lifestyle & vaccination literacy sheet.'], outcome: 'Preventive GI/liver awareness brief.' },
    toolsAndDiagnostics: ['Video Gastroscopes & Colonoscopes', 'ERCP & Endoscopic Ultrasound (EUS)', 'FibroScan & Abdominal Doppler/MRCP', 'LFT & Viral Serology Panels'],
    jobDescriptionSkills: ['Upper & Lower GI Endoscopy', 'ERCP & GI Bleed Control', 'Hepatology & Cirrhosis Care', 'IBD & Pancreatic Management', 'Preventive Liver Counseling'],
    projectTitle: 'Digestive Tract Map & Liver Prevention Literacy Brief',
    projectPurpose: 'Connect digestive/liver physiology to endoscopic care and public hepatitis/fatty-liver prevention.',
    projectSteps: ['Diagram GI & hepatobiliary anatomy.', 'Summarize GI alarm symptoms and WHO Hepatitis B prevention principles.']
  },
  {
    id: 'nephrology',
    title: 'Nephrology',
    tagline: 'Protect kidney health, balance fluids and electrolytes, oversee dialysis, and manage kidney transplantation.',
    pgPath: 'DM',
    qualificationRoute: 'MBBS -> NEET-PG -> MD General Medicine / Pediatrics (3 Yrs) -> NEET-SS -> DM / DrNB Nephrology (3 Years)',
    requiresSuperSpecialty: true,
    whatIsIt: 'Nephrology is the medical super-specialty focused on kidney function, acute kidney injury (AKI), chronic kidney disease (CKD), fluid/electrolyte/acid-base balance, dialysis, and kidney transplant medicine.',
    whatProfessionalsDo: 'Nephrologists detect silent kidney decline early in diabetic/hypertensive patients, diagnose glomerular diseases via kidney biopsy, prescribe hemodialysis or peritoneal dialysis, and manage lifelong immunosuppressants after kidney transplant.',
    dailyResponsibilities: ['Manage dialysis units (hemodialysis and CAPD peritoneal dialysis) and vascular access checks', 'Evaluate acute kidney injury (AKI) in ICU and ward consults', 'Interpret urinalysis, eGFR trends, electrolyte/ABG disorders, and kidney biopsy reports', 'Optimize pre- and post-kidney-transplant immunosuppression and infection surveillance', 'Counsel patients on strict BP control, diet (potassium/phosphorus/fluid), and avoiding nephrotoxic painkillers'],
    whereTheyWork: ['Multi-Specialty Hospitals & Dialysis Networks', 'Organ Transplant Centers', 'Medical Colleges & Renal Research Units'],
    careerOpportunities: ['Consultant Nephrologist (DM/DNB)', 'Transplant Nephrologist', 'Critical Care Nephrology Lead', 'Interventional Nephrologist'],
    thingsToUnderstand: ['Requires 11.5 years in India (MBBS -> MD Medicine/Pediatrics -> DM Nephrology).', 'Fluid, electrolyte, and acid-base math is constant and deeply analytical.', 'Building long-term trust with chronic dialysis and transplant families is central to daily work.'],
    coreClinicalSkillTitle: 'Renal Physiology, Fluid Balance & Acid-Base Logic',
    coreClinicalAbout: 'Understanding nephron filtration (GFR), sodium/potassium/water regulation, and how kidneys protect blood pH.',
    coreClinicalWhy: 'High potassium or severe fluid overload can cause sudden cardiac arrest if missed or mismanaged.',
    coreClinicalWhere: 'Dialysis units, medical ICUs, and renal clinics.',
    coreClinicalWhatToLearn: ['Nephron filtration & why creatinine/eGFR track kidney health', 'Acute Kidney Injury (Pre-renal, Intrinsic, Post-renal) categories', 'Why uncontrolled diabetes, BP, and frequent NSAID painkillers harm kidneys'],
    coreClinicalGuidance: [
      { heading: '1. Catch Silent Kidney Decline Early', explanation: 'Kidneys lose significant function before causing pain—routine urine albumin and serum creatinine/eGFR checks in diabetes and hypertension catch CKD years earlier.', keyConcepts: ['eGFR & Albuminuria', 'AKI 3-part check', 'Nephrotoxin avoidance'] }
    ],
    coreClinicalActivity: { title: 'Three Causes of Acute Kidney Injury Flowchart', steps: ['Map Pre-renal (dehydration/low BP), Intrinsic (nephron inflammation/toxins), and Post-renal (obstruction/stone) causes.', 'Note 1 clue that distinguishes each.'], outcome: 'Logical renal triage diagram.' },
    specialtySkillTitle: 'Dialysis Prescription, Electrolyte Safety & Transplant Follow-Up',
    specialtySkillAbout: 'Balancing hemodialysis/peritoneal dialysis regimens with careful renal medication dosing and post-transplant immune protection.',
    specialtySkillWhy: 'Transplant patients rely on exact immunosuppressant levels—too low risks rejection, too high risks severe infection.',
    specialtySkillWhere: 'Hemodialysis centers, transplant wards, and nephrology OPDs.',
    specialtyWhatToLearn: ['Hemodialysis vs Peritoneal Dialysis principles', 'Renal diet awareness (sodium, potassium, fluid balance)', 'Ethical organ donation & transplant stewardship'],
    specialtyGuidance: [
      { heading: '1. Protecting Remaining Nephrons', explanation: 'Even in early CKD, tight blood pressure control, glycemic control, and avoiding over-the-counter NSAID painkillers can delay dialysis by years.', keyConcepts: ['Dialysis modalities', 'Renal dose adjustments', 'Transplant immunology basics'] }
    ],
    specialtyActivity: { title: 'Kidney Protection & Painkiller Safety Brief', steps: ['Use WHO/NKF public guidelines to write a 1-page patient sheet on protecting kidneys in diabetes/BP and avoiding unprescribed painkillers.'], outcome: 'Preventive kidney-health brief.' },
    toolsAndDiagnostics: ['Hemodialysis & CRRT Machines', 'Kidney Ultrasound & Renal Biopsy Kits', 'eGFR, Urine ACR & Electrolyte/ABG Labs', 'Immunosuppressant Drug Level Monitoring'],
    jobDescriptionSkills: ['AKI & CKD Clinical Management', 'Hemodialysis & Peritoneal Dialysis', 'Acid-Base & Electrolyte Mastery', 'Kidney Transplant Medicine', 'Preventive Nephrology Counseling'],
    projectTitle: 'Nephron Filtration & Early Kidney Protection Guide',
    projectPurpose: 'Connect nephron biology to eGFR screening, AKI logic, and preventable kidney damage.',
    projectSteps: ['Diagram glomerulus and tubule filtration/reabsorption.', 'Summarize why early urine/creatinine screening and avoiding self-medicated NSAIDs protect kidneys.']
  },
  {
    id: 'endocrinology',
    title: 'Endocrinology',
    tagline: 'Decode hormonal and metabolic disorders—diabetes, thyroid, growth, PCOS, pituitary, and bone health.',
    pgPath: 'DM',
    qualificationRoute: 'MBBS -> NEET-PG -> MD General Medicine / Pediatrics (3 Yrs) -> NEET-SS -> DM / DrNB Endocrinology (3 Years)',
    requiresSuperSpecialty: true,
    whatIsIt: 'Endocrinology is the medical super-specialty devoted to hormone-producing glands and metabolism—managing diabetes, thyroid disorders, growth/puberty issues, osteoporosis, adrenal/pituitary tumors, and PCOS.',
    whatProfessionalsDo: 'Endocrinologists interpret intricate hormone feedback loops and dynamic stimulation/suppression tests, optimize insulin pumps/CGMs and thyroid regimens, and partner with patients over years of metabolic care.',
    dailyResponsibilities: ['Manage complex Type 1/Type 2 diabetes, gestational diabetes, and insulin technology', 'Evaluate thyroid nodules, hypothyroidism/hyperthyroidism, and parathyroid calcium balance', 'Investigate pediatric growth/puberty delays, PCOS, adrenal, and pituitary disorders', 'Interpret dynamic hormone panels, DEXA bone scans, and pituitary/thyroid imaging', 'Educate families gently on realistic lifelong hormone and lifestyle balance'],
    whereTheyWork: ['Multi-Specialty & Endocrine Centers', 'Dedicated Diabetes & Metabolic Institutes', 'Medical Colleges & Clinical Research'],
    careerOpportunities: ['Consultant Endocrinologist (DM/DNB)', 'Pediatric Endocrinologist', 'Diabetes Technology & Metabolic Specialist', 'Academic Hormone Researcher'],
    thingsToUnderstand: ['Requires 11.5 years in India (MBBS -> MD Medicine/Pediatrics -> DM Endocrinology).', 'Primarily an outpatient, intellectually analytical specialty with calmer night-call load than ICU/surgical branches.', 'Requires deep mastery of biochemical feedback loops rather than manual surgical procedures.'],
    coreClinicalSkillTitle: 'Hormonal Feedback Loops & Metabolic Literacy',
    coreClinicalAbout: 'Understanding negative feedback loops (Hypothalamus -> Pituitary -> Target Gland) and glucose/insulin/thyroid regulation.',
    coreClinicalWhy: 'Interpreting a TSH or cortisol value without knowing the feedback axis leads to wrong diagnoses and unnecessary lifelong pills.',
    coreClinicalWhere: 'Endocrine clinics, general OPDs, and diabetes wards.',
    coreClinicalWhatToLearn: ['Negative feedback loop (e.g., TRH -> TSH -> T3/T4)', 'Insulin vs glucagon blood-sugar regulation', 'Why timing and fasting rules matter for hormone blood tests'],
    coreClinicalGuidance: [
      { heading: '1. Always Read Hormone Pairs Together', explanation: 'Read pituitary signal + target hormone together (TSH with Free T4, LH/FSH with Estrogen/Testosterone, PTH with Calcium)—never one isolated number.', keyConcepts: ['Negative feedback', 'Hormone pairing', 'Circadian timing'] }
    ],
    coreClinicalActivity: { title: 'Thyroid & Glucose Feedback Loop Diagram', steps: ['Draw the Hypothalamus-Pituitary-Thyroid negative feedback loop and trace what happens to TSH when T4 drops vs rises.'], outcome: 'Crystal-clear hormone feedback diagram.' },
    specialtySkillTitle: 'Diabetes Tech (CGM), Thyroid/Bone Care & Lifestyle Partnership',
    specialtySkillAbout: 'Using continuous glucose trends, HbA1c, DEXA bone density, and patient-centered nutrition/exercise counseling.',
    specialtySkillWhy: 'Hormone health responds powerfully to sleep, nutrition, stress, and consistent medication timing—education is half the cure.',
    specialtySkillWhere: 'Diabetes/endocrine clinics and metabolic rehab teams.',
    specialtyWhatToLearn: ['Fasting glucose vs HbA1c vs Time-in-Range concepts', 'Calcium, Vitamin D, and DEXA osteoporosis prevention', 'Why thyroid medication timing (empty stomach) matters'],
    specialtyGuidance: [
      { heading: '1. Empowering Daily Self-Management', explanation: 'Teach diabetic and thyroid patients practical daily habits (hypoglycemia recognition, foot care, consistent pill timing) rather than handing out unexplained prescriptions.', keyConcepts: ['HbA1c & CGM', 'Hypoglycemia safety', 'Bone density protection'] }
    ],
    specialtyActivity: { title: 'Diabetes & Thyroid Fact-vs-Myth Patient Sheet', steps: ['Use WHO/ICMR diabetes and thyroid guides to debunk 4 common household myths around sugar, insulin, and thyroid tablets.'], outcome: 'Practical metabolic health brief.' },
    toolsAndDiagnostics: ['Continuous Glucose Monitors (CGM) & Insulin Pumps', 'Immunoassay Hormone Panels', 'Thyroid Ultrasound & DEXA Bone Scans', 'Dynamic Suppression/Stimulation Protocols'],
    jobDescriptionSkills: ['Diabetes & Insulin Tech Management', 'Thyroid & Parathyroid Disorders', 'Pituitary, Adrenal & Growth Care', 'Hormone Axis Interpretation', 'Metabolic Patient Education'],
    projectTitle: 'Hormone Feedback Loop & Metabolic Health Literacy Guide',
    projectPurpose: 'Connect endocrine feedback biology to accurate hormone testing and diabetes/thyroid care.',
    projectSteps: ['Diagram Hypothalamus-Pituitary-Thyroid feedback.', 'Write a plain-English guide explaining HbA1c and hypoglycemia warning signs.']
  }
];

export const MEDICAL_CAREERS: CareerPathwayDefinition[] = MEDICAL_SPECS.map(createMedicalCareer);
