import { DEGREE_STATES_28_METADATA, DegreeStateMetadata } from './degreeStateUniversities';
import { DEGREE_COMMERCE_MGMT_TOPICS } from './degreeNotesCommerceMgmt';
import { DEGREE_TECH_SCIENCE_TOPICS } from './degreeNotesTechScience';
import { DEGREE_ARTS_MEDICAL_LAW_TOPICS } from './degreeNotesArtsMedicalLaw';
import { DegreeDomain, DegreeTopicRecord } from './degreeTypes';

export type { DegreeDomain, DegreeTopicRecord };

export interface DegreeYouTubeResource {
  id: string;
  title: string;
  channelOrQuery: string;
  url: string;
  language: string;
  priorityTier: 1 | 2 | 3; // 1 = State Regional Language, 2 = Hindi Fallback, 3 = English / Official Channel
  resourceType: 'topic_search' | 'official_channel';
  verificationLabel: string;
  description: string;
}

export interface ConsolidatedCurriculumBundle {
  courseLabel: string;
  specializationLabel: string;
  semesterScopeLabel: string;
  commonCoreSubjects: string[];
  specializationSubjects: string[];
  universityVariationNote: string;
  topics: DegreeTopicRecord[];
}

export const ALL_DEGREE_TOPICS: DegreeTopicRecord[] = [
  ...DEGREE_COMMERCE_MGMT_TOPICS,
  ...DEGREE_TECH_SCIENCE_TOPICS,
  ...DEGREE_ARTS_MEDICAL_LAW_TOPICS
];

export function getStateMetadata(stateName: string): DegreeStateMetadata {
  return (
    DEGREE_STATES_28_METADATA.find((s) => s.state.toLowerCase() === stateName.toLowerCase()) ||
    DEGREE_STATES_28_METADATA.find((s) => s.state === 'Telangana') ||
    DEGREE_STATES_28_METADATA[0]
  );
}

function normalizeSpecKeywords(specTitle: string): string[] {
  return specTitle
    .toLowerCase()
    .replace(/^\d+\.\s*/, '')
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 2);
}

function getCoreSubjectsForCourse(courseId: string): string[] {
  switch (courseId) {
    case 'ug_bba':
      return [
        'Principles of Management & Organizational Behavior',
        'Financial & Management Accounting',
        'Business Economics (Micro & Macro)',
        'Marketing Management & Consumer Behavior',
        'Human Resource Management (HRM)',
        'Corporate Finance & Business Research Methods'
      ];
    case 'ug_bcom':
      return [
        'Financial Accounting & Corporate Accounting',
        'Business Organization & Management',
        'Business & Corporate Law',
        'Cost & Management Accounting',
        'Income Tax Law & Goods and Services Tax (GST)',
        'Auditing & Business Economics'
      ];
    case 'ug_bca':
      return [
        'Programming in C / Python & Object-Oriented Design',
        'Data Structures & Algorithms',
        'Database Management Systems (DBMS & SQL)',
        'Operating Systems & Computer Architecture',
        'Computer Networks & Web Technologies',
        'Discrete Mathematics & Software Engineering'
      ];
    case 'ug_bsc':
      return [
        'Core Major Theory Papers (Discipline I & II)',
        'Laboratory Practicals & Experimental Instrumentation',
        'Quantitative Reasoning / Applied Mathematics',
        'Research Methodology & Scientific Computing',
        'Ability Enhancement (Communication & Ethics)'
      ];
    case 'ug_btech':
      return [
        'Engineering Mathematics (Linear Algebra, Calculus & Differential Equations)',
        'Engineering Physics, Chemistry & Environmental Science',
        'Programming for Problem Solving & Engineering Graphics',
        'Core Branch Theory & Laboratory Practicum',
        'Major Capstone Project & Industrial Internship'
      ];
    case 'ug_ba':
      return [
        'Core Discipline Foundation Papers (Sem 1–4)',
        'Research Methodology & Academic Writing',
        'Contemporary Indian Society, Polity & Economy',
        'Discipline-Specific Electives & Seminar Project',
        'Communication & Language Proficiency'
      ];
    case 'ug_medical_healthcare':
      return [
        'Human Anatomy & Applied Physiology',
        'Biochemistry, Pathology & Medical Microbiology',
        'Pharmacology & Patient Safety Protocols',
        'Clinical Diagnostics / Ward Practicum & Ethics',
        'Community Medicine, Public Health & Biostatistics'
      ];
    case 'ug_llb':
    case 'ug_ba_llb':
    case 'ug_bba_llb':
    case 'ug_bcom_llb':
    case 'ug_bsc_llb':
      return [
        'Law of Contracts & Specific Relief',
        'Constitutional Law of India & Administrative Law',
        'Law of Torts & Consumer Protection',
        'Criminal Law (BNS / BNSS / BSA)',
        'Jurisprudence, Civil Procedure & Moot Court Clinic'
      ];
    default:
      return [
        'Foundational Core Papers (Year 1)',
        'Intermediate Analytical & Applied Core (Year 2)',
        'Specialization Electives & Project Work (Year 3)'
      ];
  }
}

function getSpecializationSubjects(courseId: string, branchTitle: string, specTitle: string): string[] {
  const s = `${branchTitle} ${specTitle}`.toLowerCase();

  if (courseId === 'ug_bba' || courseId === 'ug_bcom') {
    if (s.includes('tax')) return ['Direct Income Tax Computation', 'GST Law, Return Filing & Input Tax Credit', 'Corporate Tax Planning'];
    if (s.includes('fintech') || s.includes('financial market') || s.includes('investment') || s.includes('banking')) {
      return ['Banking Operations, RBI Policy & Negotiable Instruments', 'Capital Markets, SEBI Compliance & Valuation', 'UPI, Digital Payments & FinTech Risk'];
    }
    if (s.includes('analytics') || s.includes('intelligence') || s.includes('it management') || s.includes('computer application')) {
      return ['Spreadsheet Modeling, SQL & Power BI Dashboards', 'Predictive Business Statistics', 'ERP & E-Commerce Databases'];
    }
    if (s.includes('marketing') || s.includes('e-commerce') || s.includes('retail') || s.includes('event') || s.includes('sports') || s.includes('hospitality') || s.includes('tourism')) {
      return ['STP Strategy & Brand Positioning', 'Digital Marketing Funnel, SEO & ROAS Analytics', 'Service Operations & Sponsorship Revenue'];
    }
    if (s.includes('logistics') || s.includes('supply') || s.includes('operations')) {
      return ['Inventory Optimization (EOQ & Safety Stock)', 'Supply Chain Network & Procurement', 'Six Sigma & Quality Control'];
    }
    if (s.includes('hrm') || s.includes('human resource')) {
      return ['Talent Acquisition & Competency Mapping', '360-Degree Performance & Compensation Systems', 'Industrial Relations & Labor Compliance'];
    }
    if (s.includes('accounting') || s.includes('honours')) {
      return ['Advanced Corporate Financial Reporting (Ind AS)', 'Marginal Costing, Break-Even & Variance Analysis', 'Statutory Auditing & Assurance'];
    }
    return ['Strategic Business Management', 'Financial Statement Analysis & Budgeting', 'Entrepreneurship & Small Business Growth'];
  }

  if (courseId === 'ug_bca' || (courseId === 'ug_btech' && (s.includes('cse') || s.includes('computer') || s.includes('it') || s.includes('ai') || s.includes('data') || s.includes('cyber') || s.includes('cloud') || s.includes('blockchain')))) {
    if (s.includes('ai') || s.includes('machine learning') || s.includes('data')) {
      return ['Linear Regression, Classification & Model Evaluation', 'Probability, Statistics & Matrix Calculus', 'Python Data Pipelines & Neural Networks'];
    }
    if (s.includes('cyber') || s.includes('security') || s.includes('blockchain') || s.includes('network')) {
      return ['Cryptography (AES, RSA, Hashing) & CIA Triad', 'TCP/IP Subnetting, Firewalls & Ethical Security', 'Distributed Ledgers & Secure Protocols'];
    }
    if (s.includes('cloud') || s.includes('iot') || s.includes('web') || s.includes('mobile') || s.includes('software')) {
      return ['Cloud IaaS/PaaS/SaaS & Container Basics', 'REST APIs, Full-Stack Web/Mobile Architecture', 'Relational DBMS, Indexing & Transactions'];
    }
    return ['Design & Analysis of Algorithms (Big-O)', 'Relational DBMS & 3NF Normalization', 'OS Scheduling & Computer Networks'];
  }

  if (courseId === 'ug_btech') {
    if (s.includes('ece') || s.includes('eee') || s.includes('electronic') || s.includes('electrical') || s.includes('vlsi') || s.includes('embedded') || s.includes('robot') || s.includes('instrument') || s.includes('mechatronic')) {
      return ['Network Analysis (KCL, KVL, Thevenin & AC Circuits)', 'Digital Logic, Boolean Algebra & Microcontrollers', 'Semiconductor Devices, Signals & Control Systems'];
    }
    if (s.includes('chemical') || s.includes('biotech') || s.includes('food')) {
      return ['Chemical Reaction Equilibrium & Process Thermodynamics', 'Bioprocess Engineering & Enzymology', 'Mass Transfer & Unit Operations'];
    }
    return ['Engineering Mechanics, Stress-Strain & Strength of Materials', 'Engineering Thermodynamics & Fluid Mechanics', 'CAD/CAE Modeling & Applied Calculus'];
  }

  if (courseId === 'ug_bsc') {
    if (s.includes('msds') || s.includes('data') || s.includes('ai') || s.includes('mscs') || s.includes('mpcs') || s.includes('computer')) {
      return ['Data Structures, Python & Relational SQL', 'Probability Distributions & Statistical Inference', 'Matrices, Eigenvalues & Numerical Computing'];
    }
    if (s.includes('biotech') || s.includes('micro') || s.includes('bio') || s.includes('botany') || s.includes('zoology') || s.includes('genetic') || s.includes('forensic') || s.includes('agri') || s.includes('env') || s.includes('nutrition') || s.includes('food')) {
      return ['Cell & Molecular Biology (Central Dogma, PCR)', 'Biochemistry, Enzymology & pH Buffers', 'Applied Lab Techniques & Ecology / Genetics'];
    }
    if (s.includes('nursing') || s.includes('mlt') || s.includes('imaging') || s.includes('radiology') || s.includes('cardiac') || s.includes('dialysis') || s.includes('respiratory') || s.includes('optometry') || s.includes('physio') || s.includes('anesthesia') || s.includes('operation')) {
      return ['Human Anatomy, Physiology & Hemodynamics', 'Clinical Diagnostics, Lab Quality & Patient Safety', 'Medical Instrumentation & Therapeutic Care'];
    }
    if (s.includes('psych')) {
      return ['Cognitive & Behavioral Psychology', 'Experimental Research Design & Psychometrics', 'Developmental & Abnormal Psychology'];
    }
    return ['Linear Algebra, Differential Equations & Real Analysis', 'Classical Mechanics, Optics & Electromagnetism', 'Chemical Equilibrium, Organic Mechanisms & Lab Analysis'];
  }

  if (courseId === 'ug_medical_healthcare') {
    if (s.includes('pharm')) {
      return ['Pharmacokinetics (ADME & Half-Life)', 'Medicinal Chemistry & Dosage Formulations', 'Clinical Pharmacotherapy & GCP Guidelines'];
    }
    if (s.includes('nutrition') || s.includes('diet') || s.includes('food')) {
      return ['Macronutrient Energy (Atwater) & Clinical Diet Therapy', 'Nutritional Biochemistry & Anthropometry (BMI/BMR)', 'Food Safety, HACCP & Community Nutrition'];
    }
    if (s.includes('public health') || s.includes('clinical research') || s.includes('health information')) {
      return ['Epidemiology (Incidence vs Prevalence) & Biostatistics', 'Good Clinical Practice (GCP) & Trial Ethics', 'EHR Systems, ICD-10 Coding & Health Informatics'];
    }
    return ['Human Anatomy Planes & Organ Systems', 'Cardiovascular Hemodynamics (CO, MAP) & Homeostasis', 'Pathology, Pharmacology & Clinical Ward Skills'];
  }

  if (courseId === 'ug_ba') {
    if (s.includes('econ')) return ['Microeconomic Equilibrium & Elasticity', 'Macroeconomic National Income (GDP) & Fiscal/Monetary Policy', 'Indian Economic Development & Econometrics'];
    if (s.includes('psych')) return ['Memory Systems, Classical & Operant Conditioning', 'Experimental Design (IV/DV) & Personality Theory', 'Developmental & Counseling Foundations'];
    if (s.includes('journal') || s.includes('media') || s.includes('english') || s.includes('language') || s.includes('ling')) {
      return ['News Writing (Inverted Pyramid) & Media Ethics', 'Syntax, Semantics, Literary Criticism & Translation', 'Digital Storytelling & Public Communication'];
    }
    return ['Constitutional Governance, Federalism & Public Policy', 'Historiography, Primary Archives & World Civilizations', 'Sociological Perspectives & Social Research Methods'];
  }

  if (courseId.includes('llb')) {
    return ['Contract Formation, Consideration & Remedies', 'Constitutional Writs (Art 32/226) & Judicial Review', 'Corporate Governance, Taxation, Cyber/IPR & Criminal Justice'];
  }

  return ['Core Specialization Theory', 'Applied Case Studies & Practicals'];
}

function scoreTopicRelevance(topic: DegreeTopicRecord, courseId: string, branchTitle: string, specTitle: string): number {
  const keywords = normalizeSpecKeywords(`${courseId} ${branchTitle} ${specTitle}`);
  let score = 0;

  // Course-level affinity boost
  if ((courseId === 'ug_bba' || courseId === 'ug_bcom') && topic.domain === 'commerce_mgmt') score += 20;
  if (courseId === 'ug_bca' && topic.domain === 'cs_tech') score += 20;
  if (courseId === 'ug_btech' && (topic.domain === 'engineering' || topic.domain === 'cs_tech' || topic.domain === 'science_math')) score += 16;
  if (courseId === 'ug_bsc' && (topic.domain === 'science_math' || topic.domain === 'cs_tech' || topic.domain === 'life_science_medical' || topic.domain === 'engineering')) score += 14;
  if (courseId === 'ug_ba' && topic.domain === 'arts_humanities') score += 20;
  if (courseId === 'ug_medical_healthcare' && topic.domain === 'life_science_medical') score += 22;
  if (courseId.includes('llb') && (topic.domain === 'law' || topic.domain === 'arts_humanities' || topic.domain === 'commerce_mgmt')) {
    score += topic.domain === 'law' ? 28 : 4;
  }

  // Exact specialization tag matches
  topic.tags.forEach((tag) => {
    const tagLower = tag.toLowerCase();
    if (`${branchTitle} ${specTitle}`.toLowerCase().includes(tagLower)) {
      score += 12;
    } else if (keywords.some((kw) => tagLower.includes(kw))) {
      score += 4;
    }
  });

  // Penalize cross-domain mismatches strictly so Commerce never hijacks Medical/BCA/Law etc.
  if (courseId === 'ug_bca' && topic.domain === 'commerce_mgmt') score -= 30;
  if (courseId === 'ug_medical_healthcare' && topic.domain === 'commerce_mgmt') score -= 30;
  if ((courseId === 'ug_bba' || courseId === 'ug_bcom') && topic.domain === 'life_science_medical') score -= 25;

  return score;
}

export function resolveDegreeCurriculum(params: {
  courseId: string;
  courseTitle: string;
  branchTitle: string;
  specializationTitle: string;
  stateName: string;
  semesterLabel?: string;
  yearLabel?: string;
}): ConsolidatedCurriculumBundle {
  const { courseId, courseTitle, branchTitle, specializationTitle, stateName, semesterLabel, yearLabel } = params;
  const stateMeta = getStateMetadata(stateName);

  const scored = ALL_DEGREE_TOPICS
    .map((topic) => ({
      topic,
      score: scoreTopicRelevance(topic, courseId, branchTitle, specializationTitle)
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const selectedTopics = (scored.length >= 2 ? scored : ALL_DEGREE_TOPICS.slice(0, 4).map((t) => ({ topic: t, score: 1 })))
    .slice(0, 6)
    .map((item) => item.topic);

  return {
    courseLabel: courseTitle,
    specializationLabel: specializationTitle,
    semesterScopeLabel: [yearLabel, semesterLabel].filter(Boolean).join(' • ') || 'Consolidated UG Curriculum',
    commonCoreSubjects: getCoreSubjectsForCourse(courseId),
    specializationSubjects: getSpecializationSubjects(courseId, branchTitle, specializationTitle),
    universityVariationNote: `${stateMeta.ugFrameworkNote} Common core UG concepts are consolidated across universities to avoid duplication; exact paper codes, semester order, and elective credits vary by university—always cross-check your university's official website.`,
    topics: selectedTopics
  };
}

export function inferDegreeDomainFromCourse(courseId: string, subjectName = ''): DegreeDomain {
  const s = `${courseId} ${subjectName}`.toLowerCase();
  if (s.includes('law') || courseId.includes('llb')) return 'law';
  if (
    s.includes('information technology') ||
    s.includes('programming') ||
    s.includes('data structure') ||
    s.includes('rdbms') ||
    s.includes('database') ||
    s.includes('operating system') ||
    s.includes('software') ||
    s.includes('network') ||
    s.includes('web tech') ||
    courseId === 'ug_bca'
  ) {
    return 'cs_tech';
  }
  if (courseId === 'ug_bcom' || courseId === 'ug_bba') return 'commerce_mgmt';
  if (courseId === 'ug_btech') return 'engineering';
  if (courseId === 'ug_medical_healthcare') return 'life_science_medical';
  if (courseId === 'ug_ba') return 'arts_humanities';
  if (s.includes('biology') || s.includes('botany') || s.includes('zoology') || s.includes('biotech') || s.includes('microbiology')) {
    return 'life_science_medical';
  }
  return 'science_math';
}

export function findMatchingCuratedTopicForSubject(
  subjectName: string,
  courseId: string
): DegreeTopicRecord | null {
  const cleanSubj = subjectName
    .toLowerCase()
    .replace(/\b(dsc|dse|aecc|sec|ge|mjr|pr|aec|vec|vsc)[-\s]*\d*[a-z]?\b[:\-]*/gi, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleanSubj || cleanSubj.length < 3) return null;

  const domainHint = inferDegreeDomainFromCourse(courseId, subjectName);

  // Strict subject matching: never return a topic from an unrelated subject
  const stopWords = new Set(['and', 'the', 'of', 'in', 'for', 'to', 'with', 'part', 'paper', 'basics', 'fundamentals', 'introduction', 'principles', 'theory', 'practice', 'course', 'first', 'second', 'language']);
  const subjTokens = cleanSubj.split(' ').filter((w) => w.length >= 3 && !stopWords.has(w) && !/^[ivx0-9]+$/.test(w));

  if (subjTokens.length === 0) return null;

  let best: { topic: DegreeTopicRecord; score: number } | null = null;
  for (const topic of ALL_DEGREE_TOPICS) {
    const tSubj = topic.subjectName.toLowerCase();
    const tTitle = topic.title.toLowerCase();
    let score = 0;

    if (tSubj === cleanSubj) score += 50;
    else if (cleanSubj.includes(tSubj) || tSubj.includes(cleanSubj)) score += 35;

    let tokenHits = 0;
    for (const tk of subjTokens) {
      if (tSubj.includes(tk)) {
        score += 14;
        tokenHits++;
      } else if (tTitle.includes(tk)) {
        score += 7;
        tokenHits++;
      }
    }

    // Specific academic synonym alignment (e.g. "Accountancy and Financial Management" -> Financial Accounting)
    if (
      (cleanSubj.includes('business organization') || cleanSubj.includes('management principles') || cleanSubj.includes('principles of management')) &&
      topic.id === 'cm_principles_mgmt'
    ) {
      score += 45;
    }
    if (
      (cleanSubj.includes('financial accounting') ||
        cleanSubj.includes('accountancy') ||
        cleanSubj.includes('book keeping')) &&
      topic.id === 'cm_financial_accounting'
    ) {
      score += 60;
    }
    if (
      cleanSubj.includes('accountancy') &&
      topic.id === 'cm_corporate_finance'
    ) {
      score -= 40;
    }

    if (topic.domain === domainHint) score += 5;

    if (tokenHits > 0 && score >= 20 && (!best || score > best.score)) {
      best = { topic, score };
    }
  }

  return best ? best.topic : null;
}

export function buildDegreeYouTubeResources(params: {
  topicTitle: string;
  subjectName: string;
  domain: DegreeDomain;
  regionalLanguage: string;
  chapterTitle?: string;
  bookTitle?: string;
}): DegreeYouTubeResource[] {
  const { topicTitle, subjectName, domain, regionalLanguage, chapterTitle, bookTitle } = params;
  const focusPhrase = (chapterTitle || topicTitle || subjectName)
    .replace(/^(unit|module|chapter)\s*[ivx0-9]+[:.\-\s]*/i, '')
    .replace(/[:()&/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const shortTopic = focusPhrase.split(' ').slice(0, 6).join(' ');
  const cleanSubject = subjectName
    .replace(/^(dsc|dse|aecc|sec|ge|mjr|pr)[-\s]*\d*[a-z]?[:.\-\s]*/i, '')
    .replace(/[:()&/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const bookHint = bookTitle ? ` ${bookTitle.split(' ').slice(0, 3).join(' ')}` : '';
  const resources: DegreeYouTubeResource[] = [];

  const hasValidRegional = Boolean(regionalLanguage && regionalLanguage.trim());
  const isHindiPrimary = hasValidRegional && regionalLanguage.toLowerCase() === 'hindi';

  // Priority 1: Selected State's Regional Language (when selected and non-Hindi)
  if (hasValidRegional && !isHindiPrimary) {
    resources.push({
      id: 'yt_regional_primary',
      title: `${shortTopic} — ${regionalLanguage} Explanation Search`,
      channelOrQuery: `YouTube Search (${regionalLanguage} Lectures)`,
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${cleanSubject} ${shortTopic} in ${regionalLanguage}`)}`,
      language: regionalLanguage,
      priorityTier: 1,
      resourceType: 'topic_search',
      verificationLabel: 'Search results – video not individually verified',
      description: `Regional-language (${regionalLanguage}) YouTube search for "${shortTopic}" in ${cleanSubject}.`
    });
  }

  // Domain-matched Educator Searches & Official Channels (Explicit English + Hindi coverage)
  if (domain === 'commerce_mgmt') {
    resources.push(
      {
        id: 'yt_cm_english_search',
        title: `${shortTopic} — English UG Lecture Search`,
        channelOrQuery: `English ${cleanSubject} Lectures`,
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${cleanSubject} ${shortTopic}${bookHint} lecture in English`)}`,
        language: 'English',
        priorityTier: 2,
        resourceType: 'topic_search',
        verificationLabel: 'Search results – video not individually verified',
        description: `English YouTube lecture search specifically for "${shortTopic}" (${cleanSubject}).`
      },
      {
        id: 'yt_cm_amc_search',
        title: `${shortTopic} — Hindi Lecture Search (Accounting MasterClass / Commerce)`,
        channelOrQuery: 'Accounting MasterClass / Commerce Wallah',
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${cleanSubject} ${shortTopic} in Hindi`)}`,
        language: 'Hindi',
        priorityTier: isHindiPrimary ? 1 : 2,
        resourceType: 'topic_search',
        verificationLabel: 'Search results – video not individually verified',
        description: `Hindi undergraduate Commerce & Management lecture search for "${shortTopic}".`
      },
      {
        id: 'yt_cm_devika_search',
        title: `${shortTopic} — Devika's Commerce & Management Academy (Search)`,
        channelOrQuery: "Devika's Commerce & Management Academy",
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`Devika Commerce Management ${cleanSubject} ${shortTopic}`)}`,
        language: 'English / Hindi',
        priorityTier: 3,
        resourceType: 'topic_search',
        verificationLabel: 'Search results – video not individually verified',
        description: `Topic search on Devika's Commerce & Management Academy for BBA/B.Com concepts.`
      },
      {
        id: 'yt_cm_hashim_search',
        title: `${shortTopic} — Hashim Ali Khan Commerce Lectures (Search)`,
        channelOrQuery: 'Hashim Ali Khan',
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`Hashim Ali Khan ${cleanSubject} ${shortTopic}`)}`,
        language: 'English / Hindi',
        priorityTier: 3,
        resourceType: 'topic_search',
        verificationLabel: 'Search results – video not individually verified',
        description: 'Step-by-step B.Com / BBA worked problems search with Hashim Ali Khan.'
      },
      {
        id: 'yt_cm_devika_channel',
        title: "Official Channel: Devika's Commerce & Management Academy",
        channelOrQuery: '@devikascommercemanagement',
        url: 'https://www.youtube.com/@devikascommercemanagement',
        language: 'English / Hindi',
        priorityTier: 3,
        resourceType: 'official_channel',
        verificationLabel: 'Official Channel Reference',
        description: 'Verified official YouTube channel covering B.Com and BBA Accountancy, Costing, and Management.'
      },
      {
        id: 'yt_cm_cwg_channel',
        title: 'Official Channel: CWG for B.Com',
        channelOrQuery: '@cwgforbcom',
        url: 'https://www.youtube.com/@cwgforbcom',
        language: 'Hindi / English',
        priorityTier: 3,
        resourceType: 'official_channel',
        verificationLabel: 'Official Channel Reference',
        description: 'Official YouTube channel dedicated to B.Com semester-wise subjects.'
      }
    );
  } else if (domain === 'cs_tech') {
    resources.push(
      {
        id: 'yt_cs_hindi',
        title: `${shortTopic} — Hindi CS/IT Search (Gate Smashers / CodeWithHarry)`,
        channelOrQuery: 'Gate Smashers / CodeWithHarry',
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${shortTopic} in Hindi Gate Smashers CodeWithHarry`)}`,
        language: 'Hindi',
        priorityTier: isHindiPrimary ? 1 : 2,
        resourceType: 'topic_search',
        verificationLabel: 'Search results – video not individually verified',
        description: 'Hindi computer science & BCA concept explanation search.'
      },
      {
        id: 'yt_cs_english',
        title: `${shortTopic} — English CS Search (Neso Academy / Jenny's Lectures)`,
        channelOrQuery: "Neso Academy / Jenny's Lectures / freeCodeCamp",
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${shortTopic} Neso Academy Jenny Lectures`)}`,
        language: 'English',
        priorityTier: 3,
        resourceType: 'topic_search',
        verificationLabel: 'Search results – video not individually verified',
        description: 'English undergraduate computer science, DBMS, OS, and DSA lecture search.'
      },
      {
        id: 'yt_cs_pw_math_channel',
        title: 'Official Channel: Physics Wallah (Foundational Math / Science / Computing)',
        channelOrQuery: '@PhysicsWallah',
        url: 'https://www.youtube.com/@PhysicsWallah',
        language: 'Hindi / English',
        priorityTier: 3,
        resourceType: 'official_channel',
        verificationLabel: 'Official Channel Reference',
        description: 'Official channel for foundational mathematics, quantitative logic, and technical basics.'
      }
    );
  } else if (domain === 'science_math' || domain === 'engineering') {
    resources.push(
      {
        id: 'yt_sci_pw_search',
        title: `${shortTopic} — Physics Wallah / Gajendra Purohit (Hindi Search)`,
        channelOrQuery: 'Physics Wallah / Dr. Gajendra Purohit',
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${shortTopic} ${subjectName} Hindi Physics Wallah Gajendra Purohit`)}`,
        language: 'Hindi',
        priorityTier: isHindiPrimary ? 1 : 2,
        resourceType: 'topic_search',
        verificationLabel: 'Search results – video not individually verified',
        description: 'Hindi engineering mathematics, physics, and B.Sc. concept lecture search.'
      },
      {
        id: 'yt_sci_english',
        title: `${shortTopic} — English Lecture Search (Neso Academy / Khan Academy)`,
        channelOrQuery: 'Neso Academy / Khan Academy',
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${shortTopic} ${subjectName} Neso Academy Khan Academy`)}`,
        language: 'English',
        priorityTier: 3,
        resourceType: 'topic_search',
        verificationLabel: 'Search results – video not individually verified',
        description: 'Clear English step-by-step STEM & engineering derivation search.'
      },
      {
        id: 'yt_sci_pw_channel',
        title: 'Official Channel: Physics Wallah',
        channelOrQuery: '@PhysicsWallah',
        url: 'https://www.youtube.com/@PhysicsWallah',
        language: 'Hindi / English',
        priorityTier: 3,
        resourceType: 'official_channel',
        verificationLabel: 'Official Channel Reference',
        description: 'Official Physics Wallah channel for Physics, Chemistry, Mathematics, and Engineering fundamentals.'
      }
    );
  } else if (domain === 'life_science_medical') {
    resources.push(
      {
        id: 'yt_med_hindi',
        title: `${shortTopic} — Hindi Medical / Life Science Search`,
        channelOrQuery: 'Hindi Medical & Biology Lectures',
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${shortTopic} ${subjectName} explanation in Hindi`)}`,
        language: 'Hindi',
        priorityTier: isHindiPrimary ? 1 : 2,
        resourceType: 'topic_search',
        verificationLabel: 'Search results – video not individually verified',
        description: 'Hindi clinical, pharmacology, nursing, and life science topic search.'
      },
      {
        id: 'yt_med_english',
        title: `${shortTopic} — English Search (Ninja Nerd / Osmosis / Khan Academy Medicine)`,
        channelOrQuery: 'Ninja Nerd / Osmosis / Khan Academy Medicine',
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${shortTopic} Ninja Nerd Osmosis Khan Academy Medicine`)}`,
        language: 'English',
        priorityTier: 3,
        resourceType: 'topic_search',
        verificationLabel: 'Search results – video not individually verified',
        description: 'Visual medical physiology, pharmacology, and clinical biology search.'
      },
      {
        id: 'yt_med_pw_channel',
        title: 'Official Channel: Physics Wallah (Pre-Med Biology & Chemistry Basics)',
        channelOrQuery: '@PhysicsWallah',
        url: 'https://www.youtube.com/@PhysicsWallah',
        language: 'Hindi / English',
        priorityTier: 3,
        resourceType: 'official_channel',
        verificationLabel: 'Official Channel Reference',
        description: 'Official channel useful for foundational biochemistry, cell biology, and organic chemistry.'
      }
    );
  } else if (domain === 'law') {
    resources.push(
      {
        id: 'yt_law_hindi',
        title: `${shortTopic} — Hindi Legal Lecture Search (Finology Legal / Law Wallah)`,
        channelOrQuery: 'Finology Legal / Law Wallah',
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${shortTopic} Hindi Finology Legal Law Wallah`)}`,
        language: 'Hindi',
        priorityTier: isHindiPrimary ? 1 : 2,
        resourceType: 'topic_search',
        verificationLabel: 'Search results – video not individually verified',
        description: 'Hindi LLB / integrated law topic search covering statutes and landmark cases.'
      },
      {
        id: 'yt_law_english',
        title: `${shortTopic} — English Indian Law Lecture Search`,
        channelOrQuery: 'Indian Constitutional & Contract Law Lectures',
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${shortTopic} Indian law lecture English`)}`,
        language: 'English',
        priorityTier: 3,
        resourceType: 'topic_search',
        verificationLabel: 'Search results – video not individually verified',
        description: 'English LLB / BA LLB / BBA LLB legal doctrine and case analysis search.'
      }
    );
  } else {
    // arts_humanities
    resources.push(
      {
        id: 'yt_arts_hindi',
        title: `${shortTopic} — Hindi BA Lecture Search (StudyIQ / Vidya-mitra)`,
        channelOrQuery: 'StudyIQ / Amit Sengupta / Vidya-mitra',
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${shortTopic} ${subjectName} in Hindi`)}`,
        language: 'Hindi',
        priorityTier: isHindiPrimary ? 1 : 2,
        resourceType: 'topic_search',
        verificationLabel: 'Search results – video not individually verified',
        description: 'Hindi Economics, Polity, History, Psychology, and Humanities topic search.'
      },
      {
        id: 'yt_arts_english',
        title: `${shortTopic} — English BA Search (CrashCourse / Khan Academy / e-PG Pathshala)`,
        channelOrQuery: 'CrashCourse / Khan Academy / Vidya-mitra',
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${shortTopic} ${subjectName} CrashCourse Khan Academy`)}`,
        language: 'English',
        priorityTier: 3,
        resourceType: 'topic_search',
        verificationLabel: 'Search results – video not individually verified',
        description: 'Structured English Humanities & Social Sciences video search.'
      }
    );
  }

  return resources;
}
