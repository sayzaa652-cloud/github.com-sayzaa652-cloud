import { CareerPathwayDefinition, CareerStage, RoadmapSkillNode } from '../../types/careerRoadmapTypes';
import { buildSkillNode, ytSearchResource } from './skillLibrary';

interface EducationRoleBlueprint {
  id: string;
  title: string;
  tagline: string;
  gradeOrLevelFocus: string;
  whatIsIt: string;
  whatProfessionalsDo: string;
  dailyResponsibilities: string[];
  whereTheyWork: string[];
  relevantIndustries: string[];
  careerOpportunities: string[];
  educationalQualifications: string[];
  thingsToUnderstand: string[];
  stages: CareerStage[];
  coreDomainNode: Omit<Parameters<typeof buildSkillNode>[0], 'id' | 'stageNumber' | 'stageTitle' | 'orderInStage' | 'prerequisiteIds' | 'nextRecommendedIds'>;
  pedagogyOrResearchNode: Omit<Parameters<typeof buildSkillNode>[0], 'id' | 'stageNumber' | 'stageTitle' | 'orderInStage' | 'prerequisiteIds' | 'nextRecommendedIds'>;
  edtechOrPublishingNode: Omit<Parameters<typeof buildSkillNode>[0], 'id' | 'stageNumber' | 'stageTitle' | 'orderInStage' | 'prerequisiteIds' | 'nextRecommendedIds'>;
  careerPracticeNode: Omit<Parameters<typeof buildSkillNode>[0], 'id' | 'stageNumber' | 'stageTitle' | 'orderInStage' | 'prerequisiteIds' | 'nextRecommendedIds'>;
  jobRequirements: CareerPathwayDefinition['jobRequirements'];
  practicalProjects: CareerPathwayDefinition['practicalProjects'];
}

function buildEducationStages(focus: string, isHigherEd: boolean): CareerStage[] {
  if (isHigherEd) {
    return [
      {
        stageNumber: 1,
        title: 'Stage 1: Strong Subject Depth & Academic Writing',
        subtitle: `Build post-graduate mastery and research literacy for ${focus}`,
        summary: 'Deepen disciplinary command, critical literature reading, and structured seminar communication.',
        educationAdaptation: {
          intermediate: 'Build strong fundamentals in your chosen discipline, read beyond textbook summaries, and practice clear writing.',
          undergraduate: 'Aim for strong honours/degree grades, present seminar papers, and assist faculty on small literature reviews.',
          graduate: 'Prepare for Master’s exams, UGC-NET / CSIR-NET / GATE, or doctoral research proposals.'
        }
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Qualifying Exams & Pedagogical Design',
        subtitle: 'Clear statutory eligibility (NET/SET/Ph.D.) and design college-level courses',
        summary: 'Learn outcome-based syllabus design, university lecturing, and assessment rubrics.',
        educationAdaptation: {
          intermediate: 'Understand how university degrees, Master’s programs, and NET/Ph.D. pathways work.',
          undergraduate: 'Map eligibility rules for Assistant Professor (Master’s + UGC-NET/SET or Ph.D.) in your target subject.',
          graduate: 'Practice designing 15-week lecture plans, question banks, and seminar facilitation.'
        }
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Research, Publications & Academic Technology',
        subtitle: 'Conduct rigorous inquiry, publish peer-reviewed work, and use digital LMS tools',
        summary: 'Apply research design, citation management, statistical/qualitative tools, and hybrid LMS platforms.',
        educationAdaptation: {
          intermediate: 'Practice summarizing short articles accurately and learning basic spreadsheet/citation habits.',
          undergraduate: 'Complete an undergraduate capstone dissertation and learn citation tools like Zotero.',
          graduate: 'Publish in peer-reviewed journals, present at academic conferences, and manage LMS courses.'
        }
      },
      {
        stageNumber: 4,
        title: 'Stage 4: Academic Portfolio, Grants & Faculty Readiness',
        subtitle: 'Build teaching philosophy statements, research dossiers, and interview readiness',
        summary: 'Prepare academic CVs, demo lectures, peer-review responses, and grant/fellowship proposals.',
        educationAdaptation: {
          intermediate: 'Keep a neat folder of essays, science/commerce projects, and presentation slides.',
          undergraduate: 'Compile academic writing samples, seminar decks, and faculty reference relationships.',
          graduate: 'Assemble your Teaching Portfolio, ORCID/Google Scholar profile, and deliver mock selection-committee lectures.'
        }
      }
    ];
  }

  return [
    {
      stageNumber: 1,
      title: 'Stage 1: Subject Command & Child/Student Understanding',
      subtitle: `Master conceptual clarity and age-appropriate communication for ${focus}`,
      summary: 'Know why concepts work—not just formulas—and understand how learners of different ages absorb ideas.',
      educationAdaptation: {
        intermediate: 'Tutor younger students or peers in your strong subjects to test how clearly you explain concepts.',
        undergraduate: 'Complete a graduation degree in your teaching subject(s) while volunteering in community or school teaching.',
        graduate: 'Enrol in or complete your D.El.Ed / B.Ed degree and target CTET / State TET eligibility.'
      }
    },
    {
      stageNumber: 2,
      title: 'Stage 2: Lesson Planning & Classroom Practice',
      subtitle: 'Design structured lessons, engaging activities, and inclusive classroom routines',
      summary: 'Turn syllabus topics into 40-minute lesson plans with clear objectives, examples, and formative checks.',
      educationAdaptation: {
        intermediate: 'Practice creating 10-minute mini-lessons using real-life examples and diagrams.',
        undergraduate: 'Draft full 40-minute lesson plans with learning outcomes, warm-up hooks, and exit tickets.',
        graduate: 'Complete B.Ed school internship blocks, micro-teaching feedback, and classroom management drills.'
      }
    },
    {
      stageNumber: 3,
      title: 'Stage 3: Assessment Design & Educational Technology',
      subtitle: 'Use formative assessments, rubrics, and digital classroom tools effectively',
      summary: 'Evaluate student understanding fairly and use slides, visualizers, quizzes, and LMS tools purposefully.',
      educationAdaptation: {
        intermediate: 'Learn PowerPoint/Canva slides and Google Forms for simple practice quizzes.',
        undergraduate: 'Build competency-based rubrics, Bloom’s Taxonomy question papers, and interactive visual aids.',
        graduate: 'Run hybrid classrooms with Google Classroom, interactive simulations, and parent-teacher progress tracking.'
      }
    },
    {
      stageNumber: 4,
      title: 'Stage 4: Teaching Portfolio & School Selection Readiness',
      subtitle: 'Prepare demo classes, CTET/TET readiness, and teacher interview portfolios',
      summary: 'Demonstrate live teaching clarity, empathy, and lesson adaptability to school selection panels.',
      educationAdaptation: {
        intermediate: 'Document peer-tutoring notes and teaching aids you built.',
        undergraduate: 'Organize sample lesson plans, worksheets, and student feedback reflections.',
        graduate: 'Prepare a 15-minute live demo class, teacher CV, and scenario answers for school interviews.'
      }
    }
  ];
}

function createEducationCareer(bp: EducationRoleBlueprint, isHigherEd: boolean): CareerPathwayDefinition {
  const s1 = bp.stages[0];
  const s2 = bp.stages[1];
  const s3 = bp.stages[2];
  const s4 = bp.stages[3];

  const nodes: RoadmapSkillNode[] = [
    buildSkillNode({
      ...bp.coreDomainNode,
      id: `${bp.id}_n1`,
      stageNumber: 1,
      stageTitle: s1.title,
      orderInStage: 1,
      prerequisiteIds: [],
      nextRecommendedIds: [`${bp.id}_n2`]
    }),
    buildSkillNode({
      ...bp.pedagogyOrResearchNode,
      id: `${bp.id}_n2`,
      stageNumber: 2,
      stageTitle: s2.title,
      orderInStage: 1,
      prerequisiteIds: [`${bp.id}_n1`],
      nextRecommendedIds: [`${bp.id}_n3`]
    }),
    buildSkillNode({
      ...bp.edtechOrPublishingNode,
      id: `${bp.id}_n3`,
      stageNumber: 3,
      stageTitle: s3.title,
      orderInStage: 1,
      prerequisiteIds: [`${bp.id}_n2`],
      nextRecommendedIds: [`${bp.id}_n4`]
    }),
    buildSkillNode({
      ...bp.careerPracticeNode,
      id: `${bp.id}_n4`,
      stageNumber: 4,
      stageTitle: s4.title,
      orderInStage: 1,
      prerequisiteIds: [`${bp.id}_n3`],
      nextRecommendedIds: []
    })
  ];

  return {
    id: bp.id,
    categoryId: 'education',
    categoryLabel: 'Education',
    title: bp.title,
    tagline: bp.tagline,
    educationSystemNote: isHigherEd
      ? 'Indian higher education appointments typically follow UGC / AICTE / university norms (Master’s + UGC-NET / SET and/or Ph.D. depending on post and institution).'
      : 'Indian school teaching posts typically require NCTE-recognized teacher training (D.El.Ed / B.Ed / M.Ed) plus CTET or State TET qualification depending on the grade level.',
    about: {
      whatIsIt: bp.whatIsIt,
      whatProfessionalsDo: bp.whatProfessionalsDo,
      dailyResponsibilities: bp.dailyResponsibilities,
      whereTheyWork: bp.whereTheyWork,
      relevantIndustries: bp.relevantIndustries,
      careerOpportunities: bp.careerOpportunities,
      educationalQualifications: bp.educationalQualifications,
      thingsToUnderstandBeforeChoosing: bp.thingsToUnderstand
    },
    stages: bp.stages,
    nodes,
    jobRequirements: bp.jobRequirements,
    practicalProjects: bp.practicalProjects
  };
}

const EDUCATION_BLUEPRINTS: Array<{ isHigherEd: boolean; bp: EducationRoleBlueprint }> = [
  {
    isHigherEd: false,
    bp: {
      id: 'primary-teacher',
      title: 'Primary Teacher',
      tagline: 'Build foundational literacy, numeracy, curiosity, and joyful learning habits for Classes 1–5.',
      gradeOrLevelFocus: 'Primary Classes (Ages 6–11)',
      whatIsIt:
        'A Primary Teacher (PRT) teaches foundational subjects—typically English, regional languages, basic mathematics, environmental studies (EVS), and creative activities—to children in Classes 1 to 5.',
      whatProfessionalsDo:
        'Primary teachers build children’s core reading, writing, number sense, social habits, and emotional confidence using stories, hands-on manipulatives, songs, and structured classroom routines.',
      dailyResponsibilities: [
        'Deliver interactive 35–40 minute lessons across foundational literacy and numeracy',
        'Use visual aids, flashcards, blocks, and storytelling to explain abstract concepts concretely',
        'Observe each child’s reading fluency, handwriting, and social-emotional comfort',
        'Check notebooks/worksheets with encouraging, specific feedback',
        'Communicate student progress and attendance clearly with parents and school coordinators'
      ],
      whereTheyWork: [
        'Government Primary Schools (Kendriya Vidyalayas, State Govt Schools)',
        'Private CBSE, ICSE, IB, and State-board schools',
        'Foundational learning NGOs and EdTech curriculum teams'
      ],
      relevantIndustries: ['K-12 School Education', 'Early Childhood & Foundational Literacy', 'Educational Publishing & EdTech'],
      careerOpportunities: [
        'Primary Teacher (PRT) -> Lead Primary Coordinator',
        'Foundational Literacy & Numeracy (FLN) Specialist',
        'Curriculum Designer for Classes 1–5',
        'Primary School Vice Principal / Principal (with M.Ed / experience)'
      ],
      educationalQualifications: [
        '10+2 (Senior Secondary) with minimum required percentage (typically 50%)',
        '2-year Diploma in Elementary Education (D.El.Ed / JBT / BTC) or 4-year B.El.Ed',
        'Qualifying CTET Paper I or respective State TET (Paper I) for government & recognized schools'
      ],
      thingsToUnderstand: [
        'Teaching young children requires immense patience, vocal clarity, energy, and emotional steadiness every single day.',
        'Work extends beyond school hours into preparing worksheets, craft/TLM aids, report cards, and parent meetings.',
        'Government PRT jobs involve competitive CTET/State TET and recruitment exams, whereas private school pay varies widely by city and school tier.'
      ],
      stages: buildEducationStages('Primary Classes (1–5)', false),
      coreDomainNode: {
        title: 'Foundational Literacy, Numeracy & Child Psychology',
        level: 'Foundation',
        estimatedDuration: '3–4 Weeks',
        aboutSkill:
          'Understanding how 6–11 year olds learn phonics, reading comprehension, place value, and basic arithmetic through concrete-to-abstract steps.',
        whyItMatters:
          'If a child misses reading fluency or number sense in Classes 1–3, they struggle in every future grade. Strong pedagogical content knowledge lets you spot misconceptions early.',
        whereUsedInRealWork:
          'Used daily when introducing phonics blends, subtraction with borrowing, or environmental science activities.',
        whatToLearn: [
          'Phonics, sight words, and reading comprehension strategies',
          'Concrete-Pictorial-Abstract (CPA) approach for primary math',
          'Attention spans and developmental milestones of ages 6–11'
        ],
        learningGuidance: [
          {
            heading: '1. Concrete-Pictorial-Abstract (CPA) Math',
            explanation:
              'Start with physical objects (pebbles, bundles of 10 sticks), move to drawings/number lines, and only then teach written symbols like 24 + 18.',
            keyConcepts: ['Place value blocks', 'Number lines', 'Word-problem storytelling']
          },
          {
            heading: '2. Structured Reading & Phonics',
            explanation:
              'Combine letter-sound mapping (phonics), read-aloud storytelling, and simple comprehension questions so children understand what they read rather than memorizing.',
            keyConcepts: ['Phonemic awareness', 'Guided reading', 'Picture-based vocabulary']
          }
        ],
        freeResources: [
          { title: 'DIKSHA FLN & NCERT Modules', provider: 'NCERT / MoE India', url: 'https://diksha.gov.in/', resourceType: 'Free Course' },
          { title: 'NIPUN Bharat Foundational Literacy Guide', provider: 'Ministry of Education', url: 'https://www.education.gov.in/', resourceType: 'Guide' },
          ytSearchResource('Foundational Literacy and Numeracy Teaching Methods', 'primary teacher foundational literacy numeracy CPA method teaching')
        ],
        practicalActivity: {
          title: 'Design a Concrete-to-Abstract Math Mini-Lesson',
          steps: [
            'Choose Class 2 "Subtraction with Regrouping" or Class 3 "Fractions".',
            'List 2 everyday items (e.g. paper strips or pencils) to demonstrate the concept before writing numbers on the board.'
          ],
          outcome: 'A clear 15-minute hands-on primary explanation script.'
        },
        handsOnProjectId: 'prt-proj-1',
        jobDescriptionRelevance:
          'PRT job postings emphasize FLN mastery, activity-based learning, phonics, and warm child-centric communication.'
      },
      pedagogyOrResearchNode: {
        title: 'Activity-Based Lesson Planning & Classroom Routines',
        level: 'Intermediate',
        estimatedDuration: '3–4 Weeks',
        aboutSkill:
          'Structuring 35-minute lessons with attention hooks, interactive group work, smooth transitions, and positive behavior guidance.',
        whyItMatters:
          'Young learners lose focus quickly without clear routines and varied activities; structured planning keeps classrooms joyful and calm.',
        whereUsedInRealWork:
          'Morning circle time, managing 30–40 children smoothly during activities, and handling mixed-pace learners.',
        whatToLearn: [
          '5E / 3-part primary lesson plan (Hook, Guided Practice, Independent Activity)',
          'Positive reinforcement and attention signals (call-and-response, visual timers)',
          'Low-cost Teaching-Learning Materials (TLM) from paper, cardboard, and daily objects'
        ],
        learningGuidance: [
          {
            heading: '1. Positive Classroom Management',
            explanation:
              'Establish 4 simple, positively phrased rules ("Raise hand to speak", "Listen when peers share") and predictable transition cues instead of shouting.',
            keyConcepts: ['Call-and-response cues', 'Seating & grouping', 'Respectful redirection']
          },
          {
            heading: '2. Low-Cost TLM Creation',
            explanation:
              'Flashcards, fraction wheels, and word walls engage visual and kinesthetic learners at almost zero cost.',
            keyConcepts: ['Flashcard games', 'Story props', 'Peer pair-share']
          }
        ],
        freeResources: [
          { title: 'NCERT Primary Pedagogy Resources', provider: 'NCERT', url: 'https://ncert.nic.in/', resourceType: 'Official Docs' },
          ytSearchResource('Primary Classroom Management & Lesson Planning', 'primary school classroom management techniques lesson planning India')
        ],
        practicalActivity: {
          title: 'Create 1 Full 35-Minute Lesson Plan + TLM',
          steps: [
            'Draft a Class 4 EVS or English lesson plan with minute-by-minute timing.',
            'Include 1 interactive game/TLM and 3 quick check-for-understanding questions.'
          ],
          outcome: 'Complete classroom-ready primary lesson plan.'
        },
        handsOnProjectId: 'prt-proj-2',
        jobDescriptionRelevance:
          'Schools observe lesson structure, TLM creativity, and calm classroom control during PRT demo classes.'
      },
      edtechOrPublishingNode: {
        title: 'Formative Assessment & Digital Teaching Aids',
        level: 'Intermediate',
        estimatedDuration: '2–3 Weeks',
        aboutSkill:
          'Checking student learning gently through observations, oral reading, worksheets, and beginner-friendly visual slides/quizzes.',
        whyItMatters:
          'Primary assessment is meant to support growth—not create exam fear—and modern schools expect teachers to use slides and parent portals confidently.',
        whereUsedInRealWork:
          'Preparing illustrated worksheets, continuous comprehensive evaluation (CCE) checklists, and parent-teacher meeting summaries.',
        whatToLearn: [
          'Observation checklists and rubric-based grading for Classes 1–5',
          'Creating clean, large-font visual slides and printable worksheets',
          'Communicating strengths and support areas tactfully to parents'
        ],
        learningGuidance: [
          {
            heading: '1. Observation & Diagnostic Checklists',
            explanation:
              'Track simple skills (e.g., reads 45 words/min, solves 2-digit word problems) so parent meetings are factual and constructive.',
            keyConcepts: ['Skill checklists', 'Remedial grouping', 'Sandwich feedback for parents']
          }
        ],
        freeResources: [
          { title: 'Google for Education Teacher Center', provider: 'Google', url: 'https://edu.google.com/for-educators/training-resources/', resourceType: 'Free Course' },
          ytSearchResource('Interactive Worksheets & Slides for Primary Teachers', 'how to make interactive worksheets slides primary school teachers')
        ],
        practicalActivity: {
          title: 'Build an Illustrated Worksheet & Assessment Checklist',
          steps: [
            'Design a 1-page printable worksheet with 5 graded questions (easy to challenge).',
            'Write a 4-criterion observation rubric to track student mastery.'
          ],
          outcome: 'Clean primary worksheet and parent-ready rubric.'
        },
        jobDescriptionRelevance:
          'Modern schools list digital worksheet design, CCE documentation, and parent communication as core PRT expectations.'
      },
      careerPracticeNode: {
        title: 'Live Demo Class, CTET Prep & Teaching Portfolio',
        level: 'Advanced',
        estimatedDuration: '3–4 Weeks',
        aboutSkill:
          'Presenting a confident 15-minute demo lesson, organizing your teaching portfolio, and preparing for CTET/TET and school interviews.',
        whyItMatters:
          'Almost every school hiring process includes a written screening or CTET check followed by a live demo class in front of coordinators or students.',
        whereUsedInRealWork:
          'School recruitment drives, KVS/DSSSB/State PRT interviews, and private school demo lessons.',
        whatToLearn: [
          'Structuring a memorable 15-minute demo class (hook, activity, recap)',
          'Answering scenario interview questions (handling shy learners, parent complaints)',
          'Understanding CTET Paper I domains (Child Development, Pedagogy, Languages, Math, EVS)'
        ],
        learningGuidance: [
          {
            heading: '1. Acing the 15-Minute Demo Class',
            explanation:
              'Pick one narrow topic, smile, write neatly on the board, ask open-ended questions, and involve the audience as learners rather than lecturing nonstop.',
            keyConcepts: ['Board hygiene', 'Voice modulation', 'Student engagement', 'Time management']
          }
        ],
        freeResources: [
          { title: 'CTET Official Information & Syllabus', provider: 'CBSE CTET', url: 'https://ctet.nic.in/', resourceType: 'Official Docs' },
          ytSearchResource('Primary Teacher Demo Class & Interview Tips', 'primary teacher demo class tips interview questions India')
        ],
        practicalActivity: {
          title: 'Record & Review a 10-Minute Demo Lesson',
          steps: [
            'Deliver a 10-minute lesson using your lesson plan and TLM in front of family/friends or on camera.',
            'Review clarity, board readability, pacing, and questioning.'
          ],
          outcome: 'Polished demo lesson and interview-ready teacher portfolio.'
        },
        handsOnProjectId: 'prt-proj-2',
        jobDescriptionRelevance:
          'Directly prepares candidates for PRT demo observations and CTET/State TET verification.'
      },
      jobRequirements: {
        jobDescriptionSkills: ['Foundational Literacy & Numeracy (FLN)', 'Activity-Based Lesson Planning', 'Classroom Management', 'Parent Communication', 'Assessment Checklists'],
        technicalSkills: ['Phonics & Reading Pedagogy', 'CPA Primary Math', 'Board Presentation', 'Worksheet & TLM Design'],
        softSkills: ['Patience & Empathy', 'Clear Voice Modulation', 'Classroom Energy', 'Conflict De-escalation'],
        softwareAndTools: ['PowerPoint / Canva', 'Google Classroom / Forms', 'DIKSHA / NCERT e-Content', 'MS Word / Sheets'],
        commonResponsibilities: ['Teaching Classes 1–5', 'Maintaining attendance & CCE logs', 'Preparing TLMs', 'Conducting PTMs', 'Supervising co-curricular activities'],
        typicalWorkTasks: ['Conducting morning reading circles', 'Checking 35+ notebooks daily', 'Adapting worksheets for slower readers'],
        qualificationsNeeded: ['10+2 + D.El.Ed / B.El.Ed (NCTE-recognized)', 'CTET Paper I or State TET Paper I'],
        waysToDemonstrateCompetency: ['2–3 sample lesson plans with homemade TLMs', '10-minute recorded or live demo lesson', 'Volunteer tutoring log or B.El.Ed/D.El.Ed internship certificate'],
        honestyNote: 'Eligibility rules (percentage cutoffs, TET validity, state norms) are set by NCTE, CBSE/State boards, and hiring schools—no roadmap guarantees placement.'
      },
      practicalProjects: [
        {
          id: 'prt-proj-1',
          title: 'Foundational Literacy & Numeracy (FLN) Activity Kit',
          level: 'Beginner',
          purpose: 'Demonstrate ability to teach reading and core number concepts concretely without rote memorization.',
          skillsRequired: ['Phonics', 'CPA Math', 'TLM Design'],
          instructions: 'Build a reusable mini-kit for either Class 2 Math or Class 1–2 English.',
          stepsToComplete: [
            'Pick one core concept (e.g., Place Value or Short Vowel Blends).',
            'Create 10 tactile flashcards or paper manipulatives.',
            'Write a 1-page teacher guide explaining how a 7-year-old uses the kit in 15 minutes.'
          ],
          toolsRequired: ['Cardstock/Paper', 'Markers', 'Canva or Word (for printable sheets)'],
          whatYouWillLearn: ['Translating abstract primary concepts into playful, concrete activities.'],
          whatYouCanDemonstrate: 'Tangible Teaching-Learning Material (TLM) ready to bring to any PRT interview.'
        },
        {
          id: 'prt-proj-2',
          title: '5-Day Primary Unit Plan & Demo Class Pack',
          level: 'Intermediate',
          purpose: 'Show school coordinators that you can sequence an entire week of lessons smoothly.',
          skillsRequired: ['Lesson Planning', 'Formative Assessment', 'Slide/Worksheet Design'],
          instructions: 'Plan a 5-day unit for Class 4 EVS or Math.',
          stepsToComplete: [
            'Define clear learning outcomes for each of the 5 days.',
            'Attach 1 printable worksheet and 1 parent summary note.',
            'Rehearse Day 1 as a 15-minute live demo lesson.'
          ],
          toolsRequired: ['Google Docs / MS Word', 'Canva / PowerPoint'],
          whatYouWillLearn: ['Pacing a syllabus unit with hooks, practice, and gentle assessment.'],
          whatYouCanDemonstrate: 'Complete week-long teaching dossier for interviews.'
        }
      ]
    }
  },
  {
    isHigherEd: false,
    bp: {
      id: 'school-teacher',
      title: 'School Teacher',
      tagline: 'Guide middle-school learners (Classes 6–10) with structured subject teaching, engagement, and mentoring.',
      gradeOrLevelFocus: 'Middle & Secondary School (Classes 6–10)',
      whatIsIt:
        'A School Teacher (commonly TGT — Trained Graduate Teacher for Classes 6–10) teaches core school subjects such as Mathematics, Science, Social Science, or Languages to pre-teens and adolescents.',
      whatProfessionalsDo:
        'They bridge primary basics and high-school rigor—explaining concepts conceptually, running class discussions and lab demonstrations, designing balanced tests, and mentoring adolescents during crucial academic years.',
      dailyResponsibilities: [
        'Teach 4–6 periods daily across Classes 6–10 following NCERT/State/ICSE curriculum frameworks',
        'Design unit plans, lab/map/reading activities, and homework assignments',
        'Grade tests and maintain continuous academic progress trackers',
        'Manage adolescent classroom dynamics fairly and encourage participation',
        'Collaborate with fellow subject teachers, counselors, and parents'
      ],
      whereTheyWork: [
        'CBSE, ICSE, IB, and State Government / Private High Schools',
        'Residential schools (JNV, Sainik Schools, private academies)',
        'Curriculum content and academic coaching teams'
      ],
      relevantIndustries: ['Secondary School Education', 'EdTech & Test Prep Content', 'Educational Assessment Boards'],
      careerOpportunities: [
        'Trained Graduate Teacher (TGT) -> Subject Coordinator / HOD',
        'Post Graduate Teacher (PGT) after Master’s degree',
        'Academic Vice Principal / Principal',
        'Assessment & Question-Paper Designer'
      ],
      educationalQualifications: [
        'Bachelor’s degree (B.A. / B.Sc. / B.Com) with relevant teaching subjects',
        'Bachelor of Education (B.Ed) from an NCTE-recognized institution (or 4-year Integrated ITEP)',
        'CTET Paper II or State TET Paper II for TGT eligibility'
      ],
      thingsToUnderstand: [
        'Classes 6–10 students span wide learning speeds and adolescent emotional shifts; fairness and clarity earn student respect.',
        'Board exam pressure in Classes 9–10 requires balancing conceptual understanding with structured answer-writing practice.',
        'Regular grading, lesson prep, and school duties require strong time organization.'
      ],
      stages: buildEducationStages('Middle & Secondary Classes (6–10)', false),
      coreDomainNode: {
        title: 'Conceptual Subject Mastery (Classes 6–10)',
        level: 'Foundation',
        estimatedDuration: '3–4 Weeks',
        aboutSkill:
          'Deep mastery of your teaching subjects beyond textbook answers so you can answer unexpected "why?" questions clearly.',
        whyItMatters:
          'Secondary students quickly spot superficial memorization. Knowing real-world links and common student misconceptions makes every class engaging.',
        whereUsedInRealWork:
          'Explaining algebraic thinking, chemical equations, civics debates, or essay structuring to Class 6–10 learners.',
        whatToLearn: [
          'Connecting Class 6–10 concepts across grades (vertical progression)',
          'Identifying top 5 student misconceptions in your subject',
          'Using real-life analogies and visual diagrams'
        ],
        learningGuidance: [
          {
            heading: '1. Mapping Concept Progression',
            explanation:
              'Trace how a topic grows from Class 6 to Class 10 (for instance, Ratios → Linear Equations → Quadratic Equations) so you know what prior knowledge students need.',
            keyConcepts: ['Vertical alignment', 'Diagnostic warm-ups', 'Concept bridges']
          }
        ],
        freeResources: [
          { title: 'NCERT Textbooks & Exemplar Problems', provider: 'NCERT', url: 'https://ncert.nic.in/textbook.php', resourceType: 'Official Docs' },
          ytSearchResource('Conceptual Teaching Strategies for High School', 'effective middle high school teaching strategies conceptual clarity')
        ],
        practicalActivity: {
          title: 'Misconception & Analogy Sheet',
          steps: [
            'Pick 3 tricky topics from Class 8–9 in your subject.',
            'Write the common student mistake for each and a clear 3-sentence real-life analogy to fix it.'
          ],
          outcome: 'Targeted misconception toolkit for secondary teaching.'
        },
        handsOnProjectId: 'tgt-proj-1',
        jobDescriptionRelevance:
          'TGT interviews routinely test conceptual depth on Class 8–10 topics.'
      },
      pedagogyOrResearchNode: {
        title: 'Structured Lesson Planning & Adolescent Classroom Management',
        level: 'Intermediate',
        estimatedDuration: '3–4 Weeks',
        aboutSkill:
          'Designing 40-minute secondary classes that blend concise explanation, guided practice, questioning, and respectful discipline.',
        whyItMatters:
          'Teenagers disengage during monotonous lectures; structured questioning and clear expectations maintain focus and mutual respect.',
        whereUsedInRealWork:
          'Daily 40-minute lessons, managing mixed-ability classrooms, and group discussions.',
        whatToLearn: [
          'Bloom’s Taxonomy learning objectives (Remember → Apply → Analyze)',
          'Think-Pair-Share and cold-calling politely to include quiet students',
          'Fair, consistent classroom routines and de-escalation'
        ],
        learningGuidance: [
          {
            heading: '1. Active 40-Minute Pacing',
            explanation:
              'Avoid talking for 35 minutes straight: use 10 min hook/explanation, 15 min guided problems/discussion, 10 min independent practice, and a 5 min exit check.',
            keyConcepts: ['10-15-10-5 pacing', 'Think-Pair-Share', 'Exit tickets']
          }
        ],
        freeResources: [
          { title: 'CBSE Pedagogy & Experiential Learning Handbook', provider: 'CBSE Academic', url: 'https://cbseacademic.nic.in/', resourceType: 'Guide' },
          ytSearchResource('B.Ed Micro Teaching & Secondary Lesson Planning', 'B.Ed lesson plan format Bloom taxonomy secondary school teaching')
        ],
        practicalActivity: {
          title: 'Write 2 Bloom-Aligned Secondary Lesson Plans',
          steps: [
            'Draft a Class 8 and a Class 10 lesson plan using active verbs (explain, compare, solve, justify).',
            'Add a 3-minute exit ticket prompt at the end.'
          ],
          outcome: 'Two interview-ready TGT lesson plans.'
        },
        handsOnProjectId: 'tgt-proj-2',
        jobDescriptionRelevance:
          'B.Ed training and TGT job descriptions emphasize Bloom’s Taxonomy lesson plans and inclusive classroom management.'
      },
      edtechOrPublishingNode: {
        title: 'Competency-Based Assessment & EdTech Integration',
        level: 'Intermediate',
        estimatedDuration: '2–3 Weeks',
        aboutSkill:
          'Creating balanced question papers (recall, application, case-based) and using digital tools (PhET, GeoGebra, Google Forms, slides) meaningfully.',
        whyItMatters:
          'Modern boards (NEP 2020 / CBSE / ICSE) emphasize competency and case-based questions over rote recall, alongside digital classroom fluency.',
        whereUsedInRealWork:
          'Setting unit tests, building visual slides, running auto-graded formative quizzes, and tracking class averages in Excel.',
        whatToLearn: [
          'Blueprinting a 40-mark question paper across difficulty levels',
          'Writing clear marking rubrics for descriptive answers',
          'Using PhET/GeoGebra/Canva/Google Classroom to visualize concepts'
        ],
        learningGuidance: [
          {
            heading: '1. Balanced Question Paper Blueprints',
            explanation:
              'Map every question to a chapter, cognitive skill (Knowledge, Understanding, Application), and mark weightage so tests are fair and diagnostic.',
            keyConcepts: ['Test blueprint table', 'Case-based questions', 'Marking scheme']
          }
        ],
        freeResources: [
          { title: 'PhET Interactive Simulations', provider: 'University of Colorado', url: 'https://phet.colorado.edu/', resourceType: 'Free Course' },
          ytSearchResource('Competency Based Question Paper Design & EdTech Tools', 'competency based assessment blueprint teachers EdTech tools')
        ],
        practicalActivity: {
          title: 'Design a 25-Mark Competency Test + Marking Key',
          steps: [
            'Create a balanced 25-mark unit test with MCQs, short-answer, and 1 case-based question.',
            'Write a clear step-by-step marking scheme.'
          ],
          outcome: 'Fair, board-aligned assessment package.'
        },
        jobDescriptionRelevance:
          'Schools value teachers who can design competency-based assessments and integrate visual EdTech tools.'
      },
      careerPracticeNode: {
        title: 'Demo Lesson, CTET Paper II & Mentoring Portfolio',
        level: 'Advanced',
        estimatedDuration: '3–4 Weeks',
        aboutSkill:
          'Preparing a crisp board-work demo class, CTET Paper II readiness, and student mentoring strategies for TGT roles.',
        whyItMatters:
          'Selection committees test both subject accuracy and how calmly you handle student questions during a live demo.',
        whereUsedInRealWork:
          'School demo classes, KVS/NVS/State TGT selection, and teacher appraisals.',
        whatToLearn: [
          'Clean blackboard/whiteboard organization (date, topic, structured columns)',
          'Checking student comprehension mid-lesson without embarrassing mistakes',
          'Handling parent conversations around adolescent study habits'
        ],
        learningGuidance: [
          {
            heading: '1. Board Organization & Questioning',
            explanation:
              'Divide the board into Definition/Core Steps on the left and Worked Examples/Key Terms on the right so students take clean notes.',
            keyConcepts: ['Structured board layout', 'Wait time after questions', 'Constructive feedback']
          }
        ],
        freeResources: [
          { title: 'CBSE Academic & Teacher Training Portal', provider: 'CBSE', url: 'https://cbseacademic.nic.in/', resourceType: 'Official Docs' },
          ytSearchResource('TGT Teacher Interview & Demo Class Preparation', 'TGT school teacher demo class interview questions tips')
        ],
        practicalActivity: {
          title: 'Deliver a 15-Minute Class 9/10 Demo Lesson',
          steps: [
            'Teach one concept with a 2-minute hook, structured board work, and 2 application questions.',
            'Note 2 improvements after reviewing your pacing.'
          ],
          outcome: 'Confident, job-ready secondary demo presentation.'
        },
        handsOnProjectId: 'tgt-proj-2',
        jobDescriptionRelevance:
          'Directly prepares graduates for TGT school demos and interviews.'
      },
      jobRequirements: {
        jobDescriptionSkills: ['Subject Mastery (Classes 6–10)', 'Lesson Planning', 'Competency-Based Testing', 'Classroom Management', 'Student Mentoring'],
        technicalSkills: ['Curriculum Alignment (NCERT/State)', 'Question Paper Blueprinting', 'Lab/Activity Facilitation', 'Gradebook Analysis'],
        softSkills: ['Adolescent Empathy', 'Clear Communication', 'Fairness & Consistency', 'Team Collaboration'],
        softwareAndTools: ['Google Classroom / MS Teams', 'PowerPoint / Canva', 'Excel Gradebooks', 'PhET / GeoGebra'],
        commonResponsibilities: ['Teaching 4–6 daily periods', 'Checking tests and assignments', 'Invigilating exams', 'Leading parent-teacher meetings'],
        typicalWorkTasks: ['Preparing weekly lesson plans', 'Running remedial help sessions', 'Maintaining attendance and marks registers'],
        qualificationsNeeded: ['Bachelor’s degree in relevant subject + B.Ed (or 4-yr ITEP)', 'CTET Paper II / State TET Paper II'],
        waysToDemonstrateCompetency: ['Unit plans + competency test blueprint', 'Live/recorded 15-minute demo class', 'B.Ed school internship evaluation'],
        honestyNote: 'Government and private school eligibility depends on NCTE/board rules and competitive exam/demo performance.'
      },
      practicalProjects: [
        {
          id: 'tgt-proj-1',
          title: 'Misconception-Busting Visual Study Guide (Classes 8–10)',
          level: 'Beginner',
          purpose: 'Show deep conceptual clarity by tackling topics students usually memorize blindly.',
          skillsRequired: ['Subject Mastery', 'Visual Diagrams', 'Pedagogical Clarity'],
          instructions: 'Pick a high-failure chapter in your subject and create a 3-page visual teacher guide.',
          stepsToComplete: [
            'List the 4 most common student mistakes.',
            'Explain the "why" behind each rule using diagrams or everyday examples.',
            'Include 5 progressive practice questions with hints.'
          ],
          toolsRequired: ['Docs / Canva', 'GeoGebra or Diagrams (if STEM)'],
          whatYouWillLearn: ['Anticipating student confusion before entering the classroom.'],
          whatYouCanDemonstrate: 'Subject mastery sample for school hiring committees.'
        },
        {
          id: 'tgt-proj-2',
          title: 'Complete Secondary Unit Plan, EdTech Demo & Test Blueprint',
          level: 'Intermediate',
          purpose: 'Demonstrate end-to-end readiness for planning, teaching, and evaluating a school chapter.',
          skillsRequired: ['Lesson Planning', 'Bloom’s Taxonomy', 'Assessment Design'],
          instructions: 'Bundle 3 sequential lesson plans, 1 visual slide deck, and 1 25-mark unit test with answer key.',
          stepsToComplete: [
            'Write 3 progressive 40-minute lesson plans.',
            'Build an 8-slide visual deck embedding a free interactive simulation or map.',
            'Attach a balanced 25-mark test blueprint and marking rubric.'
          ],
          toolsRequired: ['PowerPoint / Google Slides', 'Google Forms / Docs'],
          whatYouWillLearn: ['Connecting daily teaching directly to fair assessment.'],
          whatYouCanDemonstrate: 'Professional TGT teaching portfolio.'
        }
      ]
    }
  },
  {
    isHigherEd: false,
    bp: {
      id: 'subject-specialist-teacher',
      title: 'Subject Specialist Teacher',
      tagline: 'Deliver deep, hands-on specialist instruction across STEM labs, languages, arts, or competitive foundations.',
      gradeOrLevelFocus: 'Specialist Subject Track (Middle to Senior Grades)',
      whatIsIt:
        'A Subject Specialist Teacher focuses deeply on one specialized domain—such as STEM Labs/Coding, Olympiad Math, English Communication, Accountancy, or Special Education—often working across multiple grades or specialized programs.',
      whatProfessionalsDo:
        'They design specialized curricula, lead practical workshops or lab inquiries, diagnose individual learning gaps in their niche, and mentor motivated or struggling learners with tailored resources.',
      dailyResponsibilities: [
        'Teach specialized subject blocks, lab practicums, or enrichment clinics across grades',
        'Curate custom problem sets, experiments, or language immersion activities',
        'Assess individual skill gaps and create targeted remediation or enrichment plans',
        'Mentor students for subject fairs, Olympiads, or portfolio showcases',
        'Train or collaborate with generalist teachers on specialist best practices'
      ],
      whereTheyWork: [
        'Progressive K-12 schools with specialist labs/centers',
        'EdTech live-learning platforms & specialized academies',
        'Curriculum R&D organizations and NGO learning centers'
      ],
      relevantIndustries: ['Specialized School Education', 'STEM & Coding Labs', 'Language & Test-Prep Academies'],
      careerOpportunities: [
        'Lead Subject Specialist -> Head of Department (HOD)',
        'Curriculum Architect / Assessment Lead in EdTech',
        'Academic Coach & Teacher Trainer',
        'Independent Subject Academy Founder'
      ],
      educationalQualifications: [
        'Bachelor’s or Master’s degree with strong specialization in the target discipline',
        'B.Ed or specialized teaching/pedagogy certification (e.g., TESOL/CELTA for English, STEM lab certs)',
        'Strong demonstrable portfolio of lesson modules, labs, or student outcomes'
      ],
      thingsToUnderstand: [
        'Specialists are judged by measurable depth—surface familiarity is not enough when students or parents ask advanced questions.',
        'You often teach across multiple age groups in the same day, requiring quick shifts in tone and pacing.',
        'Staying current with modern tools (simulations, coding kits, diagnostic rubrics) keeps your niche valuable.'
      ],
      stages: buildEducationStages('Subject Specialist Teaching', false),
      coreDomainNode: {
        title: 'Advanced Domain Depth & Inquiry Pedagogy',
        level: 'Foundation',
        estimatedDuration: '3–4 Weeks',
        aboutSkill:
          'Going beyond standard textbook examples to understand derivations, historical/real-world context, and multi-level problem solving in one focus subject.',
        whyItMatters:
          'Subject specialists serve as the school’s go-to expert when students seek deeper challenges or hands-on clarity.',
        whereUsedInRealWork:
          'Designing lab inquiries, Olympiad/enrichment clubs, or bilingual grammar clinics.',
        whatToLearn: [
          'Inquiry-based teaching (posing problems before formulas)',
          'Designing tiered problems (Core, Challenge, Extension)',
          'Connecting subject ideas to modern careers'
        ],
        learningGuidance: [
          {
            heading: '1. Tiered Differentiation in One Subject',
            explanation:
              'Design every practice set with three tiers: Core (mastery for all), Application (real-world scenario), and Stretch (deep reasoning) so every learner grows.',
            keyConcepts: ['Inquiry prompts', 'Tiered problem sets', 'Diagnostic questioning']
          }
        ],
        freeResources: [
          { title: 'Khan Academy Subject Mastery', provider: 'Khan Academy', url: 'https://www.khanacademy.org/', resourceType: 'Free Course' },
          ytSearchResource('Inquiry Based Subject Teaching Strategies', 'inquiry based learning subject specialist teacher differentiation')
        ],
        practicalActivity: {
          title: 'Create a 3-Tier Problem & Activity Bank',
          steps: [
            'Pick one signature topic in your specialty.',
            'Write 3 Core tasks, 2 Real-World Application tasks, and 1 Stretch inquiry challenge with full solutions.'
          ],
          outcome: 'Differentiated specialist resource bank.'
        },
        handsOnProjectId: 'sst-proj-1',
        jobDescriptionRelevance:
          'Specialist roles require differentiated materials for varied learner speeds.'
      },
      pedagogyOrResearchNode: {
        title: 'Custom Curriculum & Lab/Workshop Design',
        level: 'Intermediate',
        estimatedDuration: '3–4 Weeks',
        aboutSkill:
          'Building multi-week modules, lab guides, or skill clinics from scratch when standard textbooks are insufficient.',
        whyItMatters:
          'Specialist teachers frequently own club curricula, bridge courses, or practical lab tracks.',
        whereUsedInRealWork:
          'Designing a 6-week coding/robotics lab, English speaking bootcamp, or bridge math module.',
        whatToLearn: [
          'Backward Design (Define final student skill -> design rubric -> plan weekly workshops)',
          'Writing clear lab/activity safety and step-by-step student sheets',
          'Managing hands-on group stations efficiently'
        ],
        learningGuidance: [
          {
            heading: '1. Backward Design for Specialist Modules',
            explanation:
              'Start by asking: "What should students actually be able to build, solve, or explain at the end of 4 weeks?" Then sequence mini-lessons backward from that goal.',
            keyConcepts: ['Backward design', 'Student lab sheets', 'Station rotation']
          }
        ],
        freeResources: [
          { title: 'Understanding by Design Overview', provider: 'ASCD / Open Guides', url: 'https://cft.vanderbilt.edu/guides-sub-pages/understanding-by-design/', resourceType: 'Guide' },
          ytSearchResource('Backward Design Curriculum Planning for Teachers', 'backward design curriculum planning teachers tutorial')
        ],
        practicalActivity: {
          title: 'Design a 4-Week Specialist Workshop Outline',
          steps: [
            'Define a clear student capstone outcome for a 4-week specialist module.',
            'Outline weekly topics, materials needed, and a 4-point completion rubric.'
          ],
          outcome: 'Ready-to-pitch specialist curriculum module.'
        },
        handsOnProjectId: 'sst-proj-2',
        jobDescriptionRelevance:
          'Curriculum design and hands-on lab leadership distinguish specialists from general instructors.'
      },
      edtechOrPublishingNode: {
        title: 'Diagnostic Error Analysis & Specialist EdTech',
        level: 'Intermediate',
        estimatedDuration: '2–3 Weeks',
        aboutSkill:
          'Using spreadsheets, quizzes, and domain software to track individual student error patterns and tailor remediation.',
        whyItMatters:
          'Tracking exactly which sub-skill a student misses saves weeks of unfocused re-teaching.',
        whereUsedInRealWork:
          'Building item-analysis sheets in Excel/Sheets and running interactive domain simulations.',
        whatToLearn: [
          'Question-wise item analysis in Excel/Google Sheets',
          'Targeted micro-remediation groups',
          'Domain-specific software (GeoGebra, Scratch/Python, Canva, audio/language labs)'
        ],
        learningGuidance: [
          {
            heading: '1. Item-Level Error Tracking',
            explanation:
              'Instead of looking only at total scores (e.g. 62%), check which specific sub-skill caused 70% of errors across the class and reteach just that link.',
            keyConcepts: ['Error pattern matrix', 'Targeted reteach', 'Interactive tools']
          }
        ],
        freeResources: [
          { title: 'GeoGebra Teaching Resources', provider: 'GeoGebra', url: 'https://www.geogebra.org/', resourceType: 'Free Course' },
          ytSearchResource('Student Assessment Data Analysis in Excel for Teachers', 'how teachers analyze student test scores Excel Google Sheets')
        ],
        practicalActivity: {
          title: 'Build a Mock Class Error-Analysis Sheet',
          steps: [
            'Create a 15-student x 6-skill score table in Excel or Google Sheets.',
            'Use AVERAGE and COUNTIF to flag the top 2 skills needing class revision.'
          ],
          outcome: 'Data-driven remediation tracker.'
        },
        jobDescriptionRelevance:
          'Data-informed remediation is a key expectation in specialist and EdTech teaching roles.'
      },
      careerPracticeNode: {
        title: 'Specialist Showcase, Demo Workshop & Interview Prep',
        level: 'Advanced',
        estimatedDuration: '3 Weeks',
        aboutSkill:
          'Presenting your specialist modules, student project rubrics, and live workshop facilitation to school leaders or EdTech panels.',
        whyItMatters:
          'Hiring panels want proof you can spark curiosity and handle deep questions live.',
        whereUsedInRealWork:
          'Specialist teaching interviews, EdTech demo rounds, and HOD promotions.',
        whatToLearn: [
          'Running an engaging 20-minute hands-on demo workshop',
          'Presenting sample student deliverables and rubrics',
          'Explaining how your niche integrates with core school subjects'
        ],
        learningGuidance: [
          {
            heading: '1. Show, Don’t Just Tell',
            explanation:
              'Bring a clean digital or printed portfolio containing 1 module blueprint, 1 tiered worksheet, and 1 interactive demo activity.',
            keyConcepts: ['Workshop facilitation', 'Portfolio walkthrough', 'Cross-subject links']
          }
        ],
        freeResources: [
          ytSearchResource('Subject Specialist Teacher Demo & Curriculum Portfolio', 'how to build teaching portfolio demo lesson interview')
        ],
        practicalActivity: {
          title: 'Assemble Your Specialist Teaching Dossier',
          steps: [
            'Combine your 4-week module, 3-tier activity set, and rubric into one clean PDF/Notion link.',
            'Practice a 3-minute pitch explaining who the module helps.'
          ],
          outcome: 'Complete specialist hiring portfolio.'
        },
        handsOnProjectId: 'sst-proj-2',
        jobDescriptionRelevance:
          'Equips candidates to stand out in specialist and curriculum-lead interviews.'
      },
      jobRequirements: {
        jobDescriptionSkills: ['Deep Subject Expertise', 'Custom Module Design', 'Differentiated Instruction', 'Diagnostic Error Analysis', 'Workshop Facilitation'],
        technicalSkills: ['Curriculum Mapping (Backward Design)', 'Lab / Simulation Tools', 'Assessment Analytics', 'Rubric Creation'],
        softSkills: ['Passion for the Discipline', 'Adaptive Communication', 'Mentorship', 'Cross-Teacher Collaboration'],
        softwareAndTools: ['Domain Tools (GeoGebra / Python / Lab Sims)', 'Excel / Google Sheets', 'LMS Platforms', 'Canva / Slides'],
        commonResponsibilities: ['Delivering specialist classes & labs', 'Designing enrichment/remedial modules', 'Mentoring student competitions', 'Tracking skill mastery'],
        typicalWorkTasks: ['Writing tiered practice sheets', 'Setting up lab equipment or digital sandboxes', 'Reviewing item-level test trends'],
        qualificationsNeeded: ['Bachelor’s / Master’s in specialty field + B.Ed or specialist teaching certification'],
        waysToDemonstrateCompetency: ['4-week custom module plan', 'Tiered activity & rubric pack', 'Live workshop demo'],
        honestyNote: 'Requirements vary across K-12 schools, STEM labs, and EdTech companies.'
      },
      practicalProjects: [
        {
          id: 'sst-proj-1',
          title: '3-Tier Differentiated Problem & Activity Bank',
          level: 'Beginner',
          purpose: 'Show how you support struggling students and challenge advanced learners on the same topic.',
          skillsRequired: ['Differentiation', 'Subject Depth', 'Solution Writing'],
          instructions: 'Build a structured practice bank for one specialist topic.',
          stepsToComplete: [
            'Write 3 Core, 2 Application, and 1 Extension challenge task.',
            'Include step-by-step hints and common pitfall notes.'
          ],
          toolsRequired: ['Google Docs / Word'],
          whatYouWillLearn: ['Structuring multi-level scaffolding in one topic.'],
          whatYouCanDemonstrate: 'Differentiated teaching artifact.'
        },
        {
          id: 'sst-proj-2',
          title: '4-Week Hands-On Specialist Mini-Curriculum',
          level: 'Intermediate',
          purpose: 'Demonstrate curriculum ownership from learning outcomes to final student showcase.',
          skillsRequired: ['Backward Design', 'Assessment Rubrics', 'Lab/Activity Planning'],
          instructions: 'Design a complete 4-week module (e.g. Math Modeling, Creative Writing Lab, or Python Basics).',
          stepsToComplete: [
            'Define final student project and 4-criterion rubric.',
            'Outline 4 weekly 60-minute session plans with hands-on activities.',
            'Include an item-level diagnostic tracker sheet.'
          ],
          toolsRequired: ['Docs / Slides', 'Excel / Google Sheets'],
          whatYouWillLearn: ['End-to-end specialist program design.'],
          whatYouCanDemonstrate: 'Turnkey module ready for schools or academies.'
        }
      ]
    }
  },
  {
    isHigherEd: false,
    bp: {
      id: 'higher-secondary-teacher',
      title: 'Higher Secondary Teacher',
      tagline: 'Prepare Classes 11–12 (+2 / Junior College) students for conceptual mastery, board exams, and university entry.',
      gradeOrLevelFocus: 'Classes 11–12 / Intermediate (+2)',
      whatIsIt:
        'A Higher Secondary Teacher (commonly PGT — Post Graduate Teacher or Junior Lecturer) teaches advanced school-level subjects in Classes 11 and 12 (Science, Commerce, or Humanities).',
      whatProfessionalsDo:
        'They teach specialized senior-secondary concepts, guide practical lab files or case projects, coach students through board-level analytical writing and competitive foundations, and advise teenagers on degree choices.',
      dailyResponsibilities: [
        'Deliver rigorous Classes 11–12 subject lectures and problem-solving sessions',
        'Supervise practical lab sessions, viva-voce exams, or commerce/humanities project files',
        'Set and evaluate pre-board and unit exam papers matching board marking schemes',
        'Conduct doubt-clearing sessions and track individual student board readiness',
        'Advise Class 12 students on subject combinations and career pathways'
      ],
      whereTheyWork: [
        'CBSE / ISC / State Senior Secondary Schools',
        'Junior Colleges (Telangana, AP, Maharashtra, Karnataka PU Colleges, etc.)',
        'Entrance foundation institutes and online senior-secondary platforms'
      ],
      relevantIndustries: ['Senior Secondary & Junior College Education', 'Competitive Entrance Prep', 'Academic Content Development'],
      careerOpportunities: [
        'Post Graduate Teacher (PGT) / Junior Lecturer (JL)',
        'Senior Subject HOD / Academic Coordinator',
        'School Principal (with required years of PGT experience)',
        'College Lecturer / Assistant Professor (upon clearing NET/Ph.D.)'
      ],
      educationalQualifications: [
        'Master’s Degree (M.Sc. / M.A. / M.Com) in the specific teaching subject (usually min. 50%)',
        'B.Ed degree (mandatory for CBSE/most state PGT and many Junior Lecturer posts)',
        'State PGT / Junior Lecturer recruitment exam qualification where applicable'
      ],
      thingsToUnderstand: [
        'Classes 11–12 syllabi jump sharply in rigor from Class 10; your own postgraduate mastery must be sharp and fast.',
        'Board evaluation rules (step marking, significant figures, diagrams, case formats) matter enormously.',
        'Balancing school board depth with competitive exam thinking without burning students out is a core skill.'
      ],
      stages: buildEducationStages('Classes 11–12 / Junior College', false),
      coreDomainNode: {
        title: 'Postgraduate Subject Mastery for Classes 11–12',
        level: 'Foundation',
        estimatedDuration: '4 Weeks',
        aboutSkill:
          'Mastering every derivation, case law, accounting treatment, or analytical framework in the Class 11–12 syllabus at a Master’s-level depth.',
        whyItMatters:
          'Class 11–12 students ask challenging conceptual and entrance-level questions; deep clarity builds immediate trust.',
        whereUsedInRealWork:
          'Teaching calculus, organic mechanisms, corporate accounting, macroeconomics, or political theory in Junior College.',
        whatToLearn: [
          'Deep mastery of Class 11 & 12 core units (derivations, proofs, case studies)',
          'Connecting Class 11 fundamentals to Class 12 applications',
          'Solving board-level and application-level problems without notes'
        ],
        learningGuidance: [
          {
            heading: '1. Concept + Derivation + Application Triad',
            explanation:
              'Never teach just the final shortcut formula. Explain the physical/economic intuition first, walk through the logical derivation cleanly, and solve 3 graded problems.',
            keyConcepts: ['Intuition first', 'Logical derivations', 'Edge-case traps']
          }
        ],
        freeResources: [
          { title: 'NCERT Class 11 & 12 Curriculum', provider: 'NCERT', url: 'https://ncert.nic.in/textbook.php', resourceType: 'Official Docs' },
          { title: 'NPTEL School-to-College Bridge Courses', provider: 'IIT / NPTEL', url: 'https://nptel.ac.in/', resourceType: 'Free Course' },
          ytSearchResource('Class 11 12 Concept Teaching Methods', 'PGT teacher Class 11 12 effective teaching strategies board exam')
        ],
        practicalActivity: {
          title: 'Build a Worked-Example Concept Pack',
          steps: [
            'Select one heavyweight Class 12 chapter in your subject.',
            'Write a 2-page concept bridge summarizing prerequisites from Class 11 plus 4 graded worked examples.'
          ],
          outcome: 'Clean senior-secondary teaching reference.'
        },
        handsOnProjectId: 'pgt-proj-1',
        jobDescriptionRelevance:
          'PGT & Junior Lecturer written exams and demos directly assess Master’s-level subject command on Class 11–12 topics.'
      },
      pedagogyOrResearchNode: {
        title: 'Lab/Project Supervision & Analytical Lesson Design',
        level: 'Intermediate',
        estimatedDuration: '3–4 Weeks',
        aboutSkill:
          'Guiding hands-on practicals, case projects, viva-voce questioning, and structured problem-solving workshops for young adults.',
        whyItMatters:
          'Practical records and project evaluations carry 20–30% of Class 12 board marks and build real university readiness.',
        whereUsedInRealWork:
          'Running Physics/Chemistry/Bio labs, Accountancy/Business project vivas, or Economics data projects.',
        whatToLearn: [
          'Structuring 50-minute senior-secondary lecture + problem clinics',
          'Practical lab / project viva evaluation rubrics',
          'Teaching structured long-answer presentation for board step-marking'
        ],
        learningGuidance: [
          {
            heading: '1. Teaching Board-Ready Answer Structure',
            explanation:
              'Train students to state given data, formulas/principles, clear steps, units, and highlighted conclusions—earning full step marks reliably.',
            keyConcepts: ['Step-marking clarity', 'Viva questioning', 'Lab safety & error analysis']
          }
        ],
        freeResources: [
          { title: 'CBSE Senior Secondary Practical Guidelines', provider: 'CBSE Academic', url: 'https://cbseacademic.nic.in/', resourceType: 'Official Docs' },
          ytSearchResource('Class 12 Practical Viva & Project Guidance', 'Class 12 board practical project evaluation guide teachers')
        ],
        practicalActivity: {
          title: 'Design a Lab / Project Viva Rubric',
          steps: [
            'Draft a 20-mark practical/project evaluation checklist (methodology, accuracy, analysis, viva answers).',
            'List 8 conceptual viva questions that test real understanding.'
          ],
          outcome: 'Transparent practical assessment guide.'
        },
        handsOnProjectId: 'pgt-proj-2',
        jobDescriptionRelevance:
          'Senior secondary schools rely on PGTs to manage board practicals and internal project evaluations accurately.'
      },
      edtechOrPublishingNode: {
        title: 'Board Blueprinting, Case Questions & Digital Visuals',
        level: 'Intermediate',
        estimatedDuration: '3 Weeks',
        aboutSkill:
          'Setting balanced pre-board papers (assertion-reason, case studies, numericals) and visualizing complex 3D/multi-step concepts.',
        whyItMatters:
          'Accurate pre-board diagnostics predict board performance and guide focused revision in January–February.',
        whereUsedInRealWork:
          'Creating unit test series, revision mind maps, and spreadsheet performance trackers.',
        whatToLearn: [
          'Board paper pattern & assertion-reason / case-study question writing',
          'Remedial revision clinics for borderline students',
          'Visual simulations and structured revision sheets'
        ],
        learningGuidance: [
          {
            heading: '1. Writing High-Quality Case & Assertion-Reason Items',
            explanation:
              'Avoid ambiguous wording: ground case questions in realistic scenarios and test whether students know why a statement is true or false.',
            keyConcepts: ['Case-study stems', 'Marking rubric', 'Pre-board error tracking']
          }
        ],
        freeResources: [
          { title: 'CBSE Sample Question Papers Archive', provider: 'CBSE Academic', url: 'https://cbseacademic.nic.in/SQP_CLASSXII_2024-25.html', resourceType: 'Official Docs' },
          ytSearchResource('How to Design Board Exam Question Papers', 'how to make assertion reason case study questions Class 12 teachers')
        ],
        practicalActivity: {
          title: 'Author a 35-Mark Pre-Board Mini Paper',
          steps: [
            'Include 5 MCQs/Assertion-Reason, 3 short-answer, 1 case-study, and 2 long-answer questions.',
            'Attach a point-by-point board-style marking key.'
          ],
          outcome: 'Board-standard assessment paper and key.'
        },
        jobDescriptionRelevance:
          'Test-setting and board-result mentoring are core responsibilities in PGT job descriptions.'
      },
      careerPracticeNode: {
        title: 'PGT / Junior Lecturer Demo & Exam Readiness',
        level: 'Advanced',
        estimatedDuration: '3–4 Weeks',
        aboutSkill:
          'Delivering high-clarity Class 11/12 demo lectures and preparing for PGT/JL recruitment tests and panel interviews.',
        whyItMatters:
          'Panels test whether you can explain an advanced topic cleanly in 15 minutes without getting lost in messy algebra or jargon.',
        whereUsedInRealWork:
          'KVS/NVS/State PGT & Junior Lecturer selections and private senior secondary schools.',
        whatToLearn: [
          '15-minute Class 11/12 board demo structure',
          'Handling tough conceptual follow-ups from subject HODs',
          'Mentoring teenagers balancing boards and entrance tests'
        ],
        learningGuidance: [
          {
            heading: '1. Clean Senior-Secondary Demo Delivery',
            explanation:
              'State the learning goal upfront, link it to Class 10/11 prior knowledge, derive or explain one core mechanism clearly, and solve one board-level problem.',
            keyConcepts: ['Pacing', 'Clean derivations', 'Student engagement']
          }
        ],
        freeResources: [
          ytSearchResource('PGT Lecturer Demo Class & Interview Tips', 'PGT junior lecturer demo class interview preparation India')
        ],
        practicalActivity: {
          title: 'Record a 15-Minute Class 12 Demo Lecture',
          steps: [
            'Teach one core Class 12 topic cleanly on a whiteboard or tablet.',
            'Check whether every step on the board is readable and logically ordered.'
          ],
          outcome: 'Demo-ready senior secondary lecture.'
        },
        handsOnProjectId: 'pgt-proj-2',
        jobDescriptionRelevance:
          'Directly supports PGT / Junior Lecturer recruitment interviews.'
      },
      jobRequirements: {
        jobDescriptionSkills: ['Master’s-Level Subject Depth', 'Class 11–12 Board Pedagogy', 'Practical/Project Supervision', 'Pre-Board Evaluation', 'Student Academic Counseling'],
        technicalSkills: ['Derivations & Case Analysis', 'Board Paper Blueprinting', 'Lab/Viva Rubrics', 'Spreadsheet Result Analysis'],
        softSkills: ['Clarity Under Rigor', 'Adolescent Mentoring', 'Calm Exam Coaching', 'Professional Ethics'],
        softwareAndTools: ['PowerPoint / Tablet Annotation', 'Excel / Google Sheets', 'PhET / Domain Software', 'LMS Portals'],
        commonResponsibilities: ['Teaching Classes 11–12', 'Conducting board practicals', 'Evaluating pre-boards', 'Tracking board readiness'],
        typicalWorkTasks: ['Writing chapter notes and DPPs', 'Checking practical journals', 'Mentoring students on degree choices'],
        qualificationsNeeded: ['Postgraduate degree (M.Sc./M.A./M.Com) in subject + B.Ed', 'State PGT / Junior Lecturer eligibility where applicable'],
        waysToDemonstrateCompetency: ['Worked-example chapter pack', 'Board-pattern mini question paper + key', '15-minute recorded Class 12 demo'],
        honestyNote: 'PGT/JL eligibility rules vary by state board, central school system (KVS/NVS), and private management.'
      },
      practicalProjects: [
        {
          id: 'pgt-proj-1',
          title: 'Class 11-to-12 Concept Bridge & Misconception Guide',
          level: 'Beginner',
          purpose: 'Demonstrate mastery over foundational gaps that cause Class 12 struggles.',
          skillsRequired: ['Subject Depth', 'Problem Sequencing'],
          instructions: 'Build a concise bridge pack linking a Class 11 unit to a Class 12 unit.',
          stepsToComplete: [
            'Identify 3 prerequisite skills from Class 11.',
            'Create 4 worked examples from basic to board-challenge level.',
            'Highlight common exam traps and unit/notation errors.'
          ],
          toolsRequired: ['Docs / Word / LaTeX'],
          whatYouWillLearn: ['Preventing learning cliffs between Class 11 and 12.'],
          whatYouCanDemonstrate: 'Senior-secondary teaching depth.'
        },
        {
          id: 'pgt-proj-2',
          title: 'Board-Pattern Question Paper, Marking Key & Lab Viva Pack',
          level: 'Intermediate',
          purpose: 'Show readiness to handle full Class 12 theory and practical assessment cycles.',
          skillsRequired: ['Assessment Blueprinting', 'Step-Marking Keys', 'Viva Design'],
          instructions: 'Assemble a 35-mark theory paper + marking scheme + 20-mark practical viva rubric.',
          stepsToComplete: [
            'Draft balanced MCQs, case-study, and long-answer questions.',
            'Write explicit step-wise mark distribution.',
            'Add a 20-mark practical/project evaluation sheet.'
          ],
          toolsRequired: ['MS Word / Google Docs', 'Excel'],
          whatYouWillLearn: ['Running fair, diagnostic senior-secondary evaluations.'],
          whatYouCanDemonstrate: 'Complete PGT assessment dossier.'
        }
      ]
    }
  },
  {
    isHigherEd: true,
    bp: {
      id: 'college-lecturer',
      title: 'College Lecturer',
      tagline: 'Teach undergraduate degree courses (B.A., B.Sc., B.Com, BBA) with clarity, labs, and mentoring.',
      gradeOrLevelFocus: 'Undergraduate Degree Colleges',
      whatIsIt:
        'A College Lecturer teaches undergraduate degree students in colleges, polytechnics, or degree institutions, focusing primarily on classroom instruction, practical labs, internal assessments, and academic mentoring.',
      whatProfessionalsDo:
        'They deliver semester-wise university syllabi, guide undergraduate seminars and lab records, evaluate internal exams and university scripts, and mentor college students transitioning from school to independent learning.',
      dailyResponsibilities: [
        'Deliver 50–60 minute undergraduate lectures and tutorial sessions',
        'Design semester course outlines, reading lists, and assignment prompts',
        'Supervise practical labs, field surveys, or undergraduate mini-projects',
        'Grade internal assessments, mid-semester exams, and practical records',
        'Advise undergraduates on electives, internships, and postgraduate study'
      ],
      whereTheyWork: [
        'Degree Colleges (Arts, Science, Commerce, Management)',
        'Polytechnic & Autonomous Colleges',
        'Private Universities & Professional Institutes'
      ],
      relevantIndustries: ['Higher Education & Degree Colleges', 'Technical / Polytechnic Education', 'Academic Content & Publishing'],
      careerOpportunities: [
        'College Lecturer -> Senior Lecturer / Head of Department',
        'Assistant Professor (with UGC-NET / SET or Ph.D. qualification)',
        'Academic Dean / Vice Principal of Degree College',
        'Higher-Education EdTech Faculty'
      ],
      educationalQualifications: [
        'Master’s Degree in the relevant subject with minimum required percentage (commonly 55%, with relaxations as per norms)',
        'UGC-NET / CSIR-NET / State SET or Ph.D. is required for regular UGC-scale Assistant Professor/Lecturer posts in most universities/colleges',
        'Polytechnic engineering lecturers may follow AICTE B.Tech/M.Tech norms'
      ],
      thingsToUnderstand: [
        'Contract/guest lecturer roles vs. permanent UGC-grade roles differ significantly in job security and pay; clearing NET/SET or Ph.D. opens permanent pathways.',
        'College students expect discussion, real-world relevance, and career context—not dictation of notes.',
        'Handling large semester classes (60–120 students) requires organized LMS and grading workflows.'
      ],
      stages: buildEducationStages('Undergraduate College Teaching', true),
      coreDomainNode: {
        title: 'University Syllabus Command & Outcome-Based Teaching',
        level: 'Foundation',
        estimatedDuration: '4 Weeks',
        aboutSkill:
          'Designing semester-long college modules mapped to Course Outcomes (COs) and Program Outcomes (POs) under Indian university/NEP 2020 frameworks.',
        whyItMatters:
          'Autonomous and NAAC-accredited colleges structure every course around Outcome-Based Education (OBE) and Choice Based Credit Systems (CBCS).',
        whereUsedInRealWork:
          'Preparing semester course handouts, unit reading lists, and OBE assessment mappings.',
        whatToLearn: [
          'Understanding CBCS credits, Course Outcomes (COs), and syllabus pacing across 14–15 weeks',
          'Converting dense reference-book chapters into clear undergraduate lecture notes',
          'Encouraging active note-taking and seminar questioning in large lecture halls'
        ],
        learningGuidance: [
          {
            heading: '1. 15-Week Semester Course Mapping',
            explanation:
              'Divide a 4-unit university syllabus across 45–50 instructional hours so you finish conceptually before university exams without rushing the last unit.',
            keyConcepts: ['Outcome-Based Education (OBE)', '15-week pacing chart', 'Primary textbooks vs reference books']
          }
        ],
        freeResources: [
          { title: 'SWAYAM & NPTEL Courses', provider: 'Ministry of Education India', url: 'https://swayam.gov.in/', resourceType: 'Free Course' },
          ytSearchResource('Outcome Based Education & College Teaching', 'outcome based education course outcomes college lecturer teaching India')
        ],
        practicalActivity: {
          title: 'Draft a 15-Week Undergraduate Course Handout',
          steps: [
            'Choose one undergraduate semester paper in your discipline.',
            'Write 4 Course Outcomes, a 15-week topic schedule, and 3 recommended reference texts.'
          ],
          outcome: 'College-grade syllabus handout ready for HOD review.'
        },
        handsOnProjectId: 'lec-proj-1',
        jobDescriptionRelevance:
          'Degree colleges and NAAC-accredited institutes expect familiarity with OBE course files and semester planning.'
      },
      pedagogyOrResearchNode: {
        title: 'NET / SET Readiness & Interactive Lecture Delivery',
        level: 'Intermediate',
        estimatedDuration: '4 Weeks',
        aboutSkill:
          'Preparing systematically for UGC-NET / CSIR-NET / State SET while developing engaging seminar and case-based college lecturing skills.',
        whyItMatters:
          'NET/SET eligibility is the primary statutory gateway to permanent college/university faculty appointments in India.',
        whereUsedInRealWork:
          'Qualifying faculty eligibility exams, running 60-minute college lectures, and leading UG student seminars.',
        whatToLearn: [
          'UGC-NET Paper 1 (Teaching & Research Aptitude) + Paper 2 core subject depth',
          'Interactive lecturing techniques (think-pair-share, live polls, mini case debates)',
          'Guiding undergraduate field projects and presentations'
        ],
        learningGuidance: [
          {
            heading: '1. Balancing Lecture Clarity & Seminar Discussion',
            explanation:
              'Pause every 15 minutes in a 60-minute lecture for a 2-minute application question or real-world example so large classrooms stay attentive.',
            keyConcepts: ['Teaching Aptitude', 'Research Aptitude', 'Active lecturing']
          }
        ],
        freeResources: [
          { title: 'UGC-NET Syllabus & Information', provider: 'NTA / UGC', url: 'https://ugcnet.nta.ac.in/', resourceType: 'Official Docs' },
          ytSearchResource('UGC NET Teaching & Research Aptitude + College Lecturing', 'UGC NET paper 1 teaching research aptitude strategy lectures')
        ],
        practicalActivity: {
          title: 'Build a 12-Slide Interactive UG Lecture + 5 Discussion Prompts',
          steps: [
            'Select one core undergraduate unit.',
            'Design a 12-slide lecture deck with 2 real-world industry/research examples and 3 seminar questions.'
          ],
          outcome: 'Engaging college lecture deck.'
        },
        handsOnProjectId: 'lec-proj-2',
        jobDescriptionRelevance:
          'NET/SET qualification and engaging demo lecturing are primary hiring criteria for college lecturers.'
      },
      edtechOrPublishingNode: {
        title: 'LMS Course Management & Fair Internal Assessment',
        level: 'Intermediate',
        estimatedDuration: '2–3 Weeks',
        aboutSkill:
          'Using Learning Management Systems (Moodle, Google Classroom, Canvas) to share readings, collect assignments, and compute CO attainment fairly.',
        whyItMatters:
          'Modern colleges manage notes, attendance, plagiarism checks, and internal marks digitally.',
        whereUsedInRealWork:
          'Uploading lecture PDFs, setting online quizzes, checking assignment originality, and compiling internal marks.',
        whatToLearn: [
          'Organizing weekly modules cleanly inside Moodle or Google Classroom',
          'Designing analytical assignment prompts that discourage blind copy-pasting',
          'Excel/Sheets internal mark calculation and moderation'
        ],
        learningGuidance: [
          {
            heading: '1. Plagiarism-Resistant Assignment Design',
            explanation:
              'Ask students to apply a theory to a local dataset, recent case, or their own field observation—making copy-pasted answers obvious.',
            keyConcepts: ['LMS hygiene', 'Rubric grading', 'Academic integrity']
          }
        ],
        freeResources: [
          { title: 'Moodle Academy Free Courses', provider: 'Moodle', url: 'https://moodle.academy/', resourceType: 'Free Course' },
          ytSearchResource('LMS Course Design & College Assessment Rubrics', 'college LMS Moodle Google Classroom course organization teachers')
        ],
        practicalActivity: {
          title: 'Create an Assignment Prompt + Grading Rubric',
          steps: [
            'Write 1 undergraduate mini-project prompt tied to local/real-world application.',
            'Attach a 20-mark grading rubric across 4 criteria.'
          ],
          outcome: 'Fair, practical UG assignment package.'
        },
        jobDescriptionRelevance:
          'Universities increasingly require LMS fluency and structured internal assessment records.'
      },
      careerPracticeNode: {
        title: 'College Demo Lecture, Academic CV & Mentorship',
        level: 'Advanced',
        estimatedDuration: '3 Weeks',
        aboutSkill:
          'Presenting an academic CV, delivering a crisp 20-minute college demo lecture, and mentoring undergraduate cohorts.',
        whyItMatters:
          'Selection panels judge subject precision, poise in answering critical questions, and readiness to mentor students.',
        whereUsedInRealWork:
          'College faculty selection interviews, NAAC peer interactions, and student club advising.',
        whatToLearn: [
          'Formatting an Academic CV (education, NET/SET, courses taught, workshops, projects guided)',
          'Delivering a 20-minute demo lecture to a senior faculty panel',
          'Guiding UG students on internships and postgraduate pathways'
        ],
        learningGuidance: [
          {
            heading: '1. Handling Panel Follow-Up Questions',
            explanation:
              'When asked a question outside your prepared slide, acknowledge its boundary honestly, reason from first principles, and connect it to standard literature.',
            keyConcepts: ['Academic CV', 'Demo pacing', 'Intellectual honesty']
          }
        ],
        freeResources: [
          ytSearchResource('College Lecturer Interview & Demo Class Guide', 'college lecturer assistant professor demo lecture interview tips India')
        ],
        practicalActivity: {
          title: 'Draft Your Academic CV & Rehearse a 15-Min UG Demo',
          steps: [
            'Write a clean 2-page Academic CV following higher-education norms.',
            'Rehearse your 12-slide lecture aloud with timed transitions.'
          ],
          outcome: 'Interview-ready academic dossier.'
        },
        handsOnProjectId: 'lec-proj-2',
        jobDescriptionRelevance:
          'Directly prepares graduates for degree college and polytechnic lecturer interviews.'
      },
      jobRequirements: {
        jobDescriptionSkills: ['Undergraduate Lecturing', 'Outcome-Based Course Planning', 'UGC-NET / SET Proficiency', 'LMS Management', 'Student Mentoring'],
        technicalSkills: ['15-Week Syllabus Pacing', 'Internal Assessment & Rubrics', 'Lab / Project Supervision', 'Academic Integrity Checks'],
        softSkills: ['Public Speaking Clarity', 'Mentoring Young Adults', 'Academic Objectivity', 'Administrative Reliability'],
        softwareAndTools: ['Moodle / Google Classroom', 'PowerPoint / Beamer', 'Excel Gradebooks', 'Zotero / Citation Tools'],
        commonResponsibilities: ['Delivering UG lectures & labs', 'Conducting internal exams & vivas', 'Maintaining OBE course files', 'Participating in college committees'],
        typicalWorkTasks: ['Preparing weekly lecture slides & readings', 'Grading 60+ internal scripts', 'Guiding UG semester projects'],
        qualificationsNeeded: ['Master’s degree (min. 55%) in subject; UGC-NET/SET or Ph.D. for regular UGC-scale appointments'],
        waysToDemonstrateCompetency: ['15-week OBE course handout', '20-minute recorded UG demo lecture', 'NET/SET scorecard or dissertation sample'],
        honestyNote: 'Appointment rules, pay scales, and NET/Ph.D. exemptions follow UGC / AICTE / state higher-education notifications.'
      },
      practicalProjects: [
        {
          id: 'lec-proj-1',
          title: '15-Week Undergraduate Course File (OBE Ready)',
          level: 'Beginner',
          purpose: 'Demonstrate readiness to plan and deliver a full semester university paper.',
          skillsRequired: ['Syllabus Alignment', 'OBE Mapping', 'Reference Curation'],
          instructions: 'Build a complete course file for any 1st-year or 2nd-year UG paper.',
          stepsToComplete: [
            'Define 4 measurable Course Outcomes.',
            'Create a 15-week lecture + tutorial schedule.',
            'Attach 2 assignment prompts and a sample internal exam paper.'
          ],
          toolsRequired: ['Google Docs / MS Word'],
          whatYouWillLearn: ['Structuring semester-long college instruction cleanly.'],
          whatYouCanDemonstrate: 'Professional college course dossier.'
        },
        {
          id: 'lec-proj-2',
          title: 'Interactive College Seminar Deck & Rubric Pack',
          level: 'Intermediate',
          purpose: 'Showcase engaging undergraduate lecturing and fair internal grading.',
          skillsRequired: ['Lecture Design', 'Case Discussion', 'Rubric Grading'],
          instructions: 'Design a 12-slide lecture deck paired with an applied student project rubric.',
          stepsToComplete: [
            'Draft 12 visual, text-light lecture slides.',
            'Embed 3 analytical class discussion questions.',
            'Attach a 20-mark grading rubric for student work.'
          ],
          toolsRequired: ['PowerPoint / Google Slides', 'Docs'],
          whatYouWillLearn: ['Turning passive lectures into active college learning.'],
          whatYouCanDemonstrate: 'Demo-ready teaching artifact.'
        }
      ]
    }
  },
  {
    isHigherEd: true,
    bp: {
      id: 'assistant-professor',
      title: 'Assistant Professor',
      tagline: 'Combine university teaching, original academic research, peer-reviewed publishing, and research mentoring.',
      gradeOrLevelFocus: 'Universities & Degree Colleges (Entry Faculty Rank)',
      whatIsIt:
        'An Assistant Professor is the entry-level regular faculty rank in universities and accredited colleges, balancing undergraduate/postgraduate teaching with original research, publications, and institutional service.',
      whatProfessionalsDo:
        'They teach specialized UG and PG courses, publish research papers in peer-reviewed journals, supervise Master’s/Ph.D. dissertations, apply for research grants, and serve on academic boards.',
      dailyResponsibilities: [
        'Teach UG and PG lectures, seminars, and specialized labs',
        'Design studies, collect/analyze data, and draft peer-reviewed manuscripts',
        'Mentor Master’s dissertations and doctoral scholars (where eligible)',
        'Draft research funding proposals for UGC, DST, ICSSR, or university seed grants',
        'Complete departmental committees, NAAC/IQAC documentation, and curriculum reviews'
      ],
      whereTheyWork: [
        'Central, State, Deemed & Private Universities',
        'IITs, NITs, IIITs, IISERs, IIMs, and Autonomous Colleges',
        'Affiliated Degree & Postgraduate Colleges'
      ],
      relevantIndustries: ['Higher Education & Universities', 'Academic Research & Policy', 'Institutional Innovation'],
      careerOpportunities: [
        'Assistant Professor (Stage 1 -> Stage 2 -> Stage 3 under CAS)',
        'Associate Professor -> Professor',
        'Principal Investigator (PI) of funded research labs',
        'Academic Dean / Registrar / Director'
      ],
      educationalQualifications: [
        'Master’s degree with 55%+ marks + UGC-NET / CSIR-NET / SLET / SET (or Ph.D. as per current UGC Regulations)',
        'Ph.D. is strongly preferred or mandatory for university departments and Career Advancement Scheme (CAS) promotions',
        'Peer-reviewed publications in UGC-CARE / Scopus / Web of Science indexed journals carry heavy selection weight'
      ],
      thingsToUnderstand: [
        'Academic hiring is highly competitive—strong publications, Ph.D. quality, and clear teaching demos matter far more than bare minimum eligibility.',
        'Time must be protected deliberately between heavy teaching/admin duties and deep research writing.',
        'Career Advancement Scheme (CAS) promotions depend on Academic Performance Indicators (API), publications, and FDPs.'
      ],
      stages: buildEducationStages('Assistant Professor (University / College)', true),
      coreDomainNode: {
        title: 'Literature Synthesis, Research Questions & Study Design',
        level: 'Foundation',
        estimatedDuration: '4 Weeks',
        aboutSkill:
          'Reading scholarly papers critically, spotting genuine research gaps, and formulating testable or arguable academic questions.',
        whyItMatters:
          'Assistant Professors are expected to generate new knowledge—not merely repeat textbooks.',
        whereUsedInRealWork:
          'Writing Ph.D. proposals, seed-grant pitches, and literature review sections of manuscripts.',
        whatToLearn: [
          'Searching scholarly databases (Google Scholar, PubMed, Scopus, JSTOR, arXiv)',
          'Synthesizing 15–20 papers into a structured gap matrix (not a laundry list)',
          'Quantitative, qualitative, and mixed-methods research design ethics'
        ],
        learningGuidance: [
          {
            heading: '1. Building a Literature Gap Matrix',
            explanation:
              'Track each paper’s research question, method, sample, findings, and limitations in a spreadsheet so patterns and unanswered gaps stand out clearly.',
            keyConcepts: ['Citation chaining', 'Gap matrix', 'Research ethics & IRB']
          }
        ],
        freeResources: [
          { title: 'NPTEL Research Methodology Course', provider: 'IIT / NPTEL', url: 'https://nptel.ac.in/', resourceType: 'Free Course' },
          { title: 'Zotero Citation Manager Guide', provider: 'Zotero', url: 'https://www.zotero.org/support/', resourceType: 'Official Docs' },
          ytSearchResource('How to Write a Literature Review & Find Research Gaps', 'academic literature review synthesis matrix research gap PhD')
        ],
        practicalActivity: {
          title: 'Create a 10-Paper Literature Synthesis Matrix',
          steps: [
            'Pick a focused research question in your discipline and collect 10 recent peer-reviewed papers.',
            'Build an Excel/Sheets matrix comparing Method, Key Finding, and Open Gap, then write a 300-word synthesis.'
          ],
          outcome: 'Structured literature gap summary.'
        },
        handsOnProjectId: 'ap-proj-1',
        jobDescriptionRelevance:
          'University shortlisting committees examine research clarity and publication potential directly.'
      },
      pedagogyOrResearchNode: {
        title: 'Postgraduate Teaching, Mentoring & Course Design',
        level: 'Intermediate',
        estimatedDuration: '3–4 Weeks',
        aboutSkill:
          'Leading critical PG seminars, supervising student research projects, and teaching primary research papers alongside textbooks.',
        whyItMatters:
          'Unlike school teaching, university faculty train students to critique evidence and execute independent inquiries.',
        whereUsedInRealWork:
          'Teaching PG electives, guiding dissertation methodology, and running department journal clubs.',
        whatToLearn: [
          'Designing seminar courses anchored in seminal and recent journal papers',
          'Structuring dissertation supervision (weekly milestones, constructive critique)',
          'Teaching research ethics and proper citation habits to students'
        ],
        learningGuidance: [
          {
            heading: '1. Running Paper-Based PG Seminars',
            explanation:
              'Have students read one landmark paper before class, summarize its core method in 5 minutes, and debate its limitations in class.',
            keyConcepts: ['Journal club format', 'Socratic questioning', 'Thesis milestone tracking']
          }
        ],
        freeResources: [
          { title: 'SWAYAM Faculty & Teaching Pedagogy Modules', provider: 'SWAYAM / ARPIT', url: 'https://swayam.gov.in/', resourceType: 'Free Course' },
          ytSearchResource('Effective University Seminar Teaching & Thesis Supervision', 'how to teach university seminar supervise thesis students')
        ],
        practicalActivity: {
          title: 'Design a PG Seminar Syllabus & Thesis Rubric',
          steps: [
            'Outline an 8-week seminar module with 4 journal readings.',
            'Write a clear 5-criterion rubric for evaluating UG/PG student dissertations.'
          ],
          outcome: 'University-level teaching and supervision toolkit.'
        },
        handsOnProjectId: 'ap-proj-2',
        jobDescriptionRelevance:
          'University interviews evaluate both teaching effectiveness and student-research mentoring capability.'
      },
      edtechOrPublishingNode: {
        title: 'Peer-Reviewed Publishing, Reference Tools & Data Rigor',
        level: 'Advanced',
        estimatedDuration: '4 Weeks',
        aboutSkill:
          'Drafting IMRaD manuscripts, managing citations with Zotero/Mendeley, choosing legitimate indexed journals, and responding constructively to peer reviewers.',
        whyItMatters:
          'Quality publications in reputable journals drive faculty selection, tenure, grants, and CAS promotion points.',
        whereUsedInRealWork:
          'Submitting papers to Scopus/Web of Science/UGC-CARE journals and avoiding predatory journals.',
        whatToLearn: [
          'IMRaD paper structure (Introduction, Methods, Results, Discussion)',
          'Avoiding predatory/clone journals (checking DOAJ, ISSN, editorial board, indexing)',
          'Writing polite, evidence-backed Responses to Reviewers'
        ],
        learningGuidance: [
          {
            heading: '1. Identifying Legitimate vs Predatory Journals',
            explanation:
              'Never pay suspiciously fast-approval journals promising acceptance in 48 hours. Verify indexing directly on Scopus/Web of Science/DOAJ and check past published papers.',
            keyConcepts: ['IMRaD structure', 'Peer-review rebuttal', 'Journal verification']
          }
        ],
        freeResources: [
          { title: 'Think. Check. Submit. Journal Verification', provider: 'ThinkCheckSubmit', url: 'https://thinkchecksubmit.org/', resourceType: 'Guide' },
          { title: 'COPE Publication Ethics Guidelines', provider: 'COPE', url: 'https://publicationethics.org/', resourceType: 'Official Docs' },
          ytSearchResource('How to Write & Publish a Peer Reviewed Paper', 'how to write research paper IMRaD peer review response tutorial')
        ],
        practicalActivity: {
          title: 'Draft a Structured Manuscript Abstract & Journal Shortlist',
          steps: [
            'Write a 250-word structured abstract (Background, Method, Expected Contribution) for a study idea.',
            'Shortlist 3 verified, non-predatory journals using Think. Check. Submit. criteria.'
          ],
          outcome: 'Publication-ready abstract and vetted target journal list.'
        },
        handsOnProjectId: 'ap-proj-1',
        jobDescriptionRelevance:
          'Indexed publications and ethical publishing records are central to UGC/university selection scorecards.'
      },
      careerPracticeNode: {
        title: 'Faculty Dossier, Teaching Statement & Seed-Grant Pitch',
        level: 'Advanced',
        estimatedDuration: '3–4 Weeks',
        aboutSkill:
          'Preparing a cohesive Teaching Philosophy, Research Statement, 2-page Seed-Grant Proposal, and mock faculty interview presentation.',
        whyItMatters:
          'University selection committees assess how your 3-year research agenda fits the department and what courses you can immediately teach.',
        whereUsedInRealWork:
          'University Assistant Professor interviews, postdoc-to-faculty transitions, and UGC/DST grant applications.',
        whatToLearn: [
          '1-page Teaching Philosophy Statement grounded in concrete examples',
          '2-page Research & Seed-Grant Proposal (Objectives, Methodology, Budget, Timeline)',
          'Delivering a 15-minute Chalk-Talk / Research + Teaching Presentation'
        ],
        learningGuidance: [
          {
            heading: '1. Connecting Research & Teaching in Interviews',
            explanation:
              'Show the panel 2 core courses you can teach immediately, 1 specialized elective from your research, and how UG/PG students can join your projects.',
            keyConcepts: ['Research statement', 'Grant budgeting', 'Department fit']
          }
        ],
        freeResources: [
          { title: 'UGC Regulations & Academic Guidelines', provider: 'UGC India', url: 'https://www.ugc.gov.in/', resourceType: 'Official Docs' },
          ytSearchResource('Assistant Professor Interview Research & Teaching Statement', 'assistant professor interview chalk talk teaching research statement')
        ],
        practicalActivity: {
          title: 'Write a 1-Page Teaching Statement + 1-Page Research Plan',
          steps: [
            'Draft a clear Teaching Statement describing one class activity you use.',
            'Write a 3-year Research Plan listing 2 concrete study objectives and potential funding bodies.'
          ],
          outcome: 'Complete faculty application statement pair.'
        },
        handsOnProjectId: 'ap-proj-2',
        jobDescriptionRelevance:
          'Directly matches university faculty application packets (CV + Teaching Statement + Research Proposal).'
      },
      jobRequirements: {
        jobDescriptionSkills: ['UG & PG Teaching', 'Original Research Design', 'Peer-Reviewed Publishing', 'Dissertation Mentoring', 'Grant Writing'],
        technicalSkills: ['Literature Synthesis & Citation Tools', 'Statistical / Qualitative Analysis', 'OBE Course Files', 'Research Ethics & Plagiarism Checks'],
        softSkills: ['Scholarly Rigor', 'Student Mentorship', 'Constructive Peer Review', 'Cross-Disciplinary Collaboration'],
        softwareAndTools: ['Zotero / Mendeley', 'R / Python / SPSS / NVivo', 'LaTeX / Word', 'Moodle / LMS'],
        commonResponsibilities: ['Delivering semester courses', 'Publishing indexed research', 'Supervising student theses', 'Serving on IQAC/NAAC & departmental boards'],
        typicalWorkTasks: ['Drafting and revising journal manuscripts', 'Reviewing UG/PG thesis drafts', 'Applying for seed/external research grants'],
        qualificationsNeeded: ['Master’s (55%+) + UGC-NET/CSIR-NET/SET and/or Ph.D. as per UGC/university recruitment rules'],
        waysToDemonstrateCompetency: ['Peer-reviewed papers / conference presentations', 'Literature gap matrix & seed-grant outline', 'OBE syllabus + demo lecture'],
        honestyNote: 'Selection criteria, Ph.D. requirements, and API weightages follow current UGC / AICTE / university advertisements.'
      },
      practicalProjects: [
        {
          id: 'ap-proj-1',
          title: '10-Paper Literature Gap Matrix & Seed-Grant Proposal',
          level: 'Intermediate',
          purpose: 'Demonstrate capacity to identify an original, fundable research gap.',
          skillsRequired: ['Scholarly Search', 'Critical Synthesis', 'Proposal Writing'],
          instructions: 'Synthesize 10 recent studies and draft a concise 2-page seed-grant concept note.',
          stepsToComplete: [
            'Compare 10 papers in a structured spreadsheet (Method, Sample, Finding, Limitation).',
            'Formulate 1–2 specific research questions.',
            'Outline methodology, ethical safeguards, 12-month timeline, and 3 verified target journals.'
          ],
          toolsRequired: ['Google Scholar / PubMed', 'Excel / Zotero', 'Docs / LaTeX'],
          whatYouWillLearn: ['Turning scattered reading into a disciplined research proposal.'],
          whatYouCanDemonstrate: 'Faculty interview research plan artifact.'
        },
        {
          id: 'ap-proj-2',
          title: 'PG Seminar Course Pack & Faculty Teaching Statement',
          level: 'Advanced',
          purpose: 'Show readiness to teach research-informed higher-education courses and mentor theses.',
          skillsRequired: ['Curriculum Design', 'Rubric Writing', 'Reflective Pedagogy'],
          instructions: 'Pair a 1-page Teaching Philosophy with an 8-week PG seminar syllabus and thesis rubric.',
          stepsToComplete: [
            'Write a concrete Teaching Philosophy statement.',
            'Design an 8-week seminar schedule blending classic and current papers.',
            'Create a 5-part dissertation evaluation rubric.'
          ],
          toolsRequired: ['Docs / Word', 'LMS / Slides'],
          whatYouWillLearn: ['Integrating teaching craft with scholarly inquiry.'],
          whatYouCanDemonstrate: 'Complete Assistant Professor application portfolio.'
        }
      ]
    }
  },
  {
    isHigherEd: true,
    bp: {
      id: 'professor',
      title: 'Professor',
      tagline: 'Lead research groups, shape national curricula, secure major grants, and mentor doctoral scholars & junior faculty.',
      gradeOrLevelFocus: 'Senior University Faculty & Research Leadership',
      whatIsIt:
        'A Professor is the senior-most academic rank in universities and research institutes—reached after years as Assistant and Associate Professor—responsible for shaping research agendas, mentoring Ph.D. scholars, winning major grants, and academic governance.',
      whatProfessionalsDo:
        'They direct multi-year research programs and laboratories, supervise doctoral and postdoctoral researchers, review national grants and journals, design university degree curricula, and advise industry or government policy.',
      dailyResponsibilities: [
        'Lead multi-project research teams and mentor Ph.D./postdoctoral fellows',
        'Review major manuscript drafts, grant budgets, and national conference keynotes',
        'Chair Boards of Studies (BoS), doctoral committees, and accreditation reviews',
        'Teach flagship advanced postgraduate or doctoral seminars',
        'Build national and international institutional research collaborations'
      ],
      whereTheyWork: [
        'Universities, Institutes of National Importance (IITs, IISERs, AIIMS, IIMs)',
        'Autonomous Postgraduate Colleges & Research Centers',
        'National Policy Commissions & Academic Editorial Boards'
      ],
      relevantIndustries: ['Higher Education Leadership', 'Funded Scientific & Social R&D', 'Academic Publishing & Policy'],
      careerOpportunities: [
        'Professor -> Head of Department / Dean of Faculty',
        'Research Center Director / Chair Professor',
        'Editorial Board Chief / National Advisory Member',
        'Vice Chancellor / Institute Director'
      ],
      educationalQualifications: [
        'Ph.D. in the relevant or allied discipline with an established high-impact publication record',
        'Minimum ~10 years of combined teaching/research experience across Assistant & Associate Professor stages (per UGC CAS / direct recruitment norms)',
        'Proven track record of successful Ph.D. guidance, funded projects, and academic leadership'
      ],
      thingsToUnderstand: [
        'You do not enter directly as a Professor after graduation; it is a long-horizon senior leadership milestone earned through sustained research, teaching, and service.',
        'At the Professor level, leadership means enabling students and junior colleagues to succeed rather than doing every experiment or paper alone.',
        'Balancing institutional governance, grant accountability, and scholarly integrity is demanding.'
      ],
      stages: buildEducationStages('Senior Faculty & Academic Leadership', true),
      coreDomainNode: {
        title: 'Programmatic Research Vision & Multi-Year Lab Strategy',
        level: 'Foundation',
        estimatedDuration: '4 Weeks',
        aboutSkill:
          'Moving from single isolated papers to a cohesive 5-year research program that trains multiple scholars and solves foundational problems.',
        whyItMatters:
          'Senior academic standing depends on sustained intellectual leadership and building a recognized body of work.',
        whereUsedInRealWork:
          'Framing 5-year departmental lab roadmaps and thematic doctoral projects.',
        whatToLearn: [
          'Connecting individual studies into an interconnected research agenda',
          'Balancing exploratory high-risk ideas with steady doctoral deliverables',
          'Building reproducible lab/research documentation standards'
        ],
        learningGuidance: [
          {
            heading: '1. Designing Interconnected Doctoral Tracks',
            explanation:
              'Structure a research program into 3 complementary pillars—methods, empirical validation, and applied impact—so Ph.D. scholars collaborate rather than work in silos.',
            keyConcepts: ['Programmatic agenda', 'Reproducibility protocols', 'Cross-project synergy']
          }
        ],
        freeResources: [
          { title: 'UGC Career Advancement Scheme (CAS) Norms', provider: 'UGC India', url: 'https://www.ugc.gov.in/', resourceType: 'Official Docs' },
          ytSearchResource('Building an Academic Research Program & Lab Leadership', 'how professors build research group 5 year research vision')
        ],
        practicalActivity: {
          title: 'Map a 3-Pillar 5-Year Research Agenda',
          steps: [
            'Define one broad scholarly challenge in your field.',
            'Break it into 3 sub-projects suitable for a Master’s/Ph.D. research team with expected outputs.'
          ],
          outcome: 'Strategic multi-project research blueprint.'
        },
        handsOnProjectId: 'prof-proj-1',
        jobDescriptionRelevance:
          'Professor appointments look for coherent research leadership and doctoral supervision capability.'
      },
      pedagogyOrResearchNode: {
        title: 'Doctoral Supervision & Curriculum Governance',
        level: 'Intermediate',
        estimatedDuration: '3–4 Weeks',
        aboutSkill:
          'Mentoring Ph.D. candidates through setbacks, chairing Boards of Studies, and updating university degree curricula to match modern knowledge.',
        whyItMatters:
          'Professors shape the next generation of scholars and ensure degree programs stay rigorous and relevant.',
        whereUsedInRealWork:
          'Ph.D. progress reviews, Board of Studies meetings, and faculty mentoring.',
        whatToLearn: [
          'Structured Ph.D. mentoring (milestones, constructive critique, career planning)',
          'Reviewing and modernizing UG/PG degree syllabi under NEP 2020',
          'Ethical conflict resolution and authorship fairness in research teams'
        ],
        learningGuidance: [
          {
            heading: '1. Fair Authorship & Scholar Mentoring',
            explanation:
              'Agree on authorship criteria (CRediT contributor roles) upfront and hold regular bi-weekly milestone check-ins so scholars finish theses on time with integrity.',
            keyConcepts: ['CRediT authorship roles', 'Board of Studies', 'Doctoral milestones']
          }
        ],
        freeResources: [
          { title: 'CRediT Contributor Roles Taxonomy', provider: 'NISO / CRediT', url: 'https://credit.niso.org/', resourceType: 'Official Docs' },
          ytSearchResource('PhD Supervision & Academic Leadership Best Practices', 'effective PhD supervision mentoring academic leadership')
        ],
        practicalActivity: {
          title: 'Draft a Doctoral Lab Charter & Curriculum Update Memo',
          steps: [
            'Write a 1-page Lab Charter covering weekly check-ins, data storage, and authorship ethics.',
            'Draft a 5-bullet memo proposing one modernization to a UG/PG syllabus.'
          ],
          outcome: 'Governance and mentoring charter.'
        },
        handsOnProjectId: 'prof-proj-2',
        jobDescriptionRelevance:
          'Proven Ph.D. supervision and curriculum leadership are statutory pillars of Professorship.'
      },
      edtechOrPublishingNode: {
        title: 'Major Grant Acquisition & Editorial Peer Stewardship',
        level: 'Advanced',
        estimatedDuration: '4 Weeks',
        aboutSkill:
          'Securing competitive extramural grants (DST-SERB/ANRF, ICSSR, DBT, international consortia) and serving ethically as journal editor/reviewer.',
        whyItMatters:
          'Extramural funding pays for equipment, fellowships, and field work while editorial leadership shapes standards in your discipline.',
        whereUsedInRealWork:
          'Writing multi-year grant budgets, compliance reports, and editorial decision letters.',
        whatToLearn: [
          'Structuring competitive multi-year grant narratives (Significance, Preliminary Data, Risk Mitigation, Budget)',
          'Managing grant utilization certificates and ethical compliance',
          'Writing fair, rigorous peer-review reports for journals'
        ],
        learningGuidance: [
          {
            heading: '1. Risk-Mitigated Grant Writing',
            explanation:
              'Reviewers reject grants that lack backup plans. Always pair each ambitious objective with an explicit "Potential Pitfall & Alternative Strategy" section.',
            keyConcepts: ['Preliminary evidence', 'Risk mitigation', 'Grant budgeting']
          }
        ],
        freeResources: [
          { title: 'ANRF / SERB Funding Programs Portal', provider: 'Govt of India', url: 'https://www.serbonline.in/', resourceType: 'Official Docs' },
          ytSearchResource('Major Research Grant Writing & Editorial Leadership', 'how to write major research grant proposal academic leadership')
        ],
        practicalActivity: {
          title: 'Build a Multi-Year Grant Outline & Budget Table',
          steps: [
            'Outline a 3-year research project with 2 specific aims and backup plans.',
            'Create an itemized spreadsheet budget (fellowships, consumables, travel, equipment).'
          ],
          outcome: 'Grant budget and narrative blueprint.'
        },
        handsOnProjectId: 'prof-proj-1',
        jobDescriptionRelevance:
          'Extramural grant leadership and journal editorships distinguish senior Professor candidates.'
      },
      careerPracticeNode: {
        title: 'Institutional Leadership, Collaborations & Policy Impact',
        level: 'Specialization',
        estimatedDuration: '3–4 Weeks',
        aboutSkill:
          'Leading multi-institution collaborations, industry-academia MoUs, accreditation leadership, and translating academic insights for society.',
        whyItMatters:
          'Senior Professors bridge universities, funding agencies, industry, and public policy.',
        whereUsedInRealWork:
          'Dean/HOD leadership, MoU negotiations, keynote talks, and public policy advisory.',
        whatToLearn: [
          'Building mutually beneficial industry-academia research MoUs',
          'Representing departmental quality in NAAC / NIRF / international reviews',
          'Communicating complex academic breakthroughs to non-specialist policymakers'
        ],
        learningGuidance: [
          {
            heading: '1. Translating Scholarship into Public Impact',
            explanation:
              'Pair rigorous technical papers with 2-page policy briefs or open datasets so practitioners and policymakers can actually apply your work.',
            keyConcepts: ['Policy briefs', 'Industry MoUs', 'Institutional stewardship']
          }
        ],
        freeResources: [
          { title: 'NIRF & NAAC Accreditation Frameworks', provider: 'MoE India', url: 'https://www.nirfindia.org/', resourceType: 'Official Docs' },
          ytSearchResource('Academic Leadership Dean HOD University Governance', 'university department leadership Dean HOD academic governance')
        ],
        practicalActivity: {
          title: 'Write a 1-Page Policy Brief from a Research Study',
          steps: [
            'Select a landmark paper in your field.',
            'Summarize its actionable real-world implications in plain English on 1 page for non-academic leaders.'
          ],
          outcome: 'Executive-ready policy translation sample.'
        },
        handsOnProjectId: 'prof-proj-2',
        jobDescriptionRelevance:
          'Reflects real senior faculty responsibilities in university governance and external engagement.'
      },
      jobRequirements: {
        jobDescriptionSkills: ['Research Program Leadership', 'Ph.D. & Postdoc Supervision', 'Major Grant Acquisition', 'Curriculum Governance', 'Institutional Stewardship'],
        technicalSkills: ['Multi-Year Grant & Budget Management', 'Editorial & Peer-Review Leadership', 'Accreditation (NAAC/NIRF) Reporting', 'Research Ethics Governance'],
        softSkills: ['Mentorship at Scale', 'Strategic Vision', 'Consensus Building', 'Public/Policy Communication'],
        softwareAndTools: ['Domain Research Suites', 'Reference & Grant Portals', 'Excel / Budget Trackers', 'ORCID / Scopus / Scholar Analytics'],
        commonResponsibilities: ['Leading research groups', 'Supervising doctoral scholars', 'Teaching flagship seminars', 'Chairing BoS / departmental committees'],
        typicalWorkTasks: ['Reviewing grant & paper submissions', 'Conducting Ph.D. viva boards', 'Negotiating cross-university collaborations'],
        qualificationsNeeded: ['Ph.D., ~10+ years progressive faculty/research experience (Asst. -> Assoc. Prof), sustained high-quality publications & Ph.D. guidance (per UGC/institute norms)'],
        waysToDemonstrateCompetency: ['Coherent 5-year research program & grant blueprint', 'Lab mentoring charter & syllabus modernization plan', 'Sustained verified publication & mentoring record'],
        honestyNote: 'Professorship is a senior earned academic rank governed by UGC/AICTE/institute promotion or direct-recruitment statutes.'
      },
      practicalProjects: [
        {
          id: 'prof-proj-1',
          title: '5-Year Research Program & Extramural Grant Blueprint',
          level: 'Advanced',
          purpose: 'Practice designing a multi-year, multi-scholar research vision with realistic budgeting and risk mitigation.',
          skillsRequired: ['Programmatic Vision', 'Grant Writing', 'Budgeting'],
          instructions: 'Design a 3-pillar research plan and accompanying 3-year grant outline.',
          stepsToComplete: [
            'Define 3 interconnected research sub-projects.',
            'Document potential pitfalls and fallback methods.',
            'Create an itemized 3-year Excel budget.'
          ],
          toolsRequired: ['Docs / LaTeX', 'Excel'],
          whatYouWillLearn: ['Planning sustainable, team-scale academic research.'],
          whatYouCanDemonstrate: 'Senior research leadership plan.'
        },
        {
          id: 'prof-proj-2',
          title: 'Doctoral Lab Charter, Syllabus Reform & Policy Brief',
          level: 'Advanced',
          purpose: 'Demonstrate holistic academic leadership across mentoring, curriculum, and societal translation.',
          skillsRequired: ['Ethical Mentoring', 'Curriculum Governance', 'Policy Translation'],
          instructions: 'Combine a 1-page lab mentoring charter, a syllabus update proposal, and a 1-page policy brief.',
          stepsToComplete: [
            'Write clear authorship and data ethics rules.',
            'Propose one research-integrated UG/PG curriculum update.',
            'Translate one scholarly finding into a plain-English policy note.'
          ],
          toolsRequired: ['Docs / Word'],
          whatYouWillLearn: ['Balancing people leadership, ethics, and curriculum design.'],
          whatYouCanDemonstrate: 'Academic stewardship portfolio.'
        }
      ]
    }
  },
  {
    isHigherEd: true,
    bp: {
      id: 'academic-researcher',
      title: 'Academic Researcher',
      tagline: 'Investigate unsolved questions, run rigorous experiments or field studies, and publish verified discoveries.',
      gradeOrLevelFocus: 'Research Institutes, Universities & Postdoc Labs',
      whatIsIt:
        'An Academic Researcher (Research Scholar, JRF/SRF, Postdoctoral Fellow, or Research Scientist) works full-time on systematic investigation—designing experiments, fieldwork, archives, or computational models to advance human knowledge.',
      whatProfessionalsDo:
        'Unlike teaching-heavy faculty roles, Academic Researchers spend most of their week framing hypotheses, running experiments or surveys, analyzing data transparently, writing journal papers, and presenting at conferences.',
      dailyResponsibilities: [
        'Design controlled experiments, field surveys, archival searches, or computational simulations',
        'Collect, clean, document, and statistically or qualitatively analyze primary data',
        'Troubleshoot failed experiments or noisy datasets systematically',
        'Write manuscripts, pre-registrations, and conference posters/talks',
        'Collaborate with principal investigators, co-authors, and lab technicians'
      ],
      whereTheyWork: [
        'CSIR, ICMR, ICAR, DRDO, ISRO, DBT & ICSSR Research Institutes',
        'University Research Labs (IISc, IITs, TIFR, JNU, Central Universities)',
        'Policy Think Tanks & International Research Consortia'
      ],
      relevantIndustries: ['Scientific & Medical R&D', 'Social & Economic Policy Research', 'Academic Publishing & Think Tanks'],
      careerOpportunities: [
        'Junior Research Fellow (JRF) -> Senior Research Fellow (SRF)',
        'Postdoctoral Research Fellow -> Research Scientist / Principal Investigator',
        'Assistant Professor / Professor',
        'Industry R&D Scientist or Policy Research Lead'
      ],
      educationalQualifications: [
        'Bachelor’s + Master’s degree with strong academic record in the chosen discipline',
        'Qualifying national fellowships such as CSIR-UGC NET (JRF), GATE, ICMR-JRF, or DBT-BET',
        'Ph.D. degree (typically 4–6 years) + Postdoctoral fellowship for independent researcher/scientist tracks'
      ],
      thingsToUnderstand: [
        'Research involves frequent dead-ends and negative results—resilience, curiosity, and meticulous record-keeping matter more than quick wins.',
        'Fellowship stipends during Ph.D./postdoc are modest compared to corporate roles, though rewarding for deep inquiry.',
        'Reproducibility and research integrity are non-negotiable; rushed shortcuts ruin scientific credibility.'
      ],
      stages: buildEducationStages('Full-Time Academic Research', true),
      coreDomainNode: {
        title: 'Hypothesis Framing & Experimental / Field Study Design',
        level: 'Foundation',
        estimatedDuration: '4 Weeks',
        aboutSkill:
          'Translating curiosity into a narrow, falsifiable research question with proper controls, sample size, and unbiased measurement.',
        whyItMatters:
          'A flawed study design cannot be rescued later by fancy statistics—good research starts with clean controls and clear assumptions.',
        whereUsedInRealWork:
          'Planning wet-lab protocols, clinical/field surveys, archival sampling, or computational benchmarks.',
        whatToLearn: [
          'Formulating testable hypotheses and null alternatives',
          'Controls, blinding, randomization, and confounding variables',
          'Writing a reproducible protocol or pre-registration'
        ],
        learningGuidance: [
          {
            heading: '1. Controlling Confounding Variables',
            explanation:
              'Before collecting data, list every external factor (time of day, prior background, sensor drift, selection bias) that could fake your result—and plan how to control or measure it.',
            keyConcepts: ['Control groups', 'Confounders', 'Pre-registration (OSF)']
          }
        ],
        freeResources: [
          { title: 'Open Science Framework (OSF) Guides', provider: 'Center for Open Science', url: 'https://help.osf.io/', resourceType: 'Guide' },
          ytSearchResource('Research Design & Experimental Controls Beginners', 'experimental research design controls bias pre registration tutorial')
        ],
        practicalActivity: {
          title: 'Write a 1-Page Study Protocol',
          steps: [
            'Pick a small testable question (e.g., comparing two study habits or sorting algorithms).',
            'Document Hypothesis, Independent/Dependent Variables, Control Condition, and Ethical Notes.'
          ],
          outcome: 'Clean, reproducible mini-study protocol.'
        },
        handsOnProjectId: 'res-proj-1',
        jobDescriptionRelevance:
          'JRF/Ph.D. interviews test your ability to design controlled experiments and spot flaws in sample designs.'
      },
      pedagogyOrResearchNode: {
        title: 'Reproducible Data Analysis & Statistical / Qualitative Rigor',
        level: 'Intermediate',
        estimatedDuration: '4 Weeks',
        aboutSkill:
          'Analyzing raw data with transparent code or coding rubrics—checking assumptions, effect sizes, confidence intervals, and avoiding p-hacking.',
        whyItMatters:
          'Modern journals and labs expect reproducible analysis scripts and honest reporting of both positive and null findings.',
        whereUsedInRealWork:
          'Cleaning lab/survey outputs in Python/R/SPSS or coding interview transcripts in qualitative tools.',
        whatToLearn: [
          'Exploratory checks, missing-data handling, and outlier policies decided upfront',
          'Reporting effect sizes and confidence intervals—not just p < 0.05',
          'Version-controlled notebooks (Jupyter/RMarkdown) and tidy raw-vs-processed folders'
        ],
        learningGuidance: [
          {
            heading: '1. Never Overwrite Raw Data',
            explanation:
              'Keep raw files read-only in a `raw/` folder and run cleaning/analysis scripts that output into `processed/` so every figure can be traced back step by step.',
            keyConcepts: ['Raw vs Processed separation', 'Effect size vs p-value', 'Open notebooks']
          }
        ],
        freeResources: [
          { title: 'Statistics & Data Literacy', provider: 'Khan Academy', url: 'https://www.khanacademy.org/math/statistics-probability', resourceType: 'Free Course' },
          ytSearchResource('Reproducible Research Data Analysis R Python', 'reproducible data analysis research Python R Jupyter tutorial')
        ],
        practicalActivity: {
          title: 'Analyze a Public Dataset with Transparent Scripts',
          steps: [
            'Download one open dataset (e.g. UCI or Kaggle public survey/health data).',
            'Compute descriptive stats, run 1 hypothesis test, and report effect size + limitations in 200 words.'
          ],
          outcome: 'Reproducible analysis notebook.'
        },
        handsOnProjectId: 'res-proj-1',
        jobDescriptionRelevance:
          'Research Assistant and JRF/Postdoc roles rely heavily on clean, reproducible data analysis.'
      },
      edtechOrPublishingNode: {
        title: 'Scientific Writing, Figures & Peer-Review Navigation',
        level: 'Advanced',
        estimatedDuration: '4 Weeks',
        aboutSkill:
          'Communicating complex findings concisely in IMRaD papers, designing truthful publication figures, and navigating peer review.',
        whyItMatters:
          'Unpublished research stays invisible; clear figures and structured prose help reviewers and readers trust your work.',
        whereUsedInRealWork:
          'Drafting journal manuscripts, conference posters, and rebuttal letters.',
        whatToLearn: [
          'Writing crisp Introductions (Known -> Gap -> Question) and honest Limitations',
          'Designing clear, non-truncated multi-panel figures with error bars',
          'Managing references cleanly with Zotero/BibTeX'
        ],
        learningGuidance: [
          {
            heading: '1. Truthful Figures & Error Bars',
            explanation:
              'Always label axes with units, state sample size (n), show data spread (SD/CI or individual points), and avoid misleading truncated axes.',
            keyConcepts: ['Known-Gap-Question intro', 'Error bars & sample size n', 'BibTeX / Zotero']
          }
        ],
        freeResources: [
          { title: 'EQUATOR Network Reporting Guidelines', provider: 'EQUATOR', url: 'https://www.equator-network.org/', resourceType: 'Official Docs' },
          ytSearchResource('Scientific Writing & Designing Publication Figures', 'how to write scientific research paper figures error bars tutorial')
        ],
        practicalActivity: {
          title: 'Create 1 Publication-Grade Figure + Caption',
          steps: [
            'Plot data from your earlier activity with clear axis units, error bars, and sample size.',
            'Write a self-contained 3-sentence figure caption explaining what is shown.'
          ],
          outcome: 'Journal-style figure and caption.'
        },
        handsOnProjectId: 'res-proj-2',
        jobDescriptionRelevance:
          'Strong writing and clear visualization dramatically speed up manuscript acceptance.'
      },
      careerPracticeNode: {
        title: 'Fellowship Applications, Posters & Research Interviews',
        level: 'Advanced',
        estimatedDuration: '3–4 Weeks',
        aboutSkill:
          'Preparing CSIR/UGC-NET JRF or Ph.D. interviews, presenting 5-minute conference talks/posters, and pitching to Principal Investigators.',
        whyItMatters:
          'Landing funded fellowships or top research labs depends on concise research pitches and cold-email clarity.',
        whereUsedInRealWork:
          'JRF/Ph.D. interviews, national science/humanities conferences, and postdoc applications.',
        whatToLearn: [
          'Writing concise, tailored cold emails to prospective Ph.D. advisors',
          'Delivering a 5-minute research poster pitch',
          'Defending methodology choices calmly in oral interviews'
        ],
        learningGuidance: [
          {
            heading: '1. Writing Advisor Outreach Emails',
            explanation:
              'Keep emails under 200 words: mention one specific recent paper by the professor, connect your concrete lab/data skill to it, and attach a crisp 1–2 page CV.',
            keyConcepts: ['Targeted PI outreach', '5-min poster pitch', 'Method defense']
          }
        ],
        freeResources: [
          { title: 'CSIR HRDG Fellowship Info', provider: 'CSIR India', url: 'https://csirhrdg.res.in/', resourceType: 'Official Docs' },
          ytSearchResource('PhD Interview & Research Poster Presentation Tips', 'how to email professor PhD JRF interview poster presentation')
        ],
        practicalActivity: {
          title: 'Draft a 1-Page Research CV & PI Outreach Email',
          steps: [
            'Write a tailored 180-word email referencing one real open paper from a lab you admire.',
            'Prepare a 3-slide visual summary of your own mini-study.'
          ],
          outcome: 'Lab-ready research outreach dossier.'
        },
        handsOnProjectId: 'res-proj-2',
        jobDescriptionRelevance:
          'Directly prepares students for JRF, Ph.D., and Research Assistant selections.'
      },
      jobRequirements: {
        jobDescriptionSkills: ['Study & Experimental Design', 'Statistical / Qualitative Analysis', 'Scientific Writing (IMRaD)', 'Literature Synthesis', 'Research Integrity'],
        technicalSkills: ['Python / R / SPSS / NVivo', 'Zotero / LaTeX / BibTeX', 'Reproducible File Pipelines', 'Publication Charting'],
        softSkills: ['Persistence Through Failure', 'Intellectual Honesty', 'Detailed Record-Keeping', 'Co-Author Collaboration'],
        softwareAndTools: ['Jupyter / RStudio / SPSS', 'Zotero / Mendeley', 'OSF / GitHub', 'Google Scholar / PubMed / Scopus'],
        commonResponsibilities: ['Executing experiments or fieldwork', 'Maintaining lab/field notebooks', 'Analyzing data & writing papers', 'Presenting at seminars'],
        typicalWorkTasks: ['Cleaning experimental data', 'Running statistical checks', 'Drafting manuscript revisions'],
        qualificationsNeeded: ['Master’s degree + CSIR-NET/UGC-NET/GATE/ICMR-JRF for fellowships; Ph.D. for scientist/postdoc roles'],
        waysToDemonstrateCompetency: ['Reproducible mini-study protocol & analysis notebook', 'Publication-style figure & abstract', 'Conference poster or UG/PG dissertation'],
        honestyNote: 'Research fellowships and scientist posts follow agency norms (CSIR, UGC, ICMR, DST) and lab availability.'
      },
      practicalProjects: [
        {
          id: 'res-proj-1',
          title: 'Pre-Registered Mini-Study & Reproducible Data Notebook',
          level: 'Intermediate',
          purpose: 'Practice full end-to-end research discipline—from hypothesis to reproducible analysis.',
          skillsRequired: ['Hypothesis Design', 'Data Cleaning', 'Statistical Reasoning'],
          instructions: 'Design and analyze a small study using open public data or ethical self-collected measurements.',
          stepsToComplete: [
            'Write a 1-page protocol specifying variables and controls before looking at results.',
            'Clean and analyze the dataset in a notebook keeping raw data untouched.',
            'Report findings, effect sizes, and 3 explicit limitations.'
          ],
          toolsRequired: ['Python / R / Excel', 'OSF / GitHub'],
          whatYouWillLearn: ['Running disciplined, bias-aware empirical research.'],
          whatYouCanDemonstrate: 'Reproducible research portfolio sample.'
        },
        {
          id: 'res-proj-2',
          title: 'Conference-Ready Poster & Structured IMRaD Summary',
          level: 'Advanced',
          purpose: 'Learn how researchers condense months of inquiry into a crisp visual poster and abstract.',
          skillsRequired: ['Scientific Writing', 'Figure Design', 'Oral Pitching'],
          instructions: 'Turn your mini-study or literature synthesis into a 1-page poster + 250-word abstract.',
          stepsToComplete: [
            'Write a structured 250-word abstract.',
            'Design 1 clear figure with units, sample size, and error bars.',
            'Arrange Introduction, Method, Result, and Conclusion onto a clean 1-slide poster.'
          ],
          toolsRequired: ['PowerPoint / Canva / LaTeX', 'Zotero'],
          whatYouWillLearn: ['Communicating evidence concisely to expert peers.'],
          whatYouCanDemonstrate: 'Conference-ready research communication artifact.'
        }
      ]
    }
  }
];

export const EDUCATION_CAREERS: CareerPathwayDefinition[] = EDUCATION_BLUEPRINTS.map((item) =>
  createEducationCareer(item.bp, item.isHigherEd)
);
