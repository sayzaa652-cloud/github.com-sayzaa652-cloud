import {
  CareerPathwayDefinition,
  CareerSpecializationOption,
  RoadmapSkillNode,
  ToolWithPurpose,
  WhatToStudyGuide
} from '../../types/careerRoadmapTypes';

const DOMAIN_TOOL_PURPOSES: Array<{ pattern: RegExp; name: string; purpose: string }> = [
  // Fashion & Design
  { pattern: /clo\s*3d|3d\s*garment/i, name: 'CLO 3D / Browzwear', purpose: 'Simulate 3D garment drape, fabric tension, and pattern fit before cutting physical cloth' },
  { pattern: /illustrator|inkscape|vector/i, name: 'Adobe Illustrator / Inkscape', purpose: 'Draw clean technical flat sketches, textile repeat motifs, and scalable vector patterns' },
  { pattern: /photoshop|gimp|swatch|moodboard/i, name: 'Photoshop / GIMP / Moodboard Tools', purpose: 'Edit fabric textures, colorways, lookbook visuals, and collection moodboards' },
  { pattern: /pattern|drap|sloper|muslin|sewing|tailor|mannequin/i, name: 'Pattern Drafting Tools & Dress Form', purpose: 'Draft bodices/sleeves, check seam allowances, and test muslin prototypes on a form' },
  { pattern: /tech\s*pack|bom|measurement|spec\s*sheet|excel/i, name: 'Tech Pack & Spec Sheet (Excel / Sheets)', purpose: 'Document garment measurements, fabric GSM, trim BOM, and stitching specs for production' },
  { pattern: /textile|swatch|fiber|burn\s*test|gsm/i, name: 'Swatch Library & GSM/Burn Test Kit', purpose: 'Identify natural vs synthetic fiber content, weave structure, shrinkage, and drape weight' },
  { pattern: /figma/i, name: 'Figma', purpose: 'Design visual layouts, UI wireframes, interactive prototypes, and brand boards' },
  { pattern: /canva/i, name: 'Canva', purpose: 'Assemble clean visual decks, worksheets, lookbooks, and social/campaign mockups quickly' },

  // Medical, Nursing, Pharmacy & Rehab
  { pattern: /openstax|anatomy|physiology|medlineplus|pubmed/i, name: 'OpenStax / PubMed / NIH MedlinePlus', purpose: 'Verify evidence-based human anatomy, clinical guidelines, and peer-reviewed medical literature' },
  { pattern: /nmc|icmr|who|nbems|aetcom/i, name: 'NMC / ICMR / WHO Official Portals', purpose: 'Check authentic Indian medical curriculum standards, ethical rules, and public health guidelines' },
  { pattern: /stethoscope|vitals|ecg|otoscope|bp\s*cuff|clinical\s*log/i, name: 'Clinical Examination Instruments (Under Supervision)', purpose: 'Measure patient vitals, heart/lung sounds, and physical exam signs during supervised postings' },
  { pattern: /drug|pharmac|formulary|rx|cdsco|pci/i, name: 'Indian Pharmacopoeia / Drug Formulary & CDSCO Docs', purpose: 'Verify approved drug interactions, safe dosage ranges, contraindications, and regulatory schedules' },
  { pattern: /ehr|emr|triage|nursing\s*chart|soap\s*note/i, name: 'Structured Clinical Charting (SOAP / SBAR Templates)', purpose: 'Record patient history, vital trends, medication schedules, and handover notes without ambiguity' },
  { pattern: /goniometer|rehab|physio|biomech/i, name: 'Goniometer & Functional Mobility Assessment Sheets', purpose: 'Measure joint range of motion, muscle strength grading, and progressive rehabilitation milestones' },

  // Education & Research
  { pattern: /diksha|ncert|cbse|ctet/i, name: 'NCERT / DIKSHA / CBSE Academic Resources', purpose: 'Align school lesson plans, learning outcomes, and competency questions with board standards' },
  { pattern: /geogebra|phet/i, name: 'GeoGebra & PhET Interactive Simulations', purpose: 'Demonstrate math geometry and science lab phenomena visually so students grasp concepts deeply' },
  { pattern: /google\s*classroom|moodle|lms|canvas/i, name: 'LMS (Google Classroom / Moodle)', purpose: 'Distribute assignments, share structured rubrics, track submissions, and give timely feedback' },
  { pattern: /zotero|mendeley|scholar/i, name: 'Zotero / Google Scholar', purpose: 'Organize academic citations, annotate peer-reviewed papers, and format bibliographies accurately' },
  { pattern: /jasp|jamovi|spss|r\s*studio/i, name: 'JASP / Jamovi / R', purpose: 'Run clean descriptive statistics, reliability checks, and hypothesis tests for empirical studies' },
  { pattern: /rubric|blueprint|exit\s*ticket|lesson\s*plan/i, name: 'Lesson Plan & Assessment Blueprint Templates', purpose: 'Balance question difficulty, align Bloom’s learning levels, and standardize fair grading' },

  // Business, HR, Accounting, Finance, Tax & Law
  { pattern: /tally|zoho\s*books|erp/i, name: 'TallyPrime / Zoho Books', purpose: 'Record double-entry vouchers, reconcile party ledgers, and generate GST/Trial Balance reports' },
  { pattern: /gst|26as|incometax|mca|epfo/i, name: 'GSTN / Income Tax / EPFO Portals', purpose: 'Check statutory compliance filings, GSTR-2B matches, TDS deductions, and PF rules' },
  { pattern: /ats|hrms|hris|keka|zoho\s*people|scorecard/i, name: 'ATS / HRIS & Structured Interview Scorecards', purpose: 'Track hiring pipelines fairly, evaluate candidate competencies objectively, and run onboarding checklists' },
  { pattern: /scc|manupatra|indian\s*kanoon|bare\s*act|livelaw/i, name: 'Bare Acts / Indian Kanoon / Legal Databases', purpose: 'Look up statutory sections, recent High Court/Supreme Court precedents, and verify citations' },
  { pattern: /excel|spreadsheet|xlookup|pivot|sumifs|power\s*query/i, name: 'Microsoft Excel / Google Sheets', purpose: 'Clean datasets, reconcile numbers with XLOOKUP/SUMIFS, model formulas, and summarize via Pivot Tables' },

  // Marketing, SEO, Analytics & Content
  { pattern: /search\s*console|ahrefs|semrush|seo|keyword/i, name: 'Google Search Console & Keyword Planner', purpose: 'Inspect search impressions, indexing issues, click-through rates, and real user search queries' },
  { pattern: /ga4|google\s*analytics|utm/i, name: 'Google Analytics 4 (GA4) & UTM Builder', purpose: 'Track website traffic sources, funnel drop-offs, user engagement, and conversion attribution' },
  { pattern: /ads\s*manager|google\s*ads|meta\s*ads|skillshop/i, name: 'Google Ads / Meta Ads Manager (Sandbox/Training)', purpose: 'Structure ad campaigns, compare CTR/CPC/ROAS metrics, and manage A/B creative experiments' },
  { pattern: /notion|editorial|calendar|trello/i, name: 'Notion / Editorial Calendar Tracker', purpose: 'Coordinate content briefs, draft statuses, publishing schedules, and multi-channel repurposing' },
  { pattern: /hemingway|grammarly|docs|style\s*guide/i, name: 'Docs & Readability / Editorial Checklists', purpose: 'Draft clear copy, simplify dense sentences, verify citations, and maintain consistent brand voice' },
  { pattern: /davinci|capcut|audacity|premiere/i, name: 'DaVinci Resolve / CapCut / Audacity', purpose: 'Edit clean audio/video pacing, mix dialogue clarity, and add accessible captions' },

  // Core Engineering
  { pattern: /solidworks|autocad|fusion|cad|staad|revit|bim/i, name: 'AutoCAD / Fusion 360 / FreeCAD', purpose: 'Create accurate 2D engineering drawings, 3D assemblies, tolerance checks, and structural plans' },
  { pattern: /matlab|simulink|ltspice|kicad|arduino|esp32/i, name: 'KiCad / LTspice / Arduino IDE', purpose: 'Simulate electronic circuits, design PCB schematics, and program embedded microcontrollers' },

  // Software, Data, Cloud, Cybersecurity
  { pattern: /power\s*bi|dax/i, name: 'Microsoft Power BI', purpose: 'Connect tables via Power Query, model Star Schemas, write DAX KPIs, and build interactive dashboards' },
  { pattern: /sql|postgres|mysql|sqlite/i, name: 'PostgreSQL / SQLite', purpose: 'Store structured relational data and run multi-table JOIN, GROUP BY, and CTE queries' },
  { pattern: /python|pandas|numpy|matplotlib|colab|jupyter|pytest/i, name: 'Python (VS Code / Google Colab / Pandas)', purpose: 'Write modular scripts, automate workflows, clean large datasets, and run automated unit tests' },
  { pattern: /react|typescript|javascript|html|css|tailwind|vite/i, name: 'HTML5, CSS3, TypeScript & React (VS Code)', purpose: 'Build accessible semantic web layouts, typed state logic, and responsive UI components' },
  { pattern: /chrome\s*devtools|lighthouse|axe/i, name: 'Chrome DevTools & Lighthouse', purpose: 'Inspect responsive mobile layouts, debug network calls, and audit accessibility & speed' },
  { pattern: /git|github/i, name: 'Git & GitHub', purpose: 'Track code history safely with branches, Pull Requests, and clean public portfolio READMEs' },
  { pattern: /wireshark|linux|wazuh|splunk|siem|burp|portswigger/i, name: 'Wireshark, Linux CLI & PortSwigger Labs', purpose: 'Inspect network packets, search server logs, and practice defensive OWASP vulnerability fixes legally' },
  { pattern: /docker|aws|terraform|ci\/cd/i, name: 'Docker & Cloud Console Free Tier', purpose: 'Package reproducible environments, configure IAM least-privilege roles, and automate builds' }
];

function inferToolsWithPurpose(node: RoadmapSkillNode, pathway: CareerPathwayDefinition): ToolWithPurpose[] {
  if (node.toolsWithPurpose && node.toolsWithPurpose.length > 0) {
    return node.toolsWithPurpose;
  }

  const combinedText = [
    node.title,
    node.aboutSkill,
    node.whereUsedInRealWork,
    ...(node.whatToLearn || []),
    ...(node.practicalActivity?.steps || []),
    ...(node.freeResources || []).map((r) => `${r.title} ${r.provider}`),
    ...(pathway.jobRequirements?.softwareAndTools || []).slice(0, 3)
  ].join(' ');

  const matched: ToolWithPurpose[] = [];
  const seen = new Set<string>();

  for (const rule of DOMAIN_TOOL_PURPOSES) {
    if (rule.pattern.test(combinedText) && !seen.has(rule.name)) {
      matched.push({ name: rule.name, purpose: rule.purpose });
      seen.add(rule.name);
      if (matched.length >= 3) break;
    }
  }

  if (matched.length === 0) {
    // Derive cleanly from node resources & pathway tools without guessing tech tools
    const fallbackTools = pathway.jobRequirements?.softwareAndTools?.slice(0, 2) || [];
    for (const toolName of fallbackTools) {
      matched.push({
        name: toolName,
        purpose: `Primary practical workspace tool used in ${pathway.title} for ${node.title.toLowerCase()}`
      });
    }
  }

  if (matched.length === 0 && node.freeResources.length > 0) {
    const res = node.freeResources[0];
    matched.push({
      name: `${res.provider} Reference`,
      purpose: `Consult ${res.title} for structured concepts and verified practice examples`
    });
  }

  return matched;
}

function buildCheckUnderstandingPrompts(node: RoadmapSkillNode, pathway: CareerPathwayDefinition): string[] {
  if (node.checkUnderstandingPrompts && node.checkUnderstandingPrompts.length > 0) {
    return node.checkUnderstandingPrompts;
  }

  const prompts: string[] = [];
  if (node.whatToLearn[0]) {
    prompts.push(`Can you explain "${node.whatToLearn[0]}" in simple everyday language without reading notes?`);
  }
  if (node.learningGuidance[0]?.keyConcepts && node.learningGuidance[0].keyConcepts.length > 0) {
    prompts.push(
      `Can you compare and apply ${node.learningGuidance[0].keyConcepts.slice(0, 2).join(' and ')} on a fresh realistic ${pathway.title} example?`
    );
  }
  prompts.push(
    `Did your completed "${node.practicalActivity.title}" cleanly achieve: ${node.practicalActivity.outcome}?`
  );
  return prompts;
}

export function buildDefaultWhatToStudy(pathway: CareerPathwayDefinition): WhatToStudyGuide {
  if (pathway.whatToStudy) return pathway.whatToStudy;

  const isMedical = pathway.categoryId === 'medical';
  const isEducation = pathway.categoryId === 'education';
  const isHigherEdTeacher =
    pathway.id === 'college-lecturer' ||
    pathway.id === 'assistant-professor' ||
    pathway.id === 'professor' ||
    pathway.id === 'academic-researcher';

  const required = [...(pathway.jobRequirements?.qualificationsNeeded || pathway.about.educationalQualifications)];
  const recommended = [...(pathway.about.educationalQualifications || [])];

  let optionalCerts = [
    `Focused domain portfolio projects and verified short courses aligned to ${pathway.title}`,
    `Cross-functional communication & tool fluency (${(pathway.jobRequirements?.softwareAndTools || []).slice(0, 3).join(', ')})`
  ];
  let practicalExp = [
    ...(pathway.jobRequirements?.waysToDemonstrateCompetency || []),
    'Internships, supervised practicums, or documented applied case studies'
  ];
  let regulatoryNote =
    pathway.educationSystemNote ||
    pathway.jobRequirements?.honestyNote ||
    'Admission, credential, and licensing rules differ by country and university. Verify exact eligibility directly with the relevant institution or national regulator in your country.';

  let nonQualificationWarning: string | undefined;

  if (isMedical) {
    optionalCerts = [
      'Supervised clinical observerships, first-aid/BLS certifications (through accredited centers), and medical case-presentation clubs',
      'Research poster or clinical audit participation during MBBS/UG postings'
    ];
    practicalExp = [
      'Mandatory 1-year Compulsory Rotating Medical Internship (CRMI) after MBBS coursework',
      '3-year supervised MD/MS/DNB postgraduate residency (and 3-year DM/MCh where super-specialization applies)'
    ];
    regulatoryNote =
      'In India, practicing medicine requires completing an NMC-recognized MBBS, 1-year CRMI internship, and valid NMC / State Medical Council registration (check NMC or your country’s medical regulator for local licensing rules).';
    nonQualificationWarning =
      'Important Notice: Completing a skills roadmap or educational activities on PathFinder AI does NOT qualify anyone to diagnose, prescribe, or practise medicine. Only accredited medical education, supervised clinical training, and statutory medical council registration grant clinical practice rights.';
  } else if (isEducation && !isHigherEdTeacher) {
    optionalCerts = [
      'Subject-specific pedagogy workshops, GeoGebra / PhET interactive teaching badges, or inclusive education modules',
      'Competency-based assessment & NEP experiential learning micro-courses (DIKSHA / NCERT)'
    ];
    practicalExp = [
      'Mandatory B.Ed / D.El.Ed supervised school teaching practicum and lesson observations',
      'Preparing 10–15 minute live demo lessons and peer tutoring logs'
    ];
    regulatoryNote =
      'School teacher eligibility (B.Ed / D.El.Ed, CTET / State TET) is governed by NCTE, state education boards, and school trusts in India (or local teaching boards in other countries). Always confirm latest official notifications.';
  } else if (isHigherEdTeacher) {
    optionalCerts = [
      'UGC-NET / CSIR-NET / State SET qualification and domain research methodology workshops',
      'Outcome-Based Education (OBE) curriculum design and academic publishing workshops'
    ];
    practicalExp = [
      'Teaching Assistantships, undergraduate seminar facilitation, and PG/Ph.D. dissertation guidance',
      'Peer-reviewed publications, conference posters, and curated academic teaching dossiers'
    ];
    regulatoryNote =
      'College Lecturer and Professor appointments in India follow UGC / AICTE norms (Master’s + NET/SET + Ph.D. criteria); verify exact recruitment rules with UGC or the hiring university in your country.';
  }

  return {
    requiredQualifications: required.slice(0, 3),
    recommendedStudy: recommended.slice(0, 3),
    optionalCertificatesAndSpecializations: optionalCerts,
    practicalExperienceAndTraining: practicalExp.slice(0, 3),
    countryAndLevelNotes: {
      intermediate:
        pathway.stages[0]?.educationAdaptation?.intermediate ||
        'Build strong core school concepts and try small guided foundational exercises early.',
      undergraduate:
        pathway.stages[1]?.educationAdaptation?.undergraduate ||
        'Combine your degree coursework with practical internships, labs, or real portfolio samples.',
      graduate:
        pathway.stages[2]?.educationAdaptation?.graduate ||
        'Target specialized credentials, real work samples, and clear role readiness.'
    },
    regulatoryVerificationNote: regulatoryNote,
    nonQualificationWarning
  };
}

export function enrichSkillNode(
  node: RoadmapSkillNode,
  pathway: CareerPathwayDefinition,
  nodeTitleMap: Map<string, string>
): RoadmapSkillNode {
  const prereqTitles = node.prerequisiteIds
    .map((id) => nodeTitleMap.get(id))
    .filter((t): t is string => Boolean(t));

  const whatYouShouldKnowFirst =
    node.whatYouShouldKnowFirst && node.whatYouShouldKnowFirst.length > 0
      ? node.whatYouShouldKnowFirst
      : prereqTitles.length > 0
      ? prereqTitles.map((t) => `Prior step: ${t}`)
      : [
          `Entry-friendly starting step in ${pathway.title} — comfortable reading ability and curiosity to practice step by step.`
        ];

  const toolsWithPurpose = inferToolsWithPurpose(node, pathway);

  const nextTitles = node.nextRecommendedIds
    .map((id) => nodeTitleMap.get(id))
    .filter((t): t is string => Boolean(t));

  const whatToLearnNext =
    node.whatToLearnNext ||
    (nextTitles.length > 0
      ? `Advance to: ${nextTitles.join(' or ')}`
      : `Apply this skill inside your ${pathway.title} portfolio project and review real role readiness.`);

  return {
    ...node,
    whatYouShouldKnowFirst,
    toolsWithPurpose,
    expectedResultProof: node.expectedResultProof || node.practicalActivity.outcome,
    checkUnderstandingPrompts: buildCheckUnderstandingPrompts(node, pathway),
    whatToLearnNext
  };
}

export function enrichCareerPathway(pathway: CareerPathwayDefinition): CareerPathwayDefinition {
  const baseMap = new Map(pathway.nodes.map((n) => [n.id, n.title]));
  const enrichedNodes = pathway.nodes.map((n) => enrichSkillNode(n, pathway, baseMap));
  return {
    ...pathway,
    whatToStudy: buildDefaultWhatToStudy(pathway),
    nodes: enrichedNodes
  };
}

export function resolveSpecializationAwarePathway(
  basePathway: CareerPathwayDefinition,
  specializationId?: string | null
): {
  pathway: CareerPathwayDefinition;
  activeSpecialization: CareerSpecializationOption | null;
} {
  const enrichedBase = enrichCareerPathway(basePathway);
  if (!specializationId || !enrichedBase.specializations || enrichedBase.specializations.length === 0) {
    return { pathway: enrichedBase, activeSpecialization: null };
  }

  const spec = enrichedBase.specializations.find((s) => s.id === specializationId) || null;
  if (!spec) {
    return { pathway: enrichedBase, activeSpecialization: null };
  }

  const overrideMap = new Map((spec.nodeOverrides || []).map((ov) => [ov.nodeId, ov]));
  let mergedNodes = enrichedBase.nodes.map((node) => {
    const ov = overrideMap.get(node.id);
    if (!ov) return node;
    return {
      ...node,
      title: ov.title ?? node.title,
      aboutSkill: ov.aboutSkill ?? node.aboutSkill,
      whyItMatters: ov.whyItMatters ?? node.whyItMatters,
      whatToLearn: ov.whatToLearn ?? node.whatToLearn,
      toolsWithPurpose: ov.toolsWithPurpose ?? node.toolsWithPurpose,
      practicalActivity: ov.practicalActivity ?? node.practicalActivity,
      expectedResultProof: ov.expectedResultProof ?? ov.expectedResultProof,
      checkUnderstandingPrompts: ov.checkUnderstandingPrompts ?? node.checkUnderstandingPrompts,
      whatToLearnNext: ov.whatToLearnNext ?? node.whatToLearnNext
    };
  });

  if (spec.extraNodes && spec.extraNodes.length > 0) {
    mergedNodes = [...mergedNodes, ...spec.extraNodes];
  }

  const updatedTitleMap = new Map(mergedNodes.map((n) => [n.id, n.title]));
  const finalNodes = mergedNodes.map((n) => enrichSkillNode(n, enrichedBase, updatedTitleMap));

  const baseStudy = enrichedBase.whatToStudy!;
  const updatedStudy: WhatToStudyGuide = {
    ...baseStudy,
    requiredQualifications:
      spec.studyFocus?.requiredQualifications && spec.studyFocus.requiredQualifications.length > 0
        ? spec.studyFocus.requiredQualifications
        : baseStudy.requiredQualifications,
    recommendedStudy: [
      ...(spec.studyFocus?.recommendedStudy || []),
      ...baseStudy.recommendedStudy
    ].slice(0, 4),
    optionalCertificatesAndSpecializations: [
      ...(spec.studyFocus?.optionalCertificatesAndSpecializations || []),
      ...baseStudy.optionalCertificatesAndSpecializations
    ].slice(0, 4),
    practicalExperienceAndTraining: [
      ...(spec.studyFocus?.practicalExperienceAndTraining || []),
      ...baseStudy.practicalExperienceAndTraining
    ].slice(0, 4),
    regulatoryVerificationNote: spec.studyFocus?.regulatoryNote || baseStudy.regulatoryVerificationNote
  };

  const updatedAbout = {
    ...enrichedBase.about,
    dailyResponsibilities: spec.additionalResponsibilities
      ? [...spec.additionalResponsibilities, ...enrichedBase.about.dailyResponsibilities].slice(0, 5)
      : enrichedBase.about.dailyResponsibilities
  };

  return {
    pathway: {
      ...enrichedBase,
      about: updatedAbout,
      whatToStudy: updatedStudy,
      nodes: finalNodes
    },
    activeSpecialization: spec
  };
}

export function getPathwayStorageKey(careerId: string, specializationId?: string | null): string {
  return specializationId ? `${careerId}::${specializationId}` : careerId;
}
