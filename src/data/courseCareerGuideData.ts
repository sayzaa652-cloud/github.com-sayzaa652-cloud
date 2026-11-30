export type GuideStreamId = 'mpc' | 'bipc' | 'mbipc' | 'mec' | 'cec' | 'hec';

export interface StreamSubjectBreakdown {
  subject: string;
  simpleMeaning: string;
  realLifeUse: string;
}

export interface DegreeGuideItem {
  id: string;
  title: string;
  shortTitle: string;
  badge: string;
  duration: string;
  eligibility: string;
  isAffordableAlternative?: boolean;
  affordablePathwayNote?: string;
  aboutCourse: string;
  whatStudentsLearn: string[];
  subjects: string[];
  skillsRequired: string[];
  skillsToDevelop: string[];
  projectsAndPractical: string[];
  careerOpportunities: string[];
  jobRoles: string[];
  aiInThisCareer: {
    howAiHelps: string;
    independentSkillsNeeded: string[];
  };
  higherStudies: string[];
  roadmapFocus: {
    skillsStep: string;
    projectsStep: string;
    trainingStep: string;
    outcomeStep: string;
  };
}

export interface StreamGuideData {
  id: GuideStreamId;
  code: string;
  fullName: string;
  boardAliases: string;
  quizStreamKey: 'tech_ai' | 'bio_health' | 'finance_business' | 'humanities_social';
  standsFor: string;
  overview: string;
  subjectsTeach: StreamSubjectBreakdown[];
  whatStudentsLearn: string[];
  realLifeUses: string[];
  connectedIndustries: string[];
  whoFindsInteresting: string[];
  affordablePathwaysSummary: string;
  degreeOptions: DegreeGuideItem[];
}

export interface StateBoardGuidance {
  stateOrBoardName: string;
  shortLabel: string;
  streamNamingNote: string;
  entranceAndAdmissionRoutes: string[];
  practicalTip: string;
}

export function getStateBoardGuidance(boardOrUniversity?: string): StateBoardGuidance {
  const b = (boardOrUniversity || '').toLowerCase();

  if (b.includes('telangana') || b.includes('tsbie') || b.includes('tgbie')) {
    return {
      stateOrBoardName: 'Telangana — TSBIE / TGBIE (Intermediate Board)',
      shortLabel: 'Telangana (TSBIE)',
      streamNamingNote:
        'In Telangana Intermediate, students commonly choose MPC, BiPC, MBiPC, MEC, CEC, or HEC across Junior (1st Year) and Senior (2nd Year) Intermediate.',
      entranceAndAdmissionRoutes: [
        'TG EAPCET (Engineering, Agriculture & Pharmacy) for B.Tech, B.Pharm & B.Sc. Agriculture',
        'TS DOST (Degree Online Services, Telangana) for B.Sc., BCA, B.Com, BBA & B.A. in state universities (OU, KU, etc.)',
        'TG LAWCET for 5-Year Integrated LLB & TG ICET for later MBA / MCA options',
        'National exams: JEE Main, NEET-UG, CUET-UG, CLAT & CA/CMA Foundation'
      ],
      practicalTip:
        'TSBIE board marks help both in DOST degree admissions and meeting eligibility for national entrances.'
    };
  }

  if (b.includes('andhra') || b.includes('bieap')) {
    return {
      stateOrBoardName: 'Andhra Pradesh — BIEAP (Intermediate Board)',
      shortLabel: 'Andhra Pradesh (BIEAP)',
      streamNamingNote:
        'Under BIEAP, Intermediate students study groups such as MPC, BiPC, MEC, CEC, HEC, or Vocational tracks in 1st and 2nd Year.',
      entranceAndAdmissionRoutes: [
        'AP EAPCET for B.Tech, Pharmacy, Biotechnology & Agriculture degree admissions',
        'AP OAMDC (Online Admission Module for Degree Colleges) for B.Sc., BCA, B.Com, BBA & B.A.',
        'AP LAWCET for 5-Year Integrated Law & national exams like JEE Main, NEET-UG, CUET-UG & CLAT'
      ],
      practicalTip:
        'Keep strong Class 11 & 12 fundamentals for both AP EAPCET and OAMDC merit-based college seat allotment.'
    };
  }

  if (b.includes('cbse')) {
    return {
      stateOrBoardName: 'All-India — CBSE (Central Board of Secondary Education)',
      shortLabel: 'CBSE (Class 11–12)',
      streamNamingNote:
        'CBSE uses subject combinations such as Science (PCM / PCB / PCMB), Commerce (with or without Core/Applied Maths), and Humanities/Arts electives.',
      entranceAndAdmissionRoutes: [
        'CUET-UG for Central & participating universities (DU, BHU, Hyderabad Central University, etc.) across B.Sc., BCA, B.Com, BBA & B.A.',
        'JEE Main / Advanced for B.Tech & B.Arch; NEET-UG for MBBS, BDS, AYUSH & Nursing',
        'CLAT / AILET for National Law Universities & IPMAT for integrated management programs'
      ],
      practicalTip:
        'NCERT Class 11 & 12 textbooks form the core base for CUET-UG, JEE Main, and NEET-UG.'
    };
  }

  if (b.includes('cisce') || b.includes('isc') || b.includes('icse')) {
    return {
      stateOrBoardName: 'All-India — CISCE (ICSE Class 10 / ISC Class 12)',
      shortLabel: 'CISCE (ICSE / ISC)',
      streamNamingNote:
        'ISC Class 11–12 offers Science (PCM / PCB / PCMB with Computer Science/Biotech), Commerce (Accountancy, Commerce, Economics +/- Maths), and Humanities.',
      entranceAndAdmissionRoutes: [
        'CUET-UG for Central Universities (B.Sc., B.Com, BBA, B.A., BCA)',
        'JEE Main for Engineering, NEET-UG for Medical/Allied Health, CLAT for Law',
        'Strong English & analytical writing base helps in IPMAT, Law, Liberal Arts & Commerce entrances'
      ],
      practicalTip:
        'Check whether your chosen degree requires Mathematics in ISC Class 12 (for example B.Tech, Economics Hons, or certain BCA programs).'
    };
  }

  if (b.includes('maharashtra') || b.includes('msbshse') || b.includes('hsc')) {
    return {
      stateOrBoardName: 'Maharashtra — HSC / MSBSHSE',
      shortLabel: 'Maharashtra (HSC)',
      streamNamingNote:
        'Maharashtra HSC offers Science (PCM / PCB / Bifocal Computer Science), Commerce (with Maths & Stats or Secretarial Practice), and Arts.',
      entranceAndAdmissionRoutes: [
        'MHT-CET (PCM & PCB groups) for B.Tech / B.E. and B.Pharm admissions in Maharashtra',
        'MAH-BCA/BBA/BMS/BBM-CET for state BBA, BMS & BCA colleges',
        'MAH-LLB (5-Year) CET for Law, plus JEE Main, NEET-UG & CUET-UG'
      ],
      practicalTip:
        'Choosing Maths & Statistics in HSC Commerce or Science keeps BCA, Actuarial Science, Data Science, and Quantitative Finance open.'
    };
  }

  if (b.includes('tamil') || b.includes('tnscert') || b.includes('dge')) {
    return {
      stateOrBoardName: 'Tamil Nadu — DGE / TNSCERT (+2 Higher Secondary)',
      shortLabel: 'Tamil Nadu (+2)',
      streamNamingNote:
        'Tamil Nadu +2 organizes streams by Group Codes (such as Maths-Physics-Chemistry-CS/Bio, Commerce with Business Maths 2708, Commerce 2705, and Humanities).',
      entranceAndAdmissionRoutes: [
        'TNEA (Tamil Nadu Engineering Admissions) based on +2 PCM marks for B.E. / B.Tech',
        'TNGASA for Government Arts & Science colleges (B.Sc., BCA, B.Com, BBA, B.A.)',
        'NEET-UG for Medical/Dental, CLAT / TNDALU for Law, and CUET-UG for Central Universities'
      ],
      practicalTip:
        'Because TNEA and TNGASA heavily weigh +2 board marks, consistent Class 12 exam scores directly expand your college options.'
    };
  }

  if (b.includes('karnataka') || b.includes('puc') || b.includes('dpue') || b.includes('kseab')) {
    return {
      stateOrBoardName: 'Karnataka — PUC (DPUE / KSEAB)',
      shortLabel: 'Karnataka (PUC)',
      streamNamingNote:
        'Karnataka 1st & 2nd PUC offers combinations like PCMC, PCMB, PCME (Science), SEBA, CEBA, BEBA/MEBA, HEBA (Commerce), and Arts/Humanities.',
      entranceAndAdmissionRoutes: [
        'KCET for Engineering, Pharmacy, Agriculture & Allied Science degrees in Karnataka',
        'UUCMS / University admissions for B.Sc., BCA, B.Com, BBA & B.A. across Bengaluru, Mysuru, VTU & state universities',
        'NEET-UG for Medical/Allied Health, CLAT for Law, and COMEDK / CUET-UG'
      ],
      practicalTip:
        'Combinations with Statistics or Computer Science (SEBA, CEBA, PCMC) give a practical head start for BCA and Data Analytics degrees.'
    };
  }

  if (b.includes('chhattisgarh') || b.includes('cgbse')) {
    return {
      stateOrBoardName: 'Chhattisgarh — CGBSE (Class 11 & 12)',
      shortLabel: 'Chhattisgarh (CGBSE)',
      streamNamingNote:
        'Chhattisgarh Board (CGBSE) uses Class 11–12 NCERT-aligned Science (Maths Group — PCM / Biology Group — PCB), Commerce, and Arts/Humanities streams.',
      entranceAndAdmissionRoutes: [
        'CG PET (Pre-Engineering Test) & JEE Main for B.Tech / B.E.; CG PPHT for B.Pharm admissions in Chhattisgarh',
        'NEET-UG for MBBS/BDS & CG PAT for B.Sc. Agriculture / Horticulture (IGKV Raipur)',
        'CUET-UG & state universities (Pt. Ravishankar Shukla University, Bilaspur University, Bastar University) for B.Sc., BCA, B.Com, BBA & B.A.'
      ],
      practicalTip:
        'CGBSE Science students choose Maths Group (PCM) or Biology Group (PCB) in Class 11; NCERT fundamentals directly cover CG PET, CG PPHT, and CUET-UG.'
    };
  }

  if (b.includes('gujarat') || b.includes('gseb')) {
    return {
      stateOrBoardName: 'Gujarat — GSEB (Class 11 & 12 HSC)',
      shortLabel: 'Gujarat (GSEB)',
      streamNamingNote:
        'Gujarat Board (GSEB) classifies Class 11–12 Science into Group A (PCM), Group B (PCB), Group AB (PCMB), plus General Stream (Commerce & Arts).',
      entranceAndAdmissionRoutes: [
        'GUJCET & ACPC centralised counselling for B.E./B.Tech, B.Pharm & Architecture admissions across Gujarat',
        'NEET-UG for MBBS/BDS & CMAT/ACPC degree portals for B.Sc., BCA, B.Com, BBA & B.A.',
        'National exams: JEE Main, CUET-UG, CLAT (GNLU Gandhinagar), and CA/CMA/CS'
      ],
      practicalTip:
        'Selecting Group A (PCM) keeps Engineering and BCA/Data Science open; General Stream with Statistics helps in B.Com, BBA Analytics, and CA.'
    };
  }

  if (b.includes('kerala') || b.includes('dhse') || b.includes('kbpe')) {
    return {
      stateOrBoardName: 'Kerala — DHSE (Plus Two / Higher Secondary)',
      shortLabel: 'Kerala (DHSE)',
      streamNamingNote:
        'Kerala DHSE Plus Two offers Biology Science (Bio-Maths), Computer Science (PCM + CS), Commerce, and Humanities combinations.',
      entranceAndAdmissionRoutes: [
        'KEAM (Kerala Engineering Architecture Medical) for B.Tech, B.Pharm & Agriculture admissions',
        'CAP (Centralised Allotment Process) across Kerala, MG, Calicut & Kannur universities for B.Sc., BCA, B.Com, BBA & B.A.',
        'CUSAT CAT, NEET-UG, CLAT (NUALS Kochi), and CUET-UG'
      ],
      practicalTip:
        'Plus Two PCM + KEAM score equal-weightage makes strong Class 11–12 Maths, Physics, and Chemistry marks crucial for Kerala engineering ranks.'
    };
  }

  if (b.includes('west bengal') || b.includes('wbchse') || b.includes('wbbse')) {
    return {
      stateOrBoardName: 'West Bengal — WBCHSE (Uchha Madhyamik / HS)',
      shortLabel: 'West Bengal (WBCHSE)',
      streamNamingNote:
        'WBCHSE Higher Secondary students select Science (PCM / Biological Sciences), Commerce (Costing, Taxation, Law & Auditing), or Humanities.',
      entranceAndAdmissionRoutes: [
        'WBJEE for B.Tech / B.E. & B.Pharm across Jadavpur University, MAKAUT & state colleges',
        'Calcutta, Jadavpur, Presidency, Burdwan & North Bengal University UG merit / entrance portals',
        'JEE Main, NEET-UG, ISI / CMI entrances, CLAT (NUJS Kolkata), and CUET-UG'
      ],
      practicalTip:
        'WBCHSE Commerce includes dedicated Costing & Taxation and Commercial Law papers that give an edge for B.Com (Hons) and CA/CMA.'
    };
  }

  if (b.includes('uttar pradesh') || b.includes('upmsp')) {
    return {
      stateOrBoardName: 'Uttar Pradesh — UPMSP (Intermediate Class 11 & 12)',
      shortLabel: 'Uttar Pradesh (UPMSP)',
      streamNamingNote:
        'UP Board (UPMSP) Intermediate organizes NCERT-aligned Science (Maths Group / Biology Group), Commerce, and Humanities streams.',
      entranceAndAdmissionRoutes: [
        'UPTAC (via JEE Main) for B.Tech & Pharmacy admissions at AKTU, MMMUT, and HBTU',
        'CUET-UG & state portals for University of Lucknow, Allahabad, BHU, CCSU & Kanpur University UG degrees',
        'NEET-UG for MBBS/BDS/Nursing, CLAT (RMLNLU Lucknow), and CA/CMA/CS'
      ],
      practicalTip:
        'Since UPTAC and CUET-UG use JEE Main and NCERT syllabi respectively, mastering UPMSP Class 11–12 chapters prepares you for both.'
    };
  }

  if (b.includes('bihar') || b.includes('bseb') || b.includes('jharkhand') || b.includes('jac')) {
    const isJharkhand = b.includes('jharkhand') || b.includes('jac');
    return {
      stateOrBoardName: isJharkhand ? 'Jharkhand — JAC (Intermediate)' : 'Bihar — BSEB (Intermediate)',
      shortLabel: isJharkhand ? 'Jharkhand (JAC)' : 'Bihar (BSEB)',
      streamNamingNote:
        `${isJharkhand ? 'JAC' : 'BSEB'} classifies Intermediate into I.Sc. (Intermediate of Science — Maths/Biology), I.Com. (Intermediate of Commerce), and I.A. (Intermediate of Arts).`,
      entranceAndAdmissionRoutes: [
        isJharkhand
          ? 'JCECE / JEE Main for Engineering, BIT Sindri, Pharmacy & Agriculture admissions'
          : 'BCECE / UGEAC (via JEE Main) for Bihar Engineering, Agriculture & Pharmacy admissions',
        'State university centralised portals (Patna, LNMU, Magadh, Ranchi, Kolhan) for B.Sc., BCA, B.Com, BBA & B.A.',
        'NEET-UG, CUET-UG, CLAT (CNLU Patna / NUSRL Ranchi), and UPSC/State PSC foundations'
      ],
      practicalTip:
        'Checking whether your I.Sc. / I.Com. track includes Mathematics keeps B.Tech, BCA, Economics (Hons), and Actuarial careers open.'
    };
  }

  if (b.includes('odisha') || b.includes('chse')) {
    return {
      stateOrBoardName: 'Odisha — CHSE (+2 Higher Secondary)',
      shortLabel: 'Odisha (CHSE)',
      streamNamingNote:
        'CHSE Odisha offers +2 Science (PCM / PCB with IT/Stats), +2 Commerce (Accountancy, BSM, Economics), and +2 Arts.',
      entranceAndAdmissionRoutes: [
        'OJEE & JEE Main for B.Tech, B.Pharm & integrated M.Sc. across CET / VSSUT / NIT Rourkela',
        'SAMS Odisha (Student Academic Management System) for +3 Degree colleges (B.Sc., B.Com, BBA, BCA, B.A.)',
        'OUAT Entrance for Agriculture, NEET-UG for Medical, and CLAT (NLU Odisha)'
      ],
      practicalTip:
        'Consistent CHSE +2 scores boost your SAMS Odisha +3 Degree seat allotment alongside OJEE & CUET-UG.'
    };
  }

  if (b.includes('rajasthan') || b.includes('rbse') || b.includes('bser') || b.includes('madhya pradesh') || b.includes('mpbse')) {
    const isMP = b.includes('madhya pradesh') || b.includes('mpbse');
    return {
      stateOrBoardName: isMP ? 'Madhya Pradesh — MPBSE (Class 11 & 12)' : 'Rajasthan — RBSE (Class 11 & 12)',
      shortLabel: isMP ? 'Madhya Pradesh (MPBSE)' : 'Rajasthan (RBSE)',
      streamNamingNote:
        `${isMP ? 'MPBSE' : 'RBSE'} follows NCERT-aligned Science (Maths Group / Biology Group), Commerce, and Arts/Humanities combinations.`,
      entranceAndAdmissionRoutes: [
        isMP
          ? 'MP DTE Counselling (via JEE Main) for B.Tech / B.Pharm & MP e-Pravesh for UG degrees'
          : 'REAP Counselling (via JEE Main) for B.Tech & Rajasthan University / Central Univ portals for UG degrees',
        'NEET-UG / JET Rajasthan / MP PAT for Medical & Agriculture, plus CUET-UG & CLAT',
        'CA / CMA / CS Foundation for Commerce students'
      ],
      practicalTip:
        'NCERT chapters align closely with board exams as well as JEE Main, NEET-UG, and CUET-UG.'
    };
  }

  if (b.includes('punjab') || b.includes('pseb') || b.includes('haryana') || b.includes('bseh') || b.includes('himachal') || b.includes('hpbose')) {
    return {
      stateOrBoardName: 'Punjab / Haryana / Himachal — Senior Secondary (+2)',
      shortLabel: boardOrUniversity?.split('–')[0]?.trim() || 'North India (+2)',
      streamNamingNote:
        'Schools across PSEB, BSEH & HPBOSE organize Class 11–12 into Non-Medical (PCM), Medical (PCB), Commerce, and Arts/Humanities.',
      entranceAndAdmissionRoutes: [
        'JEE Main / HSTES / PTU / HPCET counselling for B.Tech & B.Pharm admissions',
        'CUET-UG & state portals (Panjab Univ, KU, MDU, GNDU, HPU) for B.Sc., BCA, B.Com, BBA & B.A.',
        'NEET-UG for Medical/Dental/Nursing & CLAT / UILS for Law'
      ],
      practicalTip:
        'Adding Computer Science or Mathematics as an elective in Commerce/Non-Medical expands eligibility for BCA and Data Science.'
    };
  }

  if (b.includes('assam') || b.includes('ahsec')) {
    return {
      stateOrBoardName: 'Assam — AHSEC (Higher Secondary)',
      shortLabel: 'Assam (AHSEC)',
      streamNamingNote:
        'AHSEC Assam offers HS Science (PCM / PCB), HS Commerce (with Finance & Banking), and HS Arts streams.',
      entranceAndAdmissionRoutes: [
        'Assam CEE & JEE Main for B.Tech admissions across AEC, JEC, and Assam universities',
        'Samarth / Assam State Higher Education Portal (Gauhati, Dibrugarh, Tezpur, Cotton) for UG degrees',
        'NEET-UG for MBBS/BDS/Nursing, CUET-UG & CLAT (NLUJAA Guwahati)'
      ],
      practicalTip:
        'AHSEC HS Commerce includes Finance & Banking papers well aligned with B.Com Finance and Banking exams.'
    };
  }

  return {
    stateOrBoardName: boardOrUniversity?.trim()
      ? `${boardOrUniversity} (Indian Curriculum Pathway)`
      : 'Indian Higher Secondary & University Pathways',
    shortLabel: boardOrUniversity?.trim() || 'Indian Boards',
    streamNamingNote:
      'Class 11–12 streams map cleanly to Science Maths (PCM), Science Biology (PCB), Combined Science (PCMB), Quantitative Commerce, Core Commerce, and Humanities/Arts.',
    entranceAndAdmissionRoutes: [
      'State CET / Counselling portals for Engineering, Pharmacy & Agriculture',
      'CUET-UG and State Degree Portals for B.Sc., BCA, B.Com, BBA & B.A. programs',
      'JEE Main (Engineering), NEET-UG (Medical), CLAT (Law), and ICAI/ICMAI/ICSI (CA/CMA/CS)'
    ],
    practicalTip:
      'Switch any Indian State or Board above to inspect board-specific streams, Subject notes, and post-12th pathways.'
  };
}

export const STREAM_COURSE_GUIDES: Record<GuideStreamId, StreamGuideData> = {
  mpc: {
    id: 'mpc',
    code: 'MPC',
    fullName: 'MPC — Mathematics, Physics, Chemistry',
    boardAliases: 'CBSE / ISC: Science (PCM) · Karnataka PUC: PCMC / PCME · TSBIE / BIEAP: MPC',
    quizStreamKey: 'tech_ai',
    standsFor:
      'MPC stands for Mathematics, Physics, and Chemistry. It is the core analytical, engineering, and technology stream in Class 11 & 12.',
    overview:
      'MPC builds strong logical thinking, numerical problem-solving, and scientific reasoning. It keeps almost every technology, engineering, data, architecture, defense, and quantitative finance degree open after Class 12.',
    subjectsTeach: [
      {
        subject: 'Mathematics',
        simpleMeaning:
          'Teaches algebra, coordinate geometry, trigonometry, probability, vectors, and calculus — the language of logic, patterns, and formulas.',
        realLifeUse: 'Used in computer algorithms, AI models, game physics, banking calculations, and engineering design.'
      },
      {
        subject: 'Physics',
        simpleMeaning:
          'Explains how motion, forces, energy, electricity, magnetism, light, and semiconductors work in the real world.',
        realLifeUse: 'Used in smartphones, electric vehicles, solar panels, medical scanners, satellites, and robotics.'
      },
      {
        subject: 'Chemistry',
        simpleMeaning:
          'Covers how atoms, molecules, reactions, fuels, batteries, polymers, and materials behave.',
        realLifeUse: 'Used in lithium-ion batteries, clean energy, medicines, water purification, and semiconductor chips.'
      }
    ],
    whatStudentsLearn: [
      'How to break big problems into clear step-by-step mathematical equations.',
      'How physical laws explain electricity, sensors, motion, and modern electronics.',
      'How chemical properties shape materials, fuels, and industrial products.',
      'Analytical discipline that prepares you for programming, engineering, and data degrees.'
    ],
    realLifeUses: [
      'Building software apps, websites, maps, and recommendation engines.',
      'Designing electric vehicles, drones, renewable solar grids, and bridges.',
      'Analyzing large datasets to forecast weather, traffic, or business sales.'
    ],
    connectedIndustries: [
      'Software & IT Services',
      'Artificial Intelligence & Data Analytics',
      'Semiconductors & Electronics',
      'Space, Defense & Aviation',
      'Clean Energy, EV & Manufacturing',
      'FinTech & Quantitative Banking'
    ],
    whoFindsInteresting: [
      'Students who enjoy puzzles, logic games, coding, or figuring out how machines and apps work.',
      'Students comfortable practicing numerical problems step by step.',
      'Students curious about AI tools, robotics, buildings, or space technology.'
    ],
    affordablePathwaysSummary:
      'You do NOT need an expensive B.Tech degree to enter software, AI, or data careers. After MPC, 3-year/4-year degrees like BCA, B.Sc. Computer Science, B.Sc. Data Science, B.Sc. Mathematics, and B.Sc. Statistics at government or state degree colleges offer strong tech pathways at much lower fees.',
    degreeOptions: [
      {
        id: 'btech_cse',
        title: 'B.Tech Computer Science & Engineering (CSE)',
        shortTitle: 'B.Tech CSE',
        badge: '4-Year Engineering',
        duration: '4 Years (8 Semesters)',
        eligibility: 'Class 12 / Intermediate with MPC (Physics, Chemistry, Mathematics) + JEE Main / State CET (EAPCET, MHT-CET, KCET, TNEA).',
        aboutCourse:
          'B.Tech CSE teaches how computers work from the inside out and how to design, build, and test software systems, websites, mobile apps, databases, and cloud platforms.',
        whatStudentsLearn: [
          'How to write clean programs in Python, Java, C++, and JavaScript.',
          'How data structures and algorithms make apps fast and reliable.',
          'How operating systems, computer networks, and cloud servers work together.',
          'How to build full-stack web apps and apply AI tools responsibly.'
        ],
        subjects: [
          'Programming in C & Python',
          'Data Structures & Algorithms',
          'Database Management Systems (SQL)',
          'Operating Systems & Computer Networks',
          'Object-Oriented Programming (Java)',
          'Software Engineering & Cloud Computing',
          'Artificial Intelligence Basics'
        ],
        skillsRequired: [
          'Basic Class 11–12 Mathematics (algebra, logic, probability)',
          'Curiosity to test code and fix bugs patiently',
          'Willingness to practice regularly on a laptop or lab computer'
        ],
        skillsToDevelop: [
          'Programming & Debugging (Python, JavaScript, SQL)',
          'Problem-Solving & Algorithmic Thinking',
          'Git version control & teamwork',
          'Clear technical communication & documentation'
        ],
        projectsAndPractical: [
          'Student expense tracker or library web app using HTML, JavaScript & SQL',
          'Mini search tool or quiz platform with clean backend APIs',
          'Final-year capstone project + 8-week summer industry internship'
        ],
        careerOpportunities: [
          'Software & Product Companies',
          'IT Services & Cloud Platforms',
          'FinTech, EdTech & E-Commerce Startups',
          'Government Digital & Research Organizations'
        ],
        jobRoles: [
          'Software Developer',
          'Web / Full-Stack Developer',
          'Backend Engineer',
          'Cloud & DevOps Trainee',
          'QA / Software Test Engineer'
        ],
        aiInThisCareer: {
          howAiHelps:
            'AI coding assistants help software engineers draft boilerplate code, find bugs faster, write unit tests, and explain unfamiliar error messages.',
          independentSkillsNeeded: [
            'Understanding core programming logic so you can verify AI-written code',
            'System design & debugging skills when things break in real life',
            'Data privacy and security awareness (never paste sensitive data into public AI tools)',
            'Communication with teammates and users'
          ]
        },
        higherStudies: [
          'M.Tech in Computer Science / AI (via GATE)',
          'MS in Computer Science / Software Engineering',
          'MBA in Technology Management or Product Management'
        ],
        roadmapFocus: {
          skillsStep: 'Learn Python/Java, Data Structures, SQL & Web Basics',
          projectsStep: 'Build 3–4 working coding projects on GitHub',
          trainingStep: 'Complete summer tech internship or open-source contribution',
          outcomeStep: 'Apply for Junior Software Developer roles or M.Tech / MS'
        }
      },
      {
        id: 'btech_ai',
        title: 'B.Tech Artificial Intelligence (AI)',
        shortTitle: 'B.Tech AI',
        badge: '4-Year Specialized Tech',
        duration: '4 Years (8 Semesters)',
        eligibility: 'Class 12 / Intermediate MPC + JEE Main or State Engineering Counselling.',
        aboutCourse:
          'B.Tech AI focuses on how computers learn from data, understand text and images, and assist humans in making predictions and decisions.',
        whatStudentsLearn: [
          'Linear algebra, probability, and statistics behind machine learning.',
          'How supervised and unsupervised machine learning models work.',
          'Basics of neural networks, computer vision, and natural language processing (NLP).',
          'How to evaluate model accuracy, bias, and ethical risks.'
        ],
        subjects: [
          'Python for Data & AI',
          'Linear Algebra & Probability',
          'Machine Learning Algorithms',
          'Deep Learning & Neural Networks',
          'Natural Language Processing (NLP)',
          'Computer Vision',
          'AI Ethics & Responsible Computing'
        ],
        skillsRequired: [
          'Interest in Mathematics (matrices, probability, calculus)',
          'Logical reasoning and analytical curiosity',
          'Patience to test experiments and analyze results'
        ],
        skillsToDevelop: [
          'Python (NumPy, Pandas, Scikit-learn, PyTorch)',
          'Data cleaning and model evaluation',
          'Prompt engineering & API integration',
          'Critical thinking to spot AI hallucinations and bias'
        ],
        projectsAndPractical: [
          'Plant leaf disease image classifier using open datasets',
          'Student study-helper Q&A tool using curated notes',
          'Traffic or rainfall trend predictor using public Indian datasets'
        ],
        careerOpportunities: [
          'AI & Machine Learning Product Teams',
          'Healthcare & AgriTech Innovation Labs',
          'Banking Fraud-Detection & Analytics Teams',
          'Autonomous Systems & Robotics Companies'
        ],
        jobRoles: [
          'Junior Machine Learning Engineer',
          'AI Application Developer',
          'NLP / Computer Vision Associate',
          'AI Quality & Evaluation Analyst'
        ],
        aiInThisCareer: {
          howAiHelps:
            'AI engineers use pre-trained foundation models and automated experimentation tools to test ideas quickly and focus on solving real domain problems.',
          independentSkillsNeeded: [
            'Strong math & statistics intuition (not just calling APIs blindly)',
            'Data preparation and careful testing against edge cases',
            'Responsible AI judgment on fairness, accuracy, and human oversight'
          ]
        },
        higherStudies: [
          'M.Tech in Artificial Intelligence / Machine Learning',
          'MS / PhD in AI Research',
          'PG Diploma in Robotics or Computational Sciences'
        ],
        roadmapFocus: {
          skillsStep: 'Master Python, Linear Algebra, Probability & ML basics',
          projectsStep: 'Build real image/text classification mini-projects',
          trainingStep: 'Join AI research lab or industry ML internship',
          outcomeStep: 'Pursue Junior AI Engineer roles or M.Tech / Research'
        }
      },
      {
        id: 'btech_ds',
        title: 'B.Tech Data Science',
        shortTitle: 'B.Tech Data Science',
        badge: '4-Year Analytics Tech',
        duration: '4 Years (8 Semesters)',
        eligibility: 'Class 12 / Intermediate MPC + JEE Main or State Engineering CET.',
        aboutCourse:
          'B.Tech Data Science teaches how to collect, clean, organize, visualize, and analyze large datasets so organizations can make smart evidence-based decisions.',
        whatStudentsLearn: [
          'How to query and organize large databases with SQL and Python.',
          'Statistical testing, forecasting, and chart storytelling.',
          'Big Data pipelines, cloud storage, and dashboard tools.',
          'Building predictive models for real business and public problems.'
        ],
        subjects: [
          'Probability & Applied Statistics',
          'Python & R Programming',
          'SQL & NoSQL Databases',
          'Data Visualization (Power BI / Tableau)',
          'Statistical Machine Learning',
          'Big Data Systems',
          'Business & Decision Analytics'
        ],
        skillsRequired: [
          'Comfort with numbers, percentages, and graphs',
          'Curious mindset that asks "why did this number change?"'
        ],
        skillsToDevelop: [
          'SQL querying & Excel/Spreadsheet modeling',
          'Python data analysis (Pandas, Matplotlib)',
          'Dashboard storytelling & business communication',
          'Hypothesis testing & statistical accuracy'
        ],
        projectsAndPractical: [
          'Interactive dashboard analyzing Indian weather, agriculture, or school performance data',
          'Customer churn or retail inventory forecasting notebook',
          'Public transport delay trend analysis report'
        ],
        careerOpportunities: [
          'E-Commerce, Logistics & Retail Tech',
          'Banking, Insurance & FinTech Analytics',
          'Healthcare Data & Public Policy Teams',
          'Consulting & Market Research Firms'
        ],
        jobRoles: [
          'Data Analyst',
          'Junior Data Scientist',
          'Business Intelligence (BI) Developer',
          'Data Engineer Trainee'
        ],
        aiInThisCareer: {
          howAiHelps:
            'AI tools speed up writing SQL queries, summarizing tables, and spotting unusual patterns in millions of rows.',
          independentSkillsNeeded: [
            'Asking the right question before looking at charts',
            'Checking data quality so garbage data never leads to wrong decisions',
            'Explaining findings clearly to non-technical managers'
          ]
        },
        higherStudies: [
          'M.Tech in Data Science / Business Analytics',
          'M.Sc. in Statistics or Quantitative Economics',
          'MBA in Business Analytics'
        ],
        roadmapFocus: {
          skillsStep: 'Build fluency in Statistics, SQL, Python & Excel/BI',
          projectsStep: 'Create 3 end-to-end data analysis dashboards with public data',
          trainingStep: 'Complete analytics internship working on real datasets',
          outcomeStep: 'Target Data Analyst / Data Scientist roles or PG Analytics'
        }
      },
      {
        id: 'btech_aids',
        title: 'B.Tech Artificial Intelligence & Data Science (AI & DS)',
        shortTitle: 'B.Tech AI & DS',
        badge: '4-Year Combined Track',
        duration: '4 Years (8 Semesters)',
        eligibility: 'Class 12 / Intermediate MPC + JEE Main or State CET.',
        aboutCourse:
          'B.Tech AI & DS combines Data Science (analyzing and organizing data) with Artificial Intelligence (building smart models that learn from that data).',
        whatStudentsLearn: [
          'Software engineering foundations alongside statistics and data mining.',
          'How clean data pipelines feed reliable AI applications.',
          'Machine learning, deep learning, and cloud deployment basics.'
        ],
        subjects: [
          'Data Structures & Python Programming',
          'Statistics & Exploratory Data Analysis',
          'Database Systems & Data Warehousing',
          'Machine Learning & Deep Learning',
          'Big Data Analytics',
          'Generative AI & Ethics'
        ],
        skillsRequired: ['Class 11–12 Maths', 'Curiosity for coding + data patterns'],
        skillsToDevelop: [
          'Python, SQL & Data Visualization',
          'Model building, validation & error analysis',
          'Communication & project teamwork'
        ],
        projectsAndPractical: [
          'End-to-end dashboard + prediction tool (e.g., crop yield or electricity demand forecast)',
          'Clean dataset pipeline with documented accuracy metrics'
        ],
        careerOpportunities: [
          'Technology & SaaS Product Companies',
          'Financial Analytics & Consulting',
          'HealthTech & Smart City Initiatives'
        ],
        jobRoles: [
          'AI & Data Analyst',
          'Associate ML Engineer',
          'Data Engineering Associate',
          'Analytics Software Developer'
        ],
        aiInThisCareer: {
          howAiHelps:
            'AI accelerates code generation, automated data profiling, and rapid model comparison.',
          independentSkillsNeeded: [
            'Mathematical reasoning & data verification',
            'Understanding real user requirements',
            'Responsible and transparent AI reporting'
          ]
        },
        higherStudies: ['M.Tech AI / Data Science', 'MS Analytics', 'MBA'],
        roadmapFocus: {
          skillsStep: 'Combine Python/SQL coding with Statistics and ML foundations',
          projectsStep: 'Publish 3 combined Data + AI notebooks and web demos',
          trainingStep: 'Intern in a data science or software analytics team',
          outcomeStep: 'Move into Data/AI engineering roles or M.Tech / MS'
        }
      },
      {
        id: 'bca_track',
        title: 'BCA — Bachelor of Computer Applications (General & Specializations)',
        shortTitle: 'BCA & Specializations',
        badge: 'Affordable Tech Pathway',
        duration: '3 Years (or 4 Years under NEP Honours)',
        eligibility:
          'Class 12 / Intermediate from MPC (also open in many universities to MEC/Commerce/Arts students; check university Maths requirement). Admitted via State Degree Portals (TS DOST, AP OAMDC, MAH-BCA-CET), CUET-UG, or college merit.',
        isAffordableAlternative: true,
        affordablePathwayNote:
          'BCA is a strong, affordable alternative to B.Tech! State and government degree colleges offer BCA at a fraction of engineering fees, focusing directly on software, databases, web apps, and practical IT skills without heavy physics/mechanics labs.',
        aboutCourse:
          'BCA focuses purely on computer applications, programming, databases, web development, and modern IT specializations like AI & Machine Learning, Cloud Computing, Data Science, and Cybersecurity.',
        whatStudentsLearn: [
          'Practical coding in C, Python, Java, HTML/CSS, JavaScript, and PHP/Node.',
          'How to design databases (SQL) and build business web or mobile apps.',
          'Optional BCA specializations in AI & ML, Data Analytics, Cloud, or Cybersecurity.'
        ],
        subjects: [
          'Programming Fundamentals (C, Python, Java)',
          'Web Development (HTML, CSS, JavaScript)',
          'Database Management Systems (SQL)',
          'Data Structures & Operating Systems',
          'Software Engineering & Testing',
          'Specialization Electives: AI & ML / Data Science / Cloud / Cybersecurity'
        ],
        skillsRequired: [
          'Basic logical thinking and comfort using a computer',
          'Motivation to practice coding projects outside classroom hours'
        ],
        skillsToDevelop: [
          'Full-Stack Web or App Development',
          'SQL & Cloud Deployment Basics',
          'Problem-Solving & GitHub Portfolio Building',
          'Workplace English & Interview Communication'
        ],
        projectsAndPractical: [
          'College event portal or local shop billing web app',
          'BCA specialization capstone (e.g., AI chatbot helper or sales dashboard)'
        ],
        careerOpportunities: [
          'IT Services & Software Consultancies',
          'Web & Mobile App Agencies',
          'Cloud Support & Startups',
          'E-Commerce & Digital Operations'
        ],
        jobRoles: [
          'Junior Software / Web Developer',
          'Associate IT Analyst',
          'QA / Software Tester',
          'Database / Support Engineer',
          'Junior Data / AI Tool Specialist'
        ],
        aiInThisCareer: {
          howAiHelps:
            'AI coding companions help BCA students learn syntax faster, debug websites, and build richer portfolio projects.',
          independentSkillsNeeded: [
            'Writing and understanding code logic without copy-pasting blindly',
            'Hands-on project experience and clean GitHub portfolio',
            'Communication, teamwork, and practical aptitude'
          ]
        },
        higherStudies: [
          'MCA (Master of Computer Applications — makes BCA graduates equivalent in tech eligibility to B.Tech!)',
          'M.Sc. Computer Science / Data Science',
          'MBA (IT / Systems / Analytics)'
        ],
        roadmapFocus: {
          skillsStep: 'Learn Python/JavaScript, SQL, Web Dev & Specialization basics',
          projectsStep: 'Build 3 practical apps/websites and host them online',
          trainingStep: 'Do a 6–8 week IT internship or freelance community project',
          outcomeStep: 'Start IT developer roles or pursue MCA for senior tech growth'
        }
      },
      {
        id: 'bsc_cs',
        title: 'B.Sc. Computer Science',
        shortTitle: 'B.Sc. Computer Science',
        badge: 'Affordable Tech Pathway',
        duration: '3 Years (4 Years for Honours/Research under NEP)',
        eligibility:
          'Class 12 / Intermediate MPC (or Science with Mathematics / Computer Science). Admissions via CUET-UG, TS DOST, AP OAMDC, TNGASA, UUCMS, or university merit.',
        isAffordableAlternative: true,
        affordablePathwayNote:
          'Offered widely in government, aided, and university degree colleges across India at very low tuition fees, B.Sc. Computer Science gives a rock-solid foundation in computing and math for tech jobs or MCA/M.Sc.',
        aboutCourse:
          'B.Sc. Computer Science teaches the scientific principles of computing alongside practical programming, algorithms, operating systems, and database management.',
        whatStudentsLearn: [
          'Core programming languages (C, Python, Java) and algorithms.',
          'How computer hardware, logic gates, and operating systems function.',
          'How to build software and combine computing with Mathematics or Electronics.'
        ],
        subjects: [
          'Discrete Mathematics & Logic',
          'Programming in C, Python & Java',
          'Data Structures & Algorithms',
          'Database Management Systems',
          'Computer Organization & Operating Systems',
          'Web Technologies & Computer Networks'
        ],
        skillsRequired: ['Class 11–12 Mathematics basics', 'Interest in logic & coding'],
        skillsToDevelop: [
          'Structured programming & algorithmic thinking',
          'SQL, Linux & Git basics',
          'Problem-solving & analytical reasoning'
        ],
        projectsAndPractical: [
          'Console or web-based quiz & attendance tracker',
          'Algorithm visualizer or mini database application'
        ],
        careerOpportunities: [
          'IT & Software Firms',
          'Testing, Cloud & Tech Support Teams',
          'Education Tech & Research Assistants'
        ],
        jobRoles: [
          'Junior Software Programmer',
          'Web Developer',
          'System / Network Support Analyst',
          'QA Automation Trainee'
        ],
        aiInThisCareer: {
          howAiHelps:
            'AI assistants help explain complex computer science theory, speed up testing, and generate sample datasets.',
          independentSkillsNeeded: [
            'Strong command over algorithms, databases, and debugging',
            'Independent coding projects beyond textbook lab programs',
            'Clear communication skills'
          ]
        },
        higherStudies: [
          'M.Sc. Computer Science',
          'MCA (Master of Computer Applications)',
          'MBA or M.Sc. Data Science / AI'
        ],
        roadmapFocus: {
          skillsStep: 'Master Python/Java, Data Structures, SQL & Web Fundamentals',
          projectsStep: 'Complete 3 independent software or web projects',
          trainingStep: 'Join coding workshops, hackathons, or summer internship',
          outcomeStep: 'Enter IT roles or upgrade via MCA / M.Sc. CS'
        }
      },
      {
        id: 'bsc_ds',
        title: 'B.Sc. Data Science (and B.Sc. MSDS)',
        shortTitle: 'B.Sc. Data Science',
        badge: 'Affordable Data Pathway',
        duration: '3 Years (4 Years Honours under NEP)',
        eligibility:
          'Class 12 / Intermediate with Mathematics (MPC, MBiPC, or MEC where university allows). Admitted via State Degree Portals (e.g., TS DOST MSDS), CUET-UG, or college merit.',
        isAffordableAlternative: true,
        affordablePathwayNote:
          'Degrees like B.Sc. Data Science and B.Sc. MSDS (Mathematics, Statistics & Data Science) available in state degree colleges provide direct entry into data analytics and AI careers at much lower cost than private B.Tech.',
        aboutCourse:
          'B.Sc. Data Science blends Mathematics, Applied Statistics, and Programming so you learn how to turn messy real-world numbers into clear insights and predictions.',
        whatStudentsLearn: [
          'Probability, statistical inference, and mathematical modeling.',
          'Python, R, SQL, and spreadsheet data analysis.',
          'Building visual charts and introductory machine learning models.'
        ],
        subjects: [
          'Calculus & Linear Algebra',
          'Probability & Statistical Inference',
          'Python & R for Data Science',
          'SQL & Data Wrangling',
          'Data Visualization & BI Tools',
          'Introduction to Machine Learning'
        ],
        skillsRequired: ['Comfort with Class 11–12 Mathematics', 'Curiosity about numbers & patterns'],
        skillsToDevelop: [
          'Statistical thinking & hypothesis testing',
          'Python (Pandas) & SQL querying',
          'Dashboard design & storytelling with charts'
        ],
        projectsAndPractical: [
          'Analyze public Indian census, health, or cricket data in Python',
          'Build an interactive Excel / Power BI decision dashboard'
        ],
        careerOpportunities: [
          'Data Analytics & Business Intelligence Firms',
          'Banking, Insurance & Retail Analytics',
          'Healthcare & Research Data Teams'
        ],
        jobRoles: [
          'Junior Data Analyst',
          'Business Intelligence Analyst',
          'Reporting & MIS Analyst',
          'Junior Data Scientist (after strong projects/PG)'
        ],
        aiInThisCareer: {
          howAiHelps:
            'AI accelerates code snippets, chart generation, and summarizing insights from large tables.',
          independentSkillsNeeded: [
            'Strong statistics foundation so you spot misleading averages or correlations',
            'Data cleaning discipline & SQL mastery',
            'Clear storytelling to explain numbers in plain language'
          ]
        },
        higherStudies: [
          'M.Sc. Data Science / Statistics / AI',
          'MCA',
          'MBA in Business Analytics'
        ],
        roadmapFocus: {
          skillsStep: 'Build Statistics, Python, SQL & Visualization skills',
          projectsStep: 'Publish 3 real-world dataset analysis case studies',
          trainingStep: 'Complete an analytics internship or campus data project',
          outcomeStep: 'Apply for Data Analyst roles or M.Sc. Data Science'
        }
      },
      {
        id: 'bsc_math',
        title: 'B.Sc. Mathematics',
        shortTitle: 'B.Sc. Mathematics',
        badge: 'Affordable Foundation Pathway',
        duration: '3 Years (4 Years Honours under NEP)',
        eligibility: 'Class 12 / Intermediate with Mathematics (MPC / MBiPC / MEC).',
        isAffordableAlternative: true,
        affordablePathwayNote:
          'One of the most affordable and respected foundational degrees across government and university colleges—highly valued in AI, cryptography, actuarial science, teaching, and competitive exams.',
        aboutCourse:
          'B.Sc. Mathematics develops deep analytical thinking through calculus, linear algebra, number theory, differential equations, and mathematical modeling.',
        whatStudentsLearn: [
          'Abstract and applied mathematics used in cryptography, AI, and physics.',
          'How to prove statements rigorously and model real-world systems.',
          'Computational math using Python/MATLAB when paired with CS/Stats.'
        ],
        subjects: [
          'Real & Complex Analysis',
          'Linear & Abstract Algebra',
          'Differential Equations',
          'Probability & Numerical Methods',
          'Discrete Mathematics & Graph Theory',
          'Programming / Statistics Electives'
        ],
        skillsRequired: ['Enjoyment of Mathematics & logical puzzles'],
        skillsToDevelop: [
          'Rigorous quantitative problem-solving',
          'Python / LaTeX / Mathematical computing',
          'Analytical communication & tutoring'
        ],
        projectsAndPractical: [
          'Mathematical modeling of disease spread or traffic flow using Python',
          'Cryptography or optimization mini-study'
        ],
        careerOpportunities: [
          'Data Science & Quantitative Finance (when paired with coding)',
          'Actuarial Science & Banking',
          'Teaching, EdTech & Scientific Research',
          'Government & Banking Exams'
        ],
        jobRoles: [
          'Quantitative Analyst Trainee',
          'Actuarial Analyst (with IAI exams)',
          'Data / Operations Analyst',
          'Mathematics Educator / Content Specialist'
        ],
        aiInThisCareer: {
          howAiHelps:
            'AI helps test equations, generate visualizations, and speed up coding simulations.',
          independentSkillsNeeded: [
            'Logical proof verification (AI often makes subtle math errors!)',
            'Pairing math theory with Python/SQL for industry readiness',
            'Clear explanation skills'
          ]
        },
        higherStudies: [
          'M.Sc. Mathematics / Applied Mathematics (via IIT JAM / CUET-PG)',
          'MCA or M.Sc. Data Science',
          'B.Ed. for teaching or Actuarial Fellowship'
        ],
        roadmapFocus: {
          skillsStep: 'Combine Core Maths with Python, SQL or Actuarial papers',
          projectsStep: 'Create 2 computational math or data modeling projects',
          trainingStep: 'Complete research/teaching fellowship or analytics internship',
          outcomeStep: 'Pursue M.Sc. (IIT JAM), MCA, Data roles, or Actuarial tracks'
        }
      },
      {
        id: 'bsc_stats',
        title: 'B.Sc. Statistics',
        shortTitle: 'B.Sc. Statistics',
        badge: 'Affordable Analytics Pathway',
        duration: '3 Years (4 Years Honours under NEP)',
        eligibility: 'Class 12 / Intermediate with Mathematics (MPC / MBiPC / MEC/SEBA).',
        isAffordableAlternative: true,
        affordablePathwayNote:
          'Statistics is the mathematical backbone of Data Science, AI evaluation, Clinical Trials, and Actuarial Risk—and B.Sc. Statistics is widely available at affordable degree college fees.',
        aboutCourse:
          'B.Sc. Statistics teaches how to design surveys and experiments, measure uncertainty with probability, and draw reliable conclusions from real data.',
        whatStudentsLearn: [
          'Probability distributions, sampling theory, and regression modeling.',
          'How clinical trials, opinion polls, and insurance pricing work.',
          'Statistical computing using R, Python, Excel, and SPSS.'
        ],
        subjects: [
          'Probability Theory & Distributions',
          'Statistical Inference & Hypothesis Testing',
          'Regression & Multivariate Analysis',
          'Sampling Theory & Design of Experiments',
          'R / Python Statistical Computing',
          'Operations Research & Demography'
        ],
        skillsRequired: ['Comfort with Mathematics, probability, and logical interpretation'],
        skillsToDevelop: [
          'R, Python & SQL for statistical analysis',
          'Experimental design & A/B testing',
          'Clear reporting of uncertainty & risk'
        ],
        projectsAndPractical: [
          'Survey analysis project on local transport, student habits, or health metrics',
          'Regression model predicting housing or crop trends in R/Python'
        ],
        careerOpportunities: [
          'Data Analytics & Market Research',
          'Clinical Trials & Biopharma Companies',
          'Insurance & Actuarial Firms',
          'Government Statistical Services (ISS)'
        ],
        jobRoles: [
          'Statistical Analyst',
          'Data Analyst',
          'Biostatistician Associate',
          'Risk & Actuarial Trainee'
        ],
        aiInThisCareer: {
          howAiHelps:
            'AI automates routine chart creation and basic scripts, letting statisticians focus on experimental validity and risk.',
          independentSkillsNeeded: [
            'Spotting biased samples and flawed statistical claims',
            'Programming in R/Python and SQL',
            'Explaining statistical findings simply to decision-makers'
          ]
        },
        higherStudies: [
          'M.Sc. Statistics (ISI, IIT JAM, Central Universities)',
          'M.Sc. Data Science / Biostatistics',
          'Indian Statistical Service (ISS) or Actuarial Exams'
        ],
        roadmapFocus: {
          skillsStep: 'Master Probability, Inference, R/Python & SQL',
          projectsStep: 'Publish 2–3 real survey or regression case studies',
          trainingStep: 'Intern in market research, analytics, or clinical data teams',
          outcomeStep: 'Join Analyst/Risk roles or pursue M.Sc. Statistics (ISI/IIT JAM)'
        }
      },
      {
        id: 'btech_core',
        title: 'Other Relevant Degrees (B.Tech ECE / Mechanical / Civil / B.Arch)',
        shortTitle: 'Core Engg & B.Arch',
        badge: '4–5 Year Core STEM',
        duration: '4 Years (B.Tech) / 5 Years (B.Arch)',
        eligibility: 'Class 12 MPC (+ NATA/JEE Paper 2 for B.Arch; JEE Main / State CET for B.Tech).',
        aboutCourse:
          'Beyond software, MPC opens Electronics & VLSI (ECE), Mechanical & Robotics, Electrical & EV Systems, Civil Infrastructure, and Architecture (B.Arch).',
        whatStudentsLearn: [
          'How electronic chips, embedded sensors, machines, power grids, or buildings are designed and tested.',
          'Combining hardware physics with CAD design, simulation, and coding.'
        ],
        subjects: [
          'Engineering Mathematics & Mechanics',
          'Circuits, Microcontrollers & VLSI (ECE/EEE)',
          'Thermodynamics & CAD Design (Mechanical)',
          'Structural Analysis & Surveying (Civil/Arch)'
        ],
        skillsRequired: ['Physics & Maths interest', 'Visual/spatial thinking for hardware or design'],
        skillsToDevelop: [
          'CAD / MATLAB / Embedded C or Python',
          'Hardware prototyping & safety standards',
          'Project management & teamwork'
        ],
        projectsAndPractical: [
          'Arduino/IoT smart home sensor or solar tracker prototype',
          'CAD 3D mechanical part or sustainable building design model'
        ],
        careerOpportunities: [
          'Semiconductor & Electronics Firms',
          'EV, Automotive & Aerospace Manufacturing',
          'Infrastructure, Renewable Energy & Architecture Studios',
          'PSU Technical Services (via GATE)'
        ],
        jobRoles: [
          'Embedded Systems Engineer',
          'Design / CAD Engineer',
          'Electrical / EV Systems Trainee',
          'Site / Structural Engineer or Junior Architect'
        ],
        aiInThisCareer: {
          howAiHelps:
            'AI accelerates CAD generative design, circuit testing, predictive machine maintenance, and energy modeling.',
          independentSkillsNeeded: [
            'Core physics & engineering judgment (safety cannot be guessed by AI!)',
            'Hands-on lab & prototyping skills',
            'Interdisciplinary coding + hardware fluency'
          ]
        },
        higherStudies: ['M.Tech (GATE)', 'M.Arch / Urban Planning', 'MBA Operations'],
        roadmapFocus: {
          skillsStep: 'Build Engineering Physics, CAD/Simulation & Python/Embedded skills',
          projectsStep: 'Create working hardware, IoT, or design prototypes',
          trainingStep: 'Complete manufacturing, plant, or studio internship',
          outcomeStep: 'Pursue Core Engineering roles, GATE/PSUs, or M.Tech'
        }
      }
    ]
  },

  bipc: {
    id: 'bipc',
    code: 'BiPC',
    fullName: 'BiPC — Biology, Physics, Chemistry',
    boardAliases: 'CBSE / ISC: Science (PCB) · Karnataka PUC: PCBH / PCBC · TSBIE / BIEAP: BiPC',
    quizStreamKey: 'bio_health',
    standsFor:
      'BiPC stands for Biology (Botany & Zoology), Physics, and Chemistry. It is the core stream for medicine, healthcare, pharmacy, agriculture, and life sciences.',
    overview:
      'BiPC helps you understand how the human body, plants, microorganisms, medicines, and ecosystems work. Beyond MBBS, it opens major careers in biotechnology, pharmacy, nursing, genetics, nutrition, and health research.',
    subjectsTeach: [
      {
        subject: 'Biology (Botany & Zoology)',
        simpleMeaning:
          'Teaches how cells, DNA, human organs, diseases, immunity, plants, and ecosystems grow and stay healthy.',
        realLifeUse: 'Used in medical diagnosis, vaccine creation, genetics, crop improvement, and nutrition.'
      },
      {
        subject: 'Chemistry',
        simpleMeaning:
          'Covers organic molecules, biomolecules, biochemical reactions, and chemical compounds.',
        realLifeUse: 'Used in making safe medicines, blood tests, lab diagnostics, and food safety checks.'
      },
      {
        subject: 'Physics',
        simpleMeaning:
          'Explains optics, radiation, fluid pressure, electricity, and waves.',
        realLifeUse: 'Used in X-ray, MRI, ultrasound scanners, eye lenses, and hospital life-support machines.'
      }
    ],
    whatStudentsLearn: [
      'Human anatomy, physiology, genetics, and how diseases affect the body.',
      'How chemical compounds interact with living cells to heal illness.',
      'Scientific observation, laboratory discipline, and careful record-keeping.',
      'How physics powers modern medical imaging and laboratory instruments.'
    ],
    realLifeUses: [
      'Treating patients in hospitals, clinics, dental care, and physiotherapy.',
      'Developing new vaccines, antibiotics, and diagnostic blood tests.',
      'Improving sustainable farming, food nutrition, and environmental protection.'
    ],
    connectedIndustries: [
      'Hospitals & Clinical Healthcare',
      'Pharmaceuticals & Drug Discovery',
      'Biotechnology & Genetics Labs',
      'Diagnostic & Pathology Centers',
      'Agriculture, Food Science & Nutrition',
      'HealthTech & Bioinformatics'
    ],
    whoFindsInteresting: [
      'Students fascinated by how the human body, brain, plants, and nature work.',
      'Students who want to help patients, animals, or communities stay healthy.',
      'Students who enjoy biology diagrams, lab experiments, and careful observation.'
    ],
    affordablePathwaysSummary:
      'Medicine (MBBS) is not the only rewarding path after BiPC. Affordable degree pathways like B.Sc. Biotechnology, B.Sc. Microbiology, B.Pharm, B.Sc. Nursing, Physiotherapy (BPT), Medical Lab Technology (MLT), and B.Sc. Agriculture lead to respected healthcare and life-science careers.',
    degreeOptions: [
      {
        id: 'mbbs_med',
        title: 'MBBS — Bachelor of Medicine and Bachelor of Surgery',
        shortTitle: 'MBBS',
        badge: 'Clinical Medical Track',
        duration: '5.5 Years (4.5 Years Academic + 1 Year Compulsory Internship)',
        eligibility: 'Class 12 / Intermediate BiPC (PCB) + NEET-UG qualification & counselling.',
        aboutCourse:
          'MBBS trains you to become a licensed medical doctor who diagnoses illnesses, prescribes safe treatments, performs clinical procedures, and cares for patients.',
        whatStudentsLearn: [
          'Complete human anatomy, physiology, and biochemistry.',
          'How diseases work (pathology, microbiology, pharmacology).',
          'Clinical care across medicine, surgery, pediatrics, and community health.'
        ],
        subjects: [
          'Human Anatomy & Physiology',
          'Biochemistry & Pathology',
          'Pharmacology & Microbiology',
          'General Medicine & Surgery',
          'Pediatrics, Obstetrics & Community Medicine'
        ],
        skillsRequired: [
          'Empathy, patience, and calm decision-making',
          'Long-term dedication to continuous study'
        ],
        skillsToDevelop: [
          'Clinical observation & patient communication',
          'Medical ethics & evidence-based diagnosis',
          'Teamwork in hospital settings'
        ],
        projectsAndPractical: [
          'Anatomy & pathology lab dissections and case studies',
          'Clinical ward rotations & 1-year rotatory hospital internship'
        ],
        careerOpportunities: [
          'Government & Private Hospitals',
          'Community Health & Primary Clinics',
          'Medical Research & Public Health Organizations'
        ],
        jobRoles: [
          'Junior Resident Medical Officer',
          'General Physician (after registration)',
          'Specialist Doctor (after MD/MS)'
        ],
        aiInThisCareer: {
          howAiHelps:
            'AI assists doctors by flagging suspicious findings in X-rays/MRIs, summarizing patient notes, and highlighting possible drug interactions.',
          independentSkillsNeeded: [
            'Clinical judgment and physical patient examination (AI cannot examine a patient)',
            'Compassion, ethical consent, and reassuring human communication',
            'Verifying every AI suggestion against medical science'
          ]
        },
        higherStudies: ['MD / MS Medical Specialties (via NEET-PG)', 'MPH (Master of Public Health)', 'Clinical Research'],
        roadmapFocus: {
          skillsStep: 'Build NCERT Biology, Chemistry & Physics depth for NEET-UG',
          projectsStep: 'Engage in clinical shadowing, community health & medical labs',
          trainingStep: 'Complete 1-year compulsory clinical hospital internship',
          outcomeStep: 'Practice as a Doctor or specialize via MD / MS / Public Health'
        }
      },
      {
        id: 'bds_ayush',
        title: 'BDS / BAMS / BHMS (Dental & AYUSH Healthcare)',
        shortTitle: 'BDS / AYUSH',
        badge: 'Allied Clinical Degrees',
        duration: '5–5.5 Years (including Internship)',
        eligibility: 'Class 12 / Intermediate BiPC (PCB) + NEET-UG.',
        aboutCourse:
          'These clinical degrees train specialists in dental & oral surgery (BDS), Ayurveda (BAMS), and Homeopathy (BHMS), combining anatomy with specialized healthcare practice.',
        whatStudentsLearn: [
          'Core medical sciences (anatomy, physiology, pathology) plus specialized clinical care.',
          'Patient consultation, preventive care, and clinic practice.'
        ],
        subjects: [
          'Human Anatomy & Physiology',
          'Dental Materials / Ayurvedic or Homeopathic Materia Medica',
          'Pathology & Pharmacology',
          'Clinical Practice & Surgery Basics'
        ],
        skillsRequired: ['Careful hands, observation skills & empathy for patients'],
        skillsToDevelop: [
          'Clinical diagnosis & patient counseling',
          'Manual precision (especially for BDS)',
          'Healthcare hygiene & clinic management'
        ],
        projectsAndPractical: [
          'Clinical dental/OPD procedures under faculty supervision',
          '1-year compulsory clinical internship'
        ],
        careerOpportunities: [
          'Hospitals & Specialty Clinics',
          'Independent Healthcare Practice',
          'Wellness, Pharma & Public Health Programs'
        ],
        jobRoles: ['Dental Surgeon', 'AYUSH Medical Officer', 'Clinical Wellness Consultant'],
        aiInThisCareer: {
          howAiHelps:
            'AI helps analyze dental X-rays, organize patient histories, and manage clinic scheduling.',
          independentSkillsNeeded: [
            'Hands-on clinical skill and accurate diagnosis',
            'Patient trust, clear communication, and medical ethics'
          ]
        },
        higherStudies: ['MDS / MD (AYUSH)', 'Master of Hospital Administration (MHA)', 'MPH'],
        roadmapFocus: {
          skillsStep: 'Prepare BiPC fundamentals & clinical precision',
          projectsStep: 'Complete pre-clinical lab models and community health camps',
          trainingStep: 'Finish compulsory 1-year clinical OPD internship',
          outcomeStep: 'Join hospital/clinic practice or pursue MDS / MHA / MPH'
        }
      },
      {
        id: 'bpharm',
        title: 'B.Pharm / Pharm.D (Pharmacy & Pharmaceutical Sciences)',
        shortTitle: 'B.Pharm / Pharm.D',
        badge: 'Affordable Pharma Pathway',
        duration: '4 Years (B.Pharm) / 6 Years (Pharm.D)',
        eligibility: 'Class 12 BiPC (or MPC) + State EAPCET / MHT-CET / KCET / Pharmacy Counselling.',
        isAffordableAlternative: true,
        affordablePathwayNote:
          'Strong alternative to MBBS with high demand across India’s huge pharmaceutical manufacturing, quality control, clinical trial, and hospital pharmacy sectors.',
        aboutCourse:
          'Pharmacy teaches how medicines are discovered, formulated into safe tablets/vaccines, tested for quality, and used safely in patients.',
        whatStudentsLearn: [
          'How drugs work inside the body (pharmacology).',
          'Pharmaceutical chemistry, formulation manufacturing, and safety regulations.',
          'Clinical medication safety and drug-interaction checks.'
        ],
        subjects: [
          'Pharmaceutics & Drug Formulation',
          'Pharmaceutical Chemistry',
          'Pharmacology & Toxicology',
          'Human Anatomy & Physiology',
          'Pharmacognosy (Natural Medicines)',
          'Pharmaceutical Quality Assurance'
        ],
        skillsRequired: ['Interest in Chemistry & Biology', 'Attention to detail and safety'],
        skillsToDevelop: [
          'Laboratory testing & analytical instruments',
          'Quality control documentation & regulatory compliance',
          'Clinical communication & patient safety awareness'
        ],
        projectsAndPractical: [
          'Formulating and testing stable emulsions or herbal extracts in lab',
          'Industrial pharma plant training or hospital pharmacy internship'
        ],
        careerOpportunities: [
          'Pharmaceutical Manufacturing & R&D Companies',
          'Clinical Trials & Regulatory Affairs',
          'Hospital & Community Pharmacies'
        ],
        jobRoles: [
          'Quality Control / Quality Assurance Analyst',
          'Drug Formulation Associate',
          'Clinical Research Coordinator',
          'Registered Pharmacist'
        ],
        aiInThisCareer: {
          howAiHelps:
            'AI accelerates drug-molecule screening, predicts side effects, and checks clinical trial data faster.',
          independentSkillsNeeded: [
            'Wet-lab accuracy and chemical safety discipline',
            'Understanding regulatory rules (CDSCO/FDA) before trusting AI predictions',
            'Careful patient counseling'
          ]
        },
        higherStudies: ['M.Pharm (via GPAT)', 'MBA in Pharma Management', 'MS Clinical Research'],
        roadmapFocus: {
          skillsStep: 'Master Pharmacology, Chemistry & Quality Lab Techniques',
          projectsStep: 'Complete lab formulation & clinical case projects',
          trainingStep: 'Do industrial pharma manufacturing or hospital training',
          outcomeStep: 'Enter Pharma R&D/QC/Clinical Research or pursue M.Pharm (GPAT)'
        }
      },
      {
        id: 'bsc_biotech',
        title: 'B.Sc. Biotechnology / Microbiology / Genetics',
        shortTitle: 'B.Sc. Biotech & Life Sci',
        badge: 'Affordable Research Pathway',
        duration: '3 Years (4 Years Honours under NEP)',
        eligibility: 'Class 12 / Intermediate BiPC (PCB) via State Degree Portals, CUET-UG, or merit.',
        isAffordableAlternative: true,
        affordablePathwayNote:
          'Widely available at affordable degree college fees—an ideal doorway into genetics, vaccines, food biotech, environmental testing, and bioinformatics.',
        aboutCourse:
          'Biotechnology & Microbiology explore how cells, DNA, bacteria, and enzymes can be used to develop diagnostics, vaccines, clean biofuels, and stronger crops.',
        whatStudentsLearn: [
          'DNA, genetics, molecular biology, and immunology.',
          'Safe culturing of microbes and lab analysis techniques (PCR, chromatography).',
          'How biology connects with computer analysis (bioinformatics).'
        ],
        subjects: [
          'Cell Biology & Genetics',
          'Microbiology & Immunology',
          'Biochemistry & Molecular Biology',
          'Recombinant DNA Technology',
          'Biostatistics & Bioinformatics Basics'
        ],
        skillsRequired: ['Curiosity about Biology & lab experiments'],
        skillsToDevelop: [
          'Sterile lab techniques & microscopy',
          'Data analysis & basic Python/Bioinformatics tools',
          'Scientific report writing'
        ],
        projectsAndPractical: [
          'DNA extraction or water microbial quality lab study',
          'Sequence comparison mini-project using public NCBI databases'
        ],
        careerOpportunities: [
          'Biotech & Vaccine Labs',
          'Food Safety, Dairy & Diagnostics Testing',
          'Agricultural & Environmental Research'
        ],
        jobRoles: [
          'Junior Lab Research Assistant',
          'Microbiology Quality Analyst',
          'Clinical Data / Bioinformatics Trainee'
        ],
        aiInThisCareer: {
          howAiHelps:
            'AI models predict protein shapes (like AlphaFold) and scan genetic databases rapidly.',
          independentSkillsNeeded: [
            'Hands-on wet-lab validation (every AI biology prediction must be tested in a real lab!)',
            'Biostatistics literacy',
            'Biosafety and research ethics'
          ]
        },
        higherStudies: ['M.Sc. Biotechnology / Microbiology (via IIT JAM / GAT-B)', 'PhD Research', 'MBA Biotech'],
        roadmapFocus: {
          skillsStep: 'Build Genetics, Lab Techniques & Bioinformatics data skills',
          projectsStep: 'Conduct lab experiments and sequence analysis mini-projects',
          trainingStep: 'Intern at a biotech, diagnostic, or university research lab',
          outcomeStep: 'Join Biotech/QC labs or pursue M.Sc. via GAT-B / IIT JAM'
        }
      },
      {
        id: 'nursing_allied',
        title: 'B.Sc. Nursing & Allied Health (BPT Physiotherapy / MLT / Optometry)',
        shortTitle: 'Nursing & Allied Health',
        badge: 'Affordable Healthcare Pathway',
        duration: '3–4.5 Years (including Clinical Internship)',
        eligibility: 'Class 12 BiPC (PCB); some states use NEET-UG or state nursing/paramedical counselling.',
        isAffordableAlternative: true,
        affordablePathwayNote:
          'High real-world healthcare impact with strong hospital demand in India and globally—and generally much more affordable than private medical seats.',
        aboutCourse:
          'Nursing and Allied Health degrees prepare frontline healthcare professionals who deliver patient care, physical rehabilitation (BPT), lab diagnostics (MLT), and vision care (Optometry).',
        whatStudentsLearn: [
          'Clinical patient care, emergency response, and anatomy.',
          'Diagnostic lab testing (MLT), physical therapy exercises (BPT), or eye diagnostics (Optometry).'
        ],
        subjects: [
          'Anatomy, Physiology & Microbiology',
          'Clinical Nursing / Physiotherapy / Lab Diagnostics',
          'Pharmacology & Patient Safety',
          'Community Health & Rehabilitation'
        ],
        skillsRequired: ['Care for people, patience & teamwork'],
        skillsToDevelop: [
          'Clinical procedures & diagnostic accuracy',
          'Empathetic bedside communication',
          'Hospital workflow & infection control'
        ],
        projectsAndPractical: [
          'Supervised hospital ward, ICU, lab, or physiotherapy clinic rotations'
        ],
        careerOpportunities: [
          'Hospitals, Trauma Centers & Diagnostic Chains',
          'Rehabilitation & Sports Clinics',
          'Community & Public Health Missions'
        ],
        jobRoles: [
          'Registered Staff Nurse',
          'Physiotherapist (BPT)',
          'Medical Lab Technologist',
          'Clinical Optometrist'
        ],
        aiInThisCareer: {
          howAiHelps:
            'AI wearable monitors and smart lab analyzers alert nurses and technologists early when patient vitals change.',
          independentSkillsNeeded: [
            'Hands-on physical care and patient reassurance',
            'Double-checking instrument readings before reporting',
            'Calm response during emergencies'
          ]
        },
        higherStudies: ['M.Sc. Nursing / MPT (Master of Physiotherapy)', 'Master of Hospital Administration'],
        roadmapFocus: {
          skillsStep: 'Learn Anatomy, Clinical Care & Diagnostic Accuracy',
          projectsStep: 'Document clinical case studies during lab & ward postings',
          trainingStep: 'Complete hospital clinical internship',
          outcomeStep: 'Work in Hospitals/Rehab Centers or specialize with M.Sc./MPT'
        }
      },
      {
        id: 'btech_biotech_biomed',
        title: 'B.Tech Biotechnology / Biomedical Engineering (Check Eligibility)',
        shortTitle: 'B.Tech Biotech / Biomed',
        badge: 'Bio + Engineering Track',
        duration: '4 Years',
        eligibility:
          'Important Eligibility Check: Some universities accept BiPC (PCB) directly for B.Tech Biotechnology (often with a 1st-year bridge Maths course), while many B.Tech Biomedical programs require Mathematics (MPC or MBiPC). Always verify university eligibility.',
        aboutCourse:
          'Combines biological science with engineering principles to design bioreactors, prosthetic devices, medical sensors, and genetic engineering tools.',
        whatStudentsLearn: [
          'Bioprocess engineering, medical instrumentation, and molecular biology.',
          'Basic computing, biostatistics, and engineering design.'
        ],
        subjects: [
          'Cell & Molecular Biology',
          'Bioprocess & Biochemical Engineering',
          'Biomedical Instrumentation / Biosensors',
          'Bioinformatics & Biostatistics'
        ],
        skillsRequired: ['Interest in both Biology and Engineering tools'],
        skillsToDevelop: ['Lab + computational modeling skills', 'Bioprocess design & safety testing'],
        projectsAndPractical: [
          'Prototype pulse-oximeter sensor or small-scale fermentation experiment'
        ],
        careerOpportunities: ['Medical Device Companies', 'Biopharma & Vaccine Plants', 'HealthTech Labs'],
        jobRoles: ['Bioprocess Associate', 'Medical Device Trainee', 'Bioinformatics Analyst'],
        aiInThisCareer: {
          howAiHelps: 'AI helps analyze medical sensor signals and optimize bioreactor yields.',
          independentSkillsNeeded: [
            'Biological validation and hardware safety testing',
            'Strong math/data interpretation'
          ]
        },
        higherStudies: ['M.Tech Biotechnology / Biomedical Engineering', 'MS Bioinformatics'],
        roadmapFocus: {
          skillsStep: 'Check Maths/Bridge eligibility; combine Biology with Engineering basics',
          projectsStep: 'Build a biosensor or bioprocess lab project',
          trainingStep: 'Intern at a medical device or biopharma facility',
          outcomeStep: 'Enter MedTech / Biopharma roles or M.Tech'
        }
      }
    ]
  },

  mbipc: {
    id: 'mbipc',
    code: 'MBiPC',
    fullName: 'MBiPC — Mathematics, Biology, Physics, Chemistry',
    boardAliases: 'CBSE / ISC: Science (PCMB) · Karnataka PUC: PCMB · TSBIE: MBiPC',
    quizStreamKey: 'bio_health',
    standsFor:
      'MBiPC stands for Mathematics, Biology, Physics, and Chemistry. It keeps BOTH Engineering/Tech (MPC) and Medical/Life Sciences (BiPC) doors completely open.',
    overview:
      'MBiPC is ideal for students who enjoy both biology and mathematics and do not want to close either option after Class 10. It is especially powerful for rising interdisciplinary fields like Bioinformatics, Biomedical Engineering, and AI in Healthcare.',
    subjectsTeach: [
      {
        subject: 'Mathematics',
        simpleMeaning: 'Builds algebra, calculus, probability, and logical computing skills.',
        realLifeUse: 'Enables eligibility for B.Tech, BCA, Data Science, and quantitative healthcare modeling.'
      },
      {
        subject: 'Biology',
        simpleMeaning: 'Explores human anatomy, DNA, microbiology, and ecology.',
        realLifeUse: 'Enables eligibility for MBBS, Pharmacy, Biotechnology, and genetics.'
      },
      {
        subject: 'Physics & Chemistry',
        simpleMeaning: 'Teaches energy, electronics, medical imaging, and organic chemistry.',
        realLifeUse: 'Powers medical devices, drug design, and engineering systems.'
      }
    ],
    whatStudentsLearn: [
      'Full flexibility across engineering, technology, medicine, and life sciences.',
      'How quantitative math connects directly with DNA, disease modeling, and medical devices.'
    ],
    realLifeUses: [
      'Designing smart wearable health monitors and robotic surgical tools.',
      'Writing AI programs that read genetic sequences or medical scans.'
    ],
    connectedIndustries: [
      'HealthTech & Medical Devices',
      'Bioinformatics & Genomics',
      'Software, AI & Data Science',
      'Medicine, Pharma & Biotechnology'
    ],
    whoFindsInteresting: [
      'Students who like both Biology and Mathematics and want maximum career flexibility.',
      'Students excited by Medical Robotics, Bioinformatics, or AI for Healthcare.'
    ],
    affordablePathwaysSummary:
      'With MBiPC, affordable degree options span BOTH worlds—B.Sc. Biotechnology, B.Pharm, B.Sc. Nursing, AND BCA, B.Sc. Computer Science, or B.Sc. Data Science.',
    degreeOptions: [
      {
        id: 'mbipc_biomed_bioinfo',
        title: 'B.Tech Biomedical Engineering / Bioinformatics',
        shortTitle: 'Biomedical / Bioinfo',
        badge: 'Dual Bio + Tech Track',
        duration: '4 Years',
        eligibility: 'Class 12 MBiPC (PCMB) — satisfies both Mathematics and Biology requirements!',
        aboutCourse:
          'Applies engineering, electronics, and computer algorithms to solve healthcare challenges—such as MRI scanners, prosthetics, and DNA analysis.',
        whatStudentsLearn: [
          'Medical sensors, signal processing, and human physiology.',
          'Programming (Python/C) applied to hospital devices and genetic databases.'
        ],
        subjects: [
          'Human Anatomy & Medical Physiology',
          'Biomedical Sensors & Instrumentation',
          'Python & Bioinformatics Algorithms',
          'Medical Imaging & Signal Processing',
          'Biomaterials & Ethics'
        ],
        skillsRequired: ['Comfort with both Mathematics and Biology'],
        skillsToDevelop: ['Python/MATLAB', 'Electronic prototyping', 'Biostatistics & medical safety'],
        projectsAndPractical: [
          'Wearable heart-rate monitor using sensors + Python',
          'Genetic variant lookup dashboard'
        ],
        careerOpportunities: ['Medical Device Firms', 'Genomics & Pharma R&D', 'HealthTech Startups'],
        jobRoles: ['Biomedical Engineer', 'Bioinformatics Analyst', 'Clinical Application Specialist'],
        aiInThisCareer: {
          howAiHelps: 'AI interprets ECG/EEG signals and finds patterns in massive DNA datasets.',
          independentSkillsNeeded: ['Understanding physiology + math accuracy', 'Strict medical safety validation']
        },
        higherStudies: ['M.Tech Biomedical / Bioinformatics', 'MS Health Data Science'],
        roadmapFocus: {
          skillsStep: 'Combine Biology, Maths, Python & Medical Electronics',
          projectsStep: 'Build a health-sensor or DNA data analysis project',
          trainingStep: 'Intern at a hospital biomedical dept or MedTech firm',
          outcomeStep: 'Join HealthTech/MedTech careers or pursue M.Tech / MS'
        }
      },
      {
        id: 'mbipc_btech_cse',
        title: 'B.Tech CSE / AI / Data Science (Open via Maths)',
        shortTitle: 'B.Tech CSE / AI',
        badge: 'Engineering Tech Track',
        duration: '4 Years',
        eligibility: 'Class 12 MBiPC (includes Maths, Physics, Chemistry) + JEE Main / State CET.',
        aboutCourse: 'Because MBiPC includes full MPC subjects, all software, AI, and engineering degrees remain open to you.',
        whatStudentsLearn: ['Software development, algorithms, databases, and AI fundamentals.'],
        subjects: ['Programming', 'Data Structures', 'Databases', 'Machine Learning', 'Cloud Systems'],
        skillsRequired: ['Maths & logic comfort'],
        skillsToDevelop: ['Python/Java, SQL & problem-solving'],
        projectsAndPractical: ['Health appointment web app or AI study assistant'],
        careerOpportunities: ['Software, AI & HealthTech companies'],
        jobRoles: ['Software Developer', 'Data Analyst', 'AI Application Engineer'],
        aiInThisCareer: {
          howAiHelps: 'AI tools accelerate coding and testing workflows.',
          independentSkillsNeeded: ['Core algorithms, debugging & system thinking']
        },
        higherStudies: ['M.Tech', 'MS', 'MBA'],
        roadmapFocus: {
          skillsStep: 'Focus on Coding, Data Structures & SQL',
          projectsStep: 'Build software or health-tech web projects',
          trainingStep: 'Complete a software or data internship',
          outcomeStep: 'Pursue Tech roles or M.Tech / MS'
        }
      },
      {
        id: 'mbipc_bca_bsc_ds',
        title: 'BCA / B.Sc. Data Science / B.Sc. Biotechnology (Affordable Paths)',
        shortTitle: 'BCA / B.Sc. Options',
        badge: 'Affordable Dual Pathway',
        duration: '3 Years (4 Years Honours)',
        eligibility: 'Class 12 MBiPC via State Degree Portals or CUET-UG.',
        isAffordableAlternative: true,
        affordablePathwayNote:
          'Gives you affordable access to both IT/Data careers (BCA, B.Sc. Data Science) and Life Science careers (B.Sc. Biotechnology, B.Pharm).',
        aboutCourse:
          'Affordable 3-to-4 year bachelor degrees allowing you to specialize in either computing/data or biotechnology.',
        whatStudentsLearn: ['Applied programming, data analytics, or molecular biology lab methods.'],
        subjects: ['Statistics / Genetics', 'Python & SQL / Biochemistry', 'Project Work'],
        skillsRequired: ['Curiosity in science or computing'],
        skillsToDevelop: ['Practical coding or wet-lab skills', 'Clear scientific/data reporting'],
        projectsAndPractical: ['Public health dataset analysis or lab research project'],
        careerOpportunities: ['IT Services, Data Analytics, Pharma & Biotech Labs'],
        jobRoles: ['Junior Data Analyst', 'Software Developer', 'Lab Research Assistant'],
        aiInThisCareer: {
          howAiHelps: 'AI supports faster data analysis and scientific literature review.',
          independentSkillsNeeded: ['Domain fundamentals & critical verification']
        },
        higherStudies: ['MCA', 'M.Sc. Bioinformatics / Data Science / Biotechnology'],
        roadmapFocus: {
          skillsStep: 'Pick either Data/Coding or Biotech Lab specialization',
          projectsStep: 'Build 2–3 portfolio or lab projects',
          trainingStep: 'Complete an internship in IT or Biotech',
          outcomeStep: 'Start career or upgrade with MCA / M.Sc.'
        }
      },
      {
        id: 'mbipc_mbbs_pharm',
        title: 'MBBS / BDS / B.Pharm (Open via Biology)',
        shortTitle: 'MBBS / B.Pharm',
        badge: 'Medical & Pharma Track',
        duration: '4–5.5 Years',
        eligibility: 'Class 12 MBiPC + NEET-UG (for MBBS/BDS) or State CET (for B.Pharm).',
        aboutCourse: 'Because MBiPC includes full BiPC subjects, every medical, dental, nursing, and pharmacy course is open to you.',
        whatStudentsLearn: ['Human medicine, pharmacology, diagnosis, and clinical care.'],
        subjects: ['Anatomy', 'Physiology', 'Pharmacology', 'Clinical Care / Drug Science'],
        skillsRequired: ['Empathy, patience & biology interest'],
        skillsToDevelop: ['Clinical/lab care & communication'],
        projectsAndPractical: ['Hospital or pharmaceutical training'],
        careerOpportunities: ['Hospitals, Clinics, Pharma R&D'],
        jobRoles: ['Doctor (MBBS)', 'Pharmacist / QC Analyst'],
        aiInThisCareer: {
          howAiHelps: 'AI supports medical scan review and drug screening.',
          independentSkillsNeeded: ['Human clinical judgment & patient care']
        },
        higherStudies: ['MD / MS', 'M.Pharm'],
        roadmapFocus: {
          skillsStep: 'Master Biology & Chemistry for NEET-UG / Pharmacy CET',
          projectsStep: 'Complete lab & clinical postings',
          trainingStep: 'Finish compulsory clinical or pharma internship',
          outcomeStep: 'Practice healthcare or pursue MD / MS / M.Pharm'
        }
      }
    ]
  },

  mec: {
    id: 'mec',
    code: 'MEC',
    fullName: 'MEC — Mathematics, Economics, Commerce',
    boardAliases: 'CBSE / ISC: Commerce with Maths · Karnataka PUC: SEBA / CEBA / BEBA · MH HSC: Commerce (Maths) · TN: Group 2708',
    quizStreamKey: 'finance_business',
    standsFor:
      'MEC stands for Mathematics, Economics, and Commerce. It combines business and finance with strong quantitative mathematics.',
    overview:
      'MEC prepares you for banking, chartered accountancy, financial markets, business analytics, economics, and even data science or BCA—because having Mathematics keeps quantitative and tech-adjacent degrees open!',
    subjectsTeach: [
      {
        subject: 'Mathematics',
        simpleMeaning:
          'Covers algebra, matrices, calculus, probability, and statistics used to model money, growth, and business risk.',
        realLifeUse: 'Used in loan interest calculations, stock risk analysis, actuarial science, and business analytics.'
      },
      {
        subject: 'Economics',
        simpleMeaning:
          'Explains how prices, inflation, jobs, banking, government budgets, and global trade affect businesses and families.',
        realLifeUse: 'Used to understand RBI interest rates, market demand, and company pricing decisions.'
      },
      {
        subject: 'Commerce (Accountancy & Business)',
        simpleMeaning:
          'Teaches how companies track profits, expenses, taxes, contracts, and business operations.',
        realLifeUse: 'Used in running any business, auditing accounts, GST filing, and managing personal or corporate budgets.'
      }
    ],
    whatStudentsLearn: [
      'How businesses earn revenue, control costs, and read balance sheets.',
      'How economic trends and mathematics guide smart financial decisions.',
      'Quantitative problem-solving that unlocks FinTech, Actuarial Science, and Data Analytics.'
    ],
    realLifeUses: [
      'Planning budgets, investments, and taxes for companies or families.',
      'Using Excel, SQL, and dashboards to measure business profit and customer trends.',
      'Analyzing market risks in banks, insurance, and startups.'
    ],
    connectedIndustries: [
      'Banking, Insurance & FinTech',
      'Accounting, Audit & Tax Advisory',
      'Business Analytics & Consulting',
      'E-Commerce & Corporate Management',
      'Stock Markets & Wealth Management',
      'Software & Analytics (via BCA / Data degrees)'
    ],
    whoFindsInteresting: [
      'Students who enjoy numbers, money management, business ideas, and economic news.',
      'Students who want strong commerce careers PLUS the option to enter data analytics or FinTech.'
    ],
    affordablePathwaysSummary:
      'B.Com (Honours/Analytics) and B.Sc./B.A. Economics at state or central universities are highly affordable, and pairing them with Excel, Tally, SQL, or CA/CMA makes you industry-ready without high private college fees. Having Maths in MEC also opens BCA and Data Science in many universities!',
    degreeOptions: [
      {
        id: 'bcom_finance_analytics',
        title: 'B.Com (Finance, Accounting & Business Analytics / Honours)',
        shortTitle: 'B.Com Finance & Analytics',
        badge: 'Affordable Commerce Pathway',
        duration: '3 Years (4 Years Honours under NEP)',
        eligibility: 'Class 12 / Intermediate MEC (or Commerce/MPC) via State Degree Portals or CUET-UG.',
        isAffordableAlternative: true,
        affordablePathwayNote:
          'B.Com in government and university colleges is one of India’s most cost-effective degrees—and adding Excel, Power BI, GST/Tally, or SQL turns it into a modern finance & analytics career.',
        aboutCourse:
          'B.Com teaches corporate accounting, taxation, banking, financial management, and modern spreadsheet/data analytics used in companies.',
        whatStudentsLearn: [
          'Financial accounting, cost accounting, GST & income tax fundamentals.',
          'How companies raise money, manage cash flow, and audit records.',
          'Excel financial modeling and data analysis (in Analytics tracks).'
        ],
        subjects: [
          'Financial & Corporate Accounting',
          'Business Economics & Statistics',
          'Income Tax & GST Law',
          'Cost & Management Accounting',
          'Financial Management & Banking',
          'Spreadsheet Modeling & Business Analytics'
        ],
        skillsRequired: ['Comfort with numbers & everyday business logic'],
        skillsToDevelop: [
          'Advanced Microsoft Excel & TallyPrime',
          'SQL / Power BI for financial reporting',
          'Business communication & ethical accuracy'
        ],
        projectsAndPractical: [
          'Build a small business monthly profit-and-loss & GST tracker in Excel',
          'Analyze annual financial statements of a listed Indian company'
        ],
        careerOpportunities: [
          'Accounting, Tax & Audit Firms',
          'Banking, Insurance & Corporate Finance Teams',
          'E-Commerce & Business Operations'
        ],
        jobRoles: [
          'Accounts & Finance Executive',
          'Tax / Audit Associate',
          'MIS & Financial Reporting Analyst',
          'Banking Operations Associate'
        ],
        aiInThisCareer: {
          howAiHelps:
            'AI tools scan invoices, draft financial summaries, and speed up Excel formula creation.',
          independentSkillsNeeded: [
            'Understanding accounting principles so you spot calculation or compliance errors',
            'Tax law accuracy (never rely blindly on AI for GST/tax rules)',
            'Client trust and communication'
          ]
        },
        higherStudies: ['M.Com', 'MBA Finance', 'CA / CMA / CFA'],
        roadmapFocus: {
          skillsStep: 'Learn Accounting, Excel, Tally/GST & SQL/Power BI basics',
          projectsStep: 'Create 2–3 company financial analysis or MIS dashboards',
          trainingStep: 'Complete an internship in a CA firm, bank, or finance team',
          outcomeStep: 'Start Finance/MIS roles or pursue CA / CMA / MBA'
        }
      },
      {
        id: 'bba_fintech',
        title: 'BBA (Finance, FinTech & Business Analytics)',
        shortTitle: 'BBA Finance / Analytics',
        badge: 'Management & Business',
        duration: '3–4 Years',
        eligibility: 'Class 12 from any stream (MEC Maths helps strongly for Finance/Analytics) via CUET-UG, IPMAT, State CET, or university admission.',
        aboutCourse:
          'BBA builds practical business leadership across finance, marketing, operations, HR, and data-driven startup management.',
        whatStudentsLearn: [
          'How businesses plan strategy, market products, and manage teams.',
          'Digital payments (FinTech), financial decision-making, and analytics dashboards.'
        ],
        subjects: [
          'Principles of Management & Marketing',
          'Financial Accounting & Corporate Finance',
          'Business Statistics & Analytics',
          'Human Resource & Operations Management',
          'Digital Marketing & FinTech Basics'
        ],
        skillsRequired: ['Interest in business, teamwork, and organizing ideas'],
        skillsToDevelop: [
          'Excel, Power BI & presentation storytelling',
          'Leadership, negotiation & market research',
          'Analytical decision-making'
        ],
        projectsAndPractical: [
          'Design a realistic mini-business plan and budget for a campus or local venture',
          'Market survey & sales trend dashboard'
        ],
        careerOpportunities: [
          'FinTech & Startup Operations',
          'Corporate Banking & Consulting Firms',
          'Retail, Marketing & Product Teams'
        ],
        jobRoles: [
          'Business Analyst Trainee',
          'Management Trainee',
          'Financial Operations Associate',
          'Marketing / Growth Coordinator'
        ],
        aiInThisCareer: {
          howAiHelps:
            'AI helps managers draft reports, analyze customer survey text, and forecast sales scenarios.',
          independentSkillsNeeded: [
            'Human leadership, customer empathy, and sound business judgment',
            'Verifying financial numbers before making decisions'
          ]
        },
        higherStudies: ['MBA (via CAT / XAT / State ICET)', 'PGDM Finance / Analytics'],
        roadmapFocus: {
          skillsStep: 'Develop Finance, Excel, Analytics & Business Presentation skills',
          projectsStep: 'Build a startup budget case study & market dashboard',
          trainingStep: 'Complete a business, finance, or marketing internship',
          outcomeStep: 'Enter Management/Analyst roles or target MBA via CAT/ICET'
        }
      },
      {
        id: 'ca_cma_cs',
        title: 'CA / CMA / CS (Professional Accountancy & Governance)',
        shortTitle: 'CA / CMA / CS',
        badge: 'Affordable Professional Track',
        duration: '3.5–5 Years (can be pursued alongside B.Com)',
        eligibility: 'Class 12 / Intermediate pass (MEC gives a strong Maths + Economics head start for Foundation exams).',
        isAffordableAlternative: true,
        affordablePathwayNote:
          'Registered directly through statutory Indian institutes (ICAI for CA, ICMAI for CMA, ICSI for CS) with very low exam/registration fees—many students complete B.Com alongside CA/CMA/CS.',
        aboutCourse:
          'Statutory Indian professional qualifications specializing in Auditing & Taxation (CA), Cost & Management Finance (CMA), and Corporate Law & Governance (CS).',
        whatStudentsLearn: [
          'Deep Indian accounting standards, auditing, corporate law, and tax compliance.',
          'Practical articleship/training in real audit firms or companies.'
        ],
        subjects: [
          'Accounting & Auditing Standards',
          'Direct & Indirect Taxation (GST)',
          'Corporate & Business Laws',
          'Cost Accounting & Financial Strategy'
        ],
        skillsRequired: ['Discipline, accuracy & consistency with numbers and laws'],
        skillsToDevelop: ['Analytical precision', 'Spreadsheet auditing', 'Ethical compliance'],
        projectsAndPractical: ['Mandatory 2–3 years practical Articleship / Training under practitioners'],
        careerOpportunities: [
          'Audit & Tax Consultancies (Big 4 & Indian firms)',
          'Corporate CFO / Finance & Compliance Departments',
          'Independent Practice'
        ],
        jobRoles: [
          'Chartered Accountant (CA)',
          'Cost & Management Accountant (CMA)',
          'Company Secretary (CS)'
        ],
        aiInThisCareer: {
          howAiHelps: 'AI assists in scanning large transaction logs for anomalies and summarizing regulatory updates.',
          independentSkillsNeeded: [
            'Legal accountability and audit verification (professionals sign off legally—not AI!)',
            'Client advisory judgment'
          ]
        },
        higherStudies: ['CFA', 'MBA Finance', 'LLB (for Tax/Corporate Law)'],
        roadmapFocus: {
          skillsStep: 'Clear Foundation & Intermediate levels while building Excel skills',
          projectsStep: 'Apply accounting & tax concepts during practical case prep',
          trainingStep: 'Complete mandatory Articleship / Industry Training',
          outcomeStep: 'Qualify as CA / CMA / CS for senior finance or practice'
        }
      },
      {
        id: 'ba_bsc_economics',
        title: 'B.Sc. / B.A. (Hons) Economics & Actuarial Pathways',
        shortTitle: 'Economics & Actuarial',
        badge: 'Quantitative Policy & Finance',
        duration: '3–4 Years',
        eligibility:
          'Class 12 with Mathematics (MEC satisfies the strict Mathematics requirement for top Economics Honours and Actuarial Science programs!).',
        isAffordableAlternative: true,
        aboutCourse:
          'Uses mathematics and statistics to analyze markets, national budgets, banking policies, insurance pricing, and economic growth.',
        whatStudentsLearn: [
          'Microeconomics, macroeconomics, and econometrics (statistics for economics).',
          'Financial risk math and policy impact evaluation.'
        ],
        subjects: [
          'Microeconomics & Macroeconomics',
          'Mathematical Economics',
          'Statistics & Econometrics',
          'Indian Economy & Public Finance',
          'Data Analysis with R / Python / Stata'
        ],
        skillsRequired: ['Interest in Maths + how markets and society work'],
        skillsToDevelop: ['Econometrics (R/Python/Excel)', 'Policy & market research', 'Clear report writing'],
        projectsAndPractical: ['Analyze inflation, employment, or digital payments data in India'],
        careerOpportunities: ['Banks & Consulting Firms', 'Economic Research Think Tanks', 'Insurance & Actuarial Companies'],
        jobRoles: ['Economic Research Analyst', 'Risk Analyst', 'Actuarial Trainee', 'Policy Associate'],
        aiInThisCareer: {
          howAiHelps: 'AI helps run econometric forecasts and summarize global economic reports.',
          independentSkillsNeeded: ['Causal reasoning vs correlation', 'Statistical accuracy & policy context']
        },
        higherStudies: ['M.A. / M.Sc. Economics (DSE, ISI, IGIDR, Central Universities)', 'Actuarial Fellowship (IAI)', 'MBA'],
        roadmapFocus: {
          skillsStep: 'Master Econometrics, Statistics, Excel & R/Python',
          projectsStep: 'Write 2 empirical economic or risk analysis papers',
          trainingStep: 'Intern at a bank, research institute, or consulting team',
          outcomeStep: 'Enter Risk/Research roles or pursue M.A./M.Sc. Economics'
        }
      },
      {
        id: 'mec_bca_ds',
        title: 'BCA / B.Sc. Data Science (Open to MEC with Maths!)',
        shortTitle: 'BCA / B.Sc. Data Sci',
        badge: 'Affordable Tech Pathway',
        duration: '3–4 Years',
        eligibility:
          'Because MEC includes Class 12 Mathematics, most Indian universities allow MEC students into BCA and B.Sc. Data Science/Statistics (verify university subject list).',
        isAffordableAlternative: true,
        affordablePathwayNote:
          'You do NOT need MPC or B.Tech to enter software and data careers! MEC students with Mathematics can pursue BCA or B.Sc. Data Science/Statistics at affordable fees.',
        aboutCourse:
          'Transitions quantitative Commerce/Maths students into software development, databases, business intelligence, and FinTech data analytics.',
        whatStudentsLearn: ['Python, SQL, Web Development, Databases, and Statistical Data Analytics.'],
        subjects: ['Programming (Python/Java)', 'SQL & Databases', 'Web Development', 'Data Analytics & Statistics'],
        skillsRequired: ['Maths logic from MEC + willingness to learn coding from scratch'],
        skillsToDevelop: ['Python, SQL, Excel & Dashboard tools', 'FinTech & business domain advantage'],
        projectsAndPractical: ['Personal finance web app or automated retail sales analytics dashboard'],
        careerOpportunities: ['FinTech Companies', 'IT & Analytics Consultancies', 'Banking Technology Teams'],
        jobRoles: ['Business Data Analyst', 'Junior Software Developer', 'FinTech Operations Analyst'],
        aiInThisCareer: {
          howAiHelps: 'AI helps commerce-background students learn Python/SQL faster and debug code.',
          independentSkillsNeeded: ['Understanding code & financial logic together', 'Hands-on portfolio projects']
        },
        higherStudies: ['MCA', 'M.Sc. Data Science', 'MBA IT & Analytics'],
        roadmapFocus: {
          skillsStep: 'Bridge from MEC Maths into Python, SQL & Web/BI skills',
          projectsStep: 'Build 3 FinTech or business data projects',
          trainingStep: 'Complete an IT or analytics internship',
          outcomeStep: 'Start Data/FinTech tech roles or pursue MCA / M.Sc.'
        }
      }
    ]
  },

  cec: {
    id: 'cec',
    code: 'CEC',
    fullName: 'CEC — Civics, Economics, Commerce',
    boardAliases: 'CBSE / ISC: Commerce Electives (without Maths) · MH HSC: Commerce SP · KA PUC: HEBA · TN: Group 2705',
    quizStreamKey: 'finance_business',
    standsFor:
      'CEC stands for Civics (Political Science), Economics, and Commerce. It focuses on business management, accounting, governance, and commercial law without compulsory higher calculus.',
    overview:
      'CEC is ideal for students interested in commerce, business administration, corporate law, banking, accounting, and public administration. It builds practical commercial awareness alongside constitutional and civic knowledge.',
    subjectsTeach: [
      {
        subject: 'Commerce (Accountancy & Business Studies)',
        simpleMeaning: 'Teaches how companies keep accounts, organize teams, manage trade, and follow business rules.',
        realLifeUse: 'Used in running shops/companies, banking services, taxation, and corporate offices.'
      },
      {
        subject: 'Economics',
        simpleMeaning: 'Explains supply and demand, markets, banking, and how government budgets shape the economy.',
        realLifeUse: 'Used to analyze consumer behavior, prices, loans, and business growth.'
      },
      {
        subject: 'Civics (Political Science)',
        simpleMeaning: 'Covers the Indian Constitution, laws, parliament, courts, and citizens’ rights.',
        realLifeUse: 'Essential for Law entrances (CLAT/LAWCET), civil services, and corporate compliance.'
      }
    ],
    whatStudentsLearn: [
      'Everyday business accounting, trade, banking, and entrepreneurship.',
      'How government laws, courts, and regulations interact with commerce.',
      'Economic principles behind markets, employment, and trade.'
    ],
    realLifeUses: [
      'Managing business accounts, billing, GST, and banking operations.',
      'Preparing contracts, corporate compliance, and legal advice.',
      'Running digital marketing, HR, or retail operations.'
    ],
    connectedIndustries: [
      'Corporate Law & Legal Compliance',
      'Banking, Retail & Insurance',
      'Accounting, Taxation & Audit',
      'Business Management, HR & Marketing',
      'Public Administration & Civil Services'
    ],
    whoFindsInteresting: [
      'Students who like business, current affairs, law, and management without heavy calculus.',
      'Students who enjoy organizing people, debating laws, or understanding how companies work.'
    ],
    affordablePathwaysSummary:
      'B.Com and B.A. Law/Public Administration at state universities are very affordable; pairing B.Com with CS/CA Foundation, Excel, TallyPrime, or digital marketing creates practical career paths without expensive tuition.',
    degreeOptions: [
      {
        id: 'cec_bcom',
        title: 'B.Com (General / Honours / Banking, Tax & Computer Applications)',
        shortTitle: 'B.Com Tracks',
        badge: 'Affordable Commerce Pathway',
        duration: '3–4 Years',
        eligibility: 'Class 12 / Intermediate CEC or Commerce (Maths not required for most B.Com tracks).',
        isAffordableAlternative: true,
        affordablePathwayNote:
          'Available across nearly every government and state university college—an affordable, flexible degree that pairs smoothly with CS, CA, banking prep, or MIS/Excel skills.',
        aboutCourse:
          'Builds complete practical readiness in accounting, business law, taxation, banking, and computerized accounting systems.',
        whatStudentsLearn: [
          'Financial accounting, GST, banking operations, and business law.',
          'Computerized accounting (TallyPrime / Excel) in B.Com Computer Applications tracks.'
        ],
        subjects: [
          'Financial Accounting',
          'Business Law & Corporate Governance',
          'Banking & Insurance',
          'Income Tax & GST',
          'Computer Applications / Spreadsheet Lab'
        ],
        skillsRequired: ['Carefulness with records & everyday arithmetic'],
        skillsToDevelop: ['Excel, TallyPrime & GST filing concepts', 'Business English & customer communication'],
        projectsAndPractical: ['Mock GST invoice & small-business accounting workbook'],
        careerOpportunities: ['Accounting & Tax Offices', 'Banks & Insurance', 'Retail & Corporate Operations'],
        jobRoles: ['Accounts Assistant', 'Banking & Operations Executive', 'GST / Compliance Associate'],
        aiInThisCareer: {
          howAiHelps: 'AI speeds up drafting business emails, checking spreadsheets, and summarizing regulations.',
          independentSkillsNeeded: ['Double-checking financial entries and tax compliance rules', 'Reliable client service']
        },
        higherStudies: ['M.Com', 'MBA', '3-Year LLB', 'CA / CS / CMA'],
        roadmapFocus: {
          skillsStep: 'Build Accounting, Excel, Tally & Communication skills',
          projectsStep: 'Create a practical accounting & tax filing case file',
          trainingStep: 'Intern with a tax consultant, bank, or local business',
          outcomeStep: 'Enter Commerce/Banking roles or pursue MBA / LLB / CS'
        }
      },
      {
        id: 'cec_bba_llb',
        title: '5-Year Integrated BBA LLB / B.Com LLB / BA LLB (Law)',
        shortTitle: '5-Year Integrated Law',
        badge: 'Law & Corporate Track',
        duration: '5 Years',
        eligibility: 'Class 12 / Intermediate CEC (any stream) + CLAT / State LAWCET (e.g., TS LAWCET, AP LAWCET, MH-CET Law).',
        aboutCourse:
          'Combines Commerce/Management/Civics directly with Indian Law, preparing you for corporate legal work, courtroom advocacy, or judiciary.',
        whatStudentsLearn: [
          'Constitutional law, contracts, company law, tax law, and legal drafting.',
          'How to argue cases in moot courts and analyze real court judgments.'
        ],
        subjects: [
          'Constitutional Law & Civics',
          'Contract & Corporate Law',
          'Criminal Law & Evidence',
          'Taxation & Commercial Law',
          'Moot Court & Legal Writing'
        ],
        skillsRequired: ['Reading patience, clear speaking, and interest in fairness & rules'],
        skillsToDevelop: ['Legal research & drafting', 'Public speaking & structured reasoning'],
        projectsAndPractical: ['Moot court debates, legal aid clinics, and law-firm internships'],
        careerOpportunities: ['Corporate Law Firms', 'Courts & Litigation', 'Company Legal & Compliance Teams'],
        jobRoles: ['Legal Associate', 'Corporate Compliance Advisor', 'Advocate (post Bar enrollment)'],
        aiInThisCareer: {
          howAiHelps: 'AI helps search past court judgments and highlight risky clauses in long contracts.',
          independentSkillsNeeded: [
            'Verifying every legal citation (AI can invent fake case names!)',
            'Persuasive courtroom advocacy & ethical client judgment'
          ]
        },
        higherStudies: ['LLM (Master of Laws)', 'Judicial Services (Civil Judge) Exams'],
        roadmapFocus: {
          skillsStep: 'Strengthen Civics, Reading & Legal Reasoning for CLAT/LAWCET',
          projectsStep: 'Participate in moot courts & legal drafting exercises',
          trainingStep: 'Complete annual internships with advocates or legal teams',
          outcomeStep: 'Enroll as an Advocate, join Corporate Law, or prepare for Judiciary'
        }
      },
      {
        id: 'cec_bba',
        title: 'BBA (Management, HR & Marketing)',
        shortTitle: 'BBA Management',
        badge: 'Business & Leadership',
        duration: '3–4 Years',
        eligibility: 'Class 12 / Intermediate CEC via CUET-UG, State CET, or college admission.',
        aboutCourse:
          'Focuses on running organizations effectively—covering marketing, human resources, customer experience, retail, and operations.',
        whatStudentsLearn: ['Team leadership, brand marketing, HR operations, and business planning.'],
        subjects: ['Management Principles', 'Marketing & Consumer Behavior', 'HR Management', 'Business Ethics', 'Excel & MIS'],
        skillsRequired: ['Communication & interest in working with teams'],
        skillsToDevelop: ['Digital marketing, Excel & presentation skills', 'People management'],
        projectsAndPractical: ['Brand marketing campaign plan or HR hiring simulation'],
        careerOpportunities: ['Corporate HR, Sales & Marketing', 'E-Commerce & Startups'],
        jobRoles: ['HR Coordinator', 'Marketing Executive', 'Operations Associate'],
        aiInThisCareer: {
          howAiHelps: 'AI drafts marketing copy ideas and summarizes customer feedback.',
          independentSkillsNeeded: ['Genuine customer empathy, teamwork, and creative judgment']
        },
        higherStudies: ['MBA (HR / Marketing / Operations)'],
        roadmapFocus: {
          skillsStep: 'Build Communication, Marketing, HR & Excel skills',
          projectsStep: 'Execute a real campus marketing or business case study',
          trainingStep: 'Complete a business or marketing internship',
          outcomeStep: 'Start Corporate Management roles or pursue MBA'
        }
      },
      {
        id: 'cec_cs_law',
        title: 'CS (Company Secretary) + B.Com / Legal Compliance',
        shortTitle: 'Company Secretary (CS)',
        badge: 'Affordable Corporate Track',
        duration: '3–4 Years',
        eligibility: 'Class 12 / Intermediate CEC pass + CSEET (ICSI entrance).',
        isAffordableAlternative: true,
        aboutCourse:
          'Trains corporate governance professionals who ensure companies follow board rules, SEBI regulations, and corporate laws.',
        whatStudentsLearn: ['Company law, board governance, securities law, and commercial compliance.'],
        subjects: ['Company Law', 'Jurisprudence', 'Tax & Economic Laws', 'Corporate Governance'],
        skillsRequired: ['Attention to rules and clear written English'],
        skillsToDevelop: ['Legal drafting, compliance checklists & board communication'],
        projectsAndPractical: ['Mandatory 21-month practical training with a Company Secretary or corporate firm'],
        careerOpportunities: ['Listed Companies', 'Corporate Secretarial Firms', 'Regulatory Consulting'],
        jobRoles: ['Company Secretary', 'Corporate Compliance Officer', 'Governance Advisor'],
        aiInThisCareer: {
          howAiHelps: 'AI helps review long compliance documents quickly.',
          independentSkillsNeeded: ['Exact statutory interpretation & legal accountability']
        },
        higherStudies: ['LLB', 'MBA Finance / Governance'],
        roadmapFocus: {
          skillsStep: 'Clear CSEET & CS Executive alongside B.Com',
          projectsStep: 'Practice board resolution drafting & compliance audits',
          trainingStep: 'Complete ICSI practical corporate training',
          outcomeStep: 'Qualify as Company Secretary (ACS) in corporate governance'
        }
      },
      {
        id: 'cec_bca_note',
        title: 'BCA (Non-Maths / Bridge Admission — Check University Eligibility)',
        shortTitle: 'BCA (Eligibility Check)',
        badge: 'Alternative Tech Pathway',
        duration: '3–4 Years',
        eligibility:
          'Important Eligibility Note: Several Indian universities allow CEC / non-Maths students into BCA (sometimes with a 1st-semester bridge Mathematics paper), while some state universities require Maths or Computer Applications in Class 12. Always check the target university rule.',
        isAffordableAlternative: true,
        affordablePathwayNote:
          'Where university rules permit non-Maths entry, BCA lets CEC students transition into software, UI/UX, or digital business tech without B.Tech.',
        aboutCourse:
          'Provides practical computer programming, web design, database skills, and IT basics for business and software careers.',
        whatStudentsLearn: ['Web design, Python/Java basics, SQL databases, and IT systems.'],
        subjects: ['Programming Basics', 'Web Technologies', 'Databases (SQL)', 'Bridge Mathematics', 'Software Testing'],
        skillsRequired: ['Willingness to learn coding step by step'],
        skillsToDevelop: ['HTML/CSS/JS, SQL, Excel & IT support skills'],
        projectsAndPractical: ['Business website or inventory tracker web app'],
        careerOpportunities: ['Web Agencies, IT Support, Software Testing & Digital Business'],
        jobRoles: ['Junior Web Developer', 'QA Software Tester', 'Business/IT Support Analyst'],
        aiInThisCareer: {
          howAiHelps: 'AI coding tutors help explain syntax and practice exercises patiently.',
          independentSkillsNeeded: ['Building real projects independently and understanding core logic']
        },
        higherStudies: ['MCA (verify PG Maths bridge requirement)', 'MBA Systems / Digital Business'],
        roadmapFocus: {
          skillsStep: 'Confirm university eligibility; learn Web Dev, SQL & Python basics',
          projectsStep: 'Build 2–3 working websites or business tools',
          trainingStep: 'Complete an IT or digital product internship',
          outcomeStep: 'Enter Web/QA/IT roles or pursue MBA IT / MCA'
        }
      }
    ]
  },

  hec: {
    id: 'hec',
    code: 'HEC',
    fullName: 'HEC — History, Economics, Civics (Humanities & Social Sciences)',
    boardAliases: 'CBSE / ISC: Humanities / Arts (History, Pol. Science, Economics, Psychology, Sociology)',
    quizStreamKey: 'humanities_social',
    standsFor:
      'HEC stands for History, Economics, and Civics (Political Science). It represents Humanities and Social Sciences—understanding people, society, laws, governance, and communication.',
    overview:
      'HEC builds strong reading, writing, critical thinking, and policy awareness. It is one of the best streams for Law (BA LLB), Civil Services (UPSC / State PSC), Journalism, Psychology, Public Policy, Design, and Social Impact careers.',
    subjectsTeach: [
      {
        subject: 'History',
        simpleMeaning:
          'Explores how civilizations, freedom movements, cultures, and human societies evolved over time.',
        realLifeUse: 'Used in civil services, heritage & museums, diplomacy, journalism, and policy analysis.'
      },
      {
        subject: 'Economics',
        simpleMeaning:
          'Examines how societies manage resources, jobs, poverty reduction, trade, and public welfare budgets.',
        realLifeUse: 'Used in government policy, NGOs, banking, journalism, and development consulting.'
      },
      {
        subject: 'Civics (Political Science)',
        simpleMeaning:
          'Teaches the Constitution, democracy, judiciary, elections, international relations, and public administration.',
        realLifeUse: 'Direct foundation for Law, Civil Services (IAS/IPS), and public policy.'
      }
    ],
    whatStudentsLearn: [
      'How laws, constitutions, and government institutions serve society.',
      'How to read deeply, evaluate different viewpoints, and write persuasive arguments.',
      'How economic policies affect communities, jobs, and social development.'
    ],
    realLifeUses: [
      'Representing citizens in courts or advising organizations on legal rights.',
      'Reporting verified news, creating documentaries, or leading public campaigns.',
      'Designing human-centered public programs, counseling, or UX research.'
    ],
    connectedIndustries: [
      'Law, Judiciary & Legal Aid',
      'Civil Services & Public Governance',
      'Journalism, Media & Publishing',
      'Psychology, Education & Social Work',
      'UX Research & Human-Centered Design',
      'Public Policy & Think Tanks'
    ],
    whoFindsInteresting: [
      'Students who enjoy reading, writing, debating social issues, and understanding people.',
      'Students drawn to law, civil services, media, psychology, or community leadership.'
    ],
    affordablePathwaysSummary:
      'B.A. Honours / General at central and state universities (via CUET-UG or TS DOST / OAMDC / TNGASA) is very affordable and provides the ideal academic base for UPSC, State PSC, Law (3-Year or 5-Year LLB), Media, and Public Policy.',
    degreeOptions: [
      {
        id: 'hec_ba_llb',
        title: '5-Year Integrated BA LLB (Honours / General)',
        shortTitle: 'BA LLB (5-Year Law)',
        badge: 'Law & Judiciary Track',
        duration: '5 Years',
        eligibility: 'Class 12 / Intermediate HEC (any stream) + CLAT / AILET / State LAWCET.',
        aboutCourse:
          'Integrates Humanities (History, Political Science, Economics, Sociology) with complete Indian Law—preparing graduates for courts, corporate law, and judicial services.',
        whatStudentsLearn: [
          'Constitutional rights, criminal justice, contracts, family law, and international law.',
          'Legal research, drafting petitions, and moot court argumentation.'
        ],
        subjects: [
          'Political Science, History & Economics',
          'Constitutional Law & Administrative Law',
          'Criminal Law & Civil Procedure',
          'Contract, Property & Family Law',
          'Moot Court & Legal Aid Clinics'
        ],
        skillsRequired: ['Strong reading interest & curiosity about justice and society'],
        skillsToDevelop: ['Clear legal writing, speaking & critical analysis'],
        projectsAndPractical: ['Moot court competitions, legal aid camps & advocate internships'],
        careerOpportunities: ['High Courts & District Courts', 'Corporate Law Firms', 'Legal Policy Organizations'],
        jobRoles: ['Advocate', 'Legal Researcher', 'Judicial Clerk / Corporate Legal Associate'],
        aiInThisCareer: {
          howAiHelps: 'AI speeds up searching thousands of past judgments and summarizing long legal documents.',
          independentSkillsNeeded: [
            'Verifying every legal citation manually (AI can hallucinate case law)',
            'Human courtroom judgment, empathy, and ethical advocacy'
          ]
        },
        higherStudies: ['LLM (Master of Laws)', 'Judicial Services (Civil Judge)'],
        roadmapFocus: {
          skillsStep: 'Sharpen Reading, Civics & Reasoning for CLAT / State LAWCET',
          projectsStep: 'Join moot courts, debates & legal aid clinics',
          trainingStep: 'Complete internships under advocates, NGOs, or law firms',
          outcomeStep: 'Enroll at Bar Council for Litigation, Corporate Law, or Judiciary'
        }
      },
      {
        id: 'hec_ba_civil',
        title: 'B.A. (History, Political Science, Economics / Sociology / Psychology)',
        shortTitle: 'B.A. Humanities & Policy',
        badge: 'Affordable Humanities Pathway',
        duration: '3–4 Years',
        eligibility: 'Class 12 / Intermediate HEC (any stream) via CUET-UG or State Degree Portals.',
        isAffordableAlternative: true,
        affordablePathwayNote:
          'B.A. at central and state universities has low tuition fees and gives deep overlap with UPSC CSE, State PSC, Teaching, Social Research, and Journalism.',
        aboutCourse:
          'Explores society, governance, economics, history, or human psychology while building strong communication and research skills.',
        whatStudentsLearn: [
          'Indian governance, constitutional history, economic development, and social research methods.',
          'Critical essay writing, data interpretation, and policy analysis.'
        ],
        subjects: [
          'Indian History & Modern World History',
          'Political Theory & Indian Constitution',
          'Development Economics',
          'Sociology / Psychology Electives',
          'Research Methodology & Digital Literacy'
        ],
        skillsRequired: ['Curiosity about society, reading, and current affairs'],
        skillsToDevelop: ['Structured writing, public speaking, survey analysis & fact-checking'],
        projectsAndPractical: ['Field survey on local education/water access or policy review paper'],
        careerOpportunities: ['Public Administration (via Exams)', 'Think Tanks & NGOs', 'Education, HR & Media'],
        jobRoles: ['Policy Research Associate', 'Content & Editorial Analyst', 'Community Program Coordinator'],
        aiInThisCareer: {
          howAiHelps: 'AI helps summarize lengthy reports, translate regional material, and organize survey notes.',
          independentSkillsNeeded: [
            'Primary field research & fact verification',
            'Authentic human voice in writing and empathetic community leadership'
          ]
        },
        higherStudies: ['M.A. (Political Science / Economics / History / Psychology)', 'UPSC / State PSC', '3-Year LLB', 'MBA'],
        roadmapFocus: {
          skillsStep: 'Build Deep Reading, Writing, Economics & Research skills',
          projectsStep: 'Conduct 2 local social/policy surveys or research essays',
          trainingStep: 'Intern with an NGO, think tank, or government fellowship',
          outcomeStep: 'Pursue Policy/Social roles, M.A., LLB, or Civil Services prep'
        }
      },
      {
        id: 'hec_journalism',
        title: 'B.A. / B.J.M.C. — Journalism, Mass Communication & Digital Media',
        shortTitle: 'Journalism & Media',
        badge: 'Communication & Media',
        duration: '3–4 Years',
        eligibility: 'Class 12 / Intermediate HEC (any stream) via CUET-UG or university entrance.',
        isAffordableAlternative: true,
        aboutCourse:
          'Trains storytellers, reporters, editors, and digital media creators to investigate facts, interview people, and communicate clearly across print, video, and web.',
        whatStudentsLearn: [
          'News reporting, fact-checking, media ethics, video/audio editing, and digital storytelling.'
        ],
        subjects: [
          'Reporting & Fact-Checking',
          'Media Laws & Ethics',
          'Digital Video & Audio Production',
          'Public Relations & Corporate Communication',
          'Data Journalism Basics'
        ],
        skillsRequired: ['Curiosity, listening skills & love for storytelling'],
        skillsToDevelop: ['Clear writing, interviewing, video editing & misinformation checking'],
        projectsAndPractical: ['Campus newsletter, podcast series, or verified local documentary'],
        careerOpportunities: ['Newsrooms & Digital Media Platforms', 'Corporate Communications & PR', 'Publishing'],
        jobRoles: ['Junior Reporter / Correspondent', 'Digital Content Editor', 'PR & Communications Associate'],
        aiInThisCareer: {
          howAiHelps: 'AI helps transcribe interviews, translate quotes, and brainstorm headlines.',
          independentSkillsNeeded: [
            'Real on-ground reporting and strict fact verification (never publish unverified AI text!)',
            'Ethical journalism & original storytelling'
          ]
        },
        higherStudies: ['M.A. Mass Communication', 'PG Diploma in Journalism (IIMC, etc.)'],
        roadmapFocus: {
          skillsStep: 'Practice Interviewing, Writing, Fact-Checking & Media Tools',
          projectsStep: 'Build a portfolio of articles, videos, or audio stories',
          trainingStep: 'Intern at a newspaper, news portal, or communications team',
          outcomeStep: 'Join Media/PR roles or pursue PG Journalism'
        }
      },
      {
        id: 'hec_design_ux',
        title: 'B.Des / UX Research & Social Impact (Psychology / Design)',
        shortTitle: 'Design & UX Research',
        badge: 'Human-Centered Track',
        duration: '3–4 Years',
        eligibility: 'Class 12 HEC (any stream) via UCEED (check maths rules per IIT)/NID-DAT/CUET or university merit for BA Psychology.',
        aboutCourse:
          'Applies understanding of human behavior, culture, and society to design helpful apps, products, learning tools, and community services.',
        whatStudentsLearn: [
          'User interviews, empathy mapping, visual communication, and usability testing.'
        ],
        subjects: ['Human Psychology / Design Thinking', 'User Research Methods', 'Visual Communication', 'Prototyping'],
        skillsRequired: ['Observation of how people use everyday things', 'Creativity & empathy'],
        skillsToDevelop: ['User interviewing, wireframing (Figma) & clear presentation'],
        projectsAndPractical: ['Redesign a confusing bus ticket or school portal screen based on real user feedback'],
        careerOpportunities: ['Product & Tech Design Teams', 'EdTech & Social Impact Startups', 'Research Agencies'],
        jobRoles: ['Junior UX Researcher', 'UI/UX Design Trainee', 'Social Impact / Behavioral Associate'],
        aiInThisCareer: {
          howAiHelps: 'AI helps group interview notes and generate quick early design drafts.',
          independentSkillsNeeded: ['Real empathy by talking to actual users', 'Accessibility & inclusive design thinking']
        },
        higherStudies: ['M.Des', 'M.A. Psychology / HCI'],
        roadmapFocus: {
          skillsStep: 'Combine Psychology/Humanities with User Research & Figma basics',
          projectsStep: 'Create 2–3 real UX case studies improving everyday tools',
          trainingStep: 'Intern with a product design or social impact team',
          outcomeStep: 'Enter UX Research/Design roles or pursue M.Des / M.A.'
        }
      }
    ]
  }
};

export const STREAM_GUIDE_LIST: StreamGuideData[] = [
  STREAM_COURSE_GUIDES.mpc,
  STREAM_COURSE_GUIDES.bipc,
  STREAM_COURSE_GUIDES.mbipc,
  STREAM_COURSE_GUIDES.mec,
  STREAM_COURSE_GUIDES.cec,
  STREAM_COURSE_GUIDES.hec
];

/**
 * Resolves a quiz recommendation title/streamKey or hierarchy branch/course ID
 * into one of the 6 core GuideStreamId values.
 */
export function resolveGuideStreamFromInput(input?: string | null, branchId?: string, courseId?: string): GuideStreamId {
  const b = (branchId || '').toLowerCase();
  const c = (courseId || '').toLowerCase();
  const text = `${b} ${input || ''}`.toLowerCase();

  // Dual Bio-Maths / PCMB tracks across all boards
  if (
    b === 'mbipc' ||
    b.includes('pcmb') ||
    b.includes('2501') ||
    b.includes('group_ab') ||
    text.includes('mbipc') ||
    text.includes('pcmb') ||
    text.includes('2501') ||
    text.includes('group ab') ||
    text.includes('bio-maths')
  ) {
    return 'mbipc';
  }
  // Quantitative Commerce (with Maths / Business Maths / Statistics / Costing / Finance)
  if (
    b === 'mec' ||
    b === 'cbse_commerce_maths' ||
    b === 'mh_hsc_commerce_maths' ||
    b === 'tn_commerce_2708' ||
    b === 'ka_puc_seba' ||
    b === 'ka_puc_ceba' ||
    b === 'ka_puc_beba' ||
    b === 'cisce_commerce_maths' ||
    b === 'gj_comm_stats' ||
    b === 'bseb_icom_math' ||
    b === 'wb_comm_costing' ||
    b === 'ahsec_comm_core' ||
    b === 'state_commerce_maths' ||
    text.includes('mec') ||
    text.includes('2708') ||
    text.includes('seba') ||
    text.includes('ceba') ||
    text.includes('beba') ||
    text.includes('meba') ||
    text.includes('business math') ||
    text.includes('maths track') ||
    text.includes('costing') ||
    text.includes('finance') ||
    text.includes('finance_business') ||
    text.includes('analytics') ||
    text.includes('actuarial') ||
    (text.includes('commerce') && (text.includes('math') || text.includes('stat')))
  ) {
    return 'mec';
  }
  // Core Commerce (non-Maths)
  if (
    b === 'cec' ||
    b === 'cbse_commerce_electives' ||
    b === 'mh_hsc_commerce_sp' ||
    b === 'tn_commerce_2705' ||
    b === 'ka_puc_heba' ||
    b === 'cisce_commerce_electives' ||
    b === 'comm_ca' ||
    b === 'other_commerce' ||
    b.includes('comm') ||
    b.includes('icom') ||
    text.includes('cec') ||
    text.includes('2705') ||
    text.includes('heba') ||
    text.includes('sp track') ||
    text.includes('secretarial practice') ||
    text.includes('i.com') ||
    text.includes('commerce')
  ) {
    return 'cec';
  }
  // Pre-Medical Biology tracks across all boards
  if (
    b === 'bipc' ||
    b === 'bipec' ||
    b.includes('_pcb') ||
    b.includes('_bio') ||
    b.includes('2502') ||
    b.includes('group_b') ||
    b === 'medical_pcb' ||
    text.includes('bipc') ||
    text.includes('bipec') ||
    text.includes('pcb') ||
    text.includes('2502') ||
    text.includes('pure science') ||
    text.includes('group b') ||
    (text.includes('medical') && !text.includes('non-medical')) ||
    text.includes('biology') ||
    text.includes('bio_health') ||
    text.includes('life sciences') ||
    text.includes('medicine') ||
    text.includes('mbbs')
  ) {
    return 'bipc';
  }
  // Humanities / Arts across all boards
  if (
    b === 'hec' ||
    b === 'other_humanities' ||
    b === 'ka_puc_heps' ||
    b === 'bseb_ia_arts' ||
    c === 'inter_humanities_vocational' ||
    text.includes('hec') ||
    text.includes('heps') ||
    text.includes('i.a.') ||
    text.includes('humanities') ||
    text.includes('humanities_social') ||
    text.includes('social impact') ||
    text.includes('law') ||
    text.includes('arts') ||
    text.includes('journalism')
  ) {
    return 'hec';
  }
  if (
    b === 'mpc' ||
    b.includes('pcm') ||
    b.includes('2503') ||
    b.includes('group_a') ||
    b.includes('non_medical') ||
    text.includes('mpc') ||
    text.includes('pcm') ||
    text.includes('2503') ||
    text.includes('group a') ||
    text.includes('non-medical') ||
    text.includes('maths group') ||
    text.includes('tech_ai') ||
    text.includes('technology') ||
    text.includes('engineering') ||
    text.includes('b.tech') ||
    text.includes('computer') ||
    text.includes('bca')
  ) {
    return 'mpc';
  }

  return 'mpc';
}

/**
 * Maps a quiz recommendation or branch into the exact EducationHierarchySelector
 * level/course/branch/specialization IDs so Step 1-4 stay in sync.
 */
export function resolveHierarchyMapping(
  input?: string | null,
  streamKey?: string
): {
  levelId: 'intermediate';
  courseId: string;
  branchId: string;
  specId: string;
  guideStreamId: GuideStreamId;
} {
  const key = (streamKey || '').toLowerCase();
  const lower = (input || '').toLowerCase();

  if (key === 'bio_health' || lower.includes('bipec') || lower.includes('bipc') || lower.includes('biology') || lower.includes('life sciences')) {
    return {
      levelId: 'intermediate',
      courseId: 'inter_science',
      branchId: 'bipc',
      specId: 'bipc_core',
      guideStreamId: 'bipc'
    };
  }
  if (lower.includes('mbipc')) {
    return {
      levelId: 'intermediate',
      courseId: 'inter_science',
      branchId: 'mbipc',
      specId: 'mbipc_core',
      guideStreamId: 'mbipc'
    };
  }
  if (key === 'finance_business' || lower.includes('mec') || lower.includes('finance') || lower.includes('commerce')) {
    return {
      levelId: 'intermediate',
      courseId: 'inter_commerce',
      branchId: 'mec',
      specId: 'mec_core',
      guideStreamId: 'mec'
    };
  }
  if (lower.includes('cec') || lower.includes('civics')) {
    return {
      levelId: 'intermediate',
      courseId: 'inter_commerce',
      branchId: 'cec',
      specId: 'cec_core',
      guideStreamId: 'cec'
    };
  }
  if (key === 'humanities_social' || lower.includes('hec') || lower.includes('humanities') || lower.includes('social impact') || lower.includes('law')) {
    return {
      levelId: 'intermediate',
      courseId: 'inter_commerce',
      branchId: 'hec',
      specId: 'hec_core',
      guideStreamId: 'hec'
    };
  }
  return {
    levelId: 'intermediate',
    courseId: 'inter_science',
    branchId: 'mpc',
    specId: 'mpc_core',
    guideStreamId: 'mpc'
  };
}
