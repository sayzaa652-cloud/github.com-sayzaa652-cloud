import {
  SalaryInsight,
  SalaryAmountRange,
  SalaryLocationCountry,
  IndustryProject
} from '../types';
import { ALL_HANDS_ON_PROJECTS } from './projects';

/**
 * ============================================================================
 * EDITABLE SALARY DATA CONFIGURATION
 * ============================================================================
 * How to update figures later:
 * 1. Edit `indiaAnnualGrossCTC` (min / max in full INR, e.g. 850000 = ₹8.5L CTC/yr)
 *    or `usAnnualGrossUSD` (min / max in full USD/yr) for any role stage below.
 * 2. Monthly INR equivalents are calculated automatically from `indiaAnnualGrossCTC / 12`
 *    and labeled as approximate gross equivalents (not take-home pay).
 * 3. When verified survey data is added, set `isIllustrativeEstimate: false` and
 *    fill in `source` (e.g. "Naukri / AmbitionBox / BLS") and `lastUpdated` (e.g. "Nov 2026").
 * ============================================================================
 */

export const SALARY_LOCATIONS: Array<{
  id: SalaryLocationCountry;
  label: string;
  shortLabel: string;
  currencyCode: 'INR' | 'USD';
  payTypeLabel: string;
}> = [
  {
    id: 'IN',
    label: 'India (INR — Approx. Annual Gross CTC)',
    shortLabel: 'India (INR)',
    currencyCode: 'INR',
    payTypeLabel: 'Approx. annual gross salary / CTC (not take-home pay)'
  },
  {
    id: 'US',
    label: 'United States (USD — Approx. Annual Gross Base)',
    shortLabel: 'United States (USD)',
    currencyCode: 'USD',
    payTypeLabel: 'Approx. annual gross base salary (US market only; differs by state & employer)'
  }
];

export const SALARY_DISCLAIMER_BANNER = {
  badge: 'Indicative estimate — not guaranteed',
  title: 'How to read these salary benchmarks',
  body:
    'Figures below are illustrative estimates for student career planning—not guaranteed starting pay or verified official survey figures. Actual compensation varies significantly by country, city, employer type (startup, MNC, hospital, PSU, or private firm), qualifications, skills, and market conditions.'
};

export function formatINRAnnualRange(range: SalaryAmountRange): string {
  const fmt = new Intl.NumberFormat('en-IN');
  const minText = `₹${fmt.format(range.min)}`;
  if (range.max === null) {
    return `${minText}+ / yr`;
  }
  const maxText = `₹${fmt.format(range.max)}`;
  return `${minText} – ${maxText}${range.isPlus ? '+' : ''} / yr`;
}

export function formatINRMonthlyApproxRange(range: SalaryAmountRange): string {
  const fmt = new Intl.NumberFormat('en-IN');
  const roundToHundred = (annual: number) => Math.round(annual / 12 / 100) * 100;
  const minMonthly = roundToHundred(range.min);
  if (range.max === null) {
    return `Approx. ₹${fmt.format(minMonthly)}+ / mo gross equivalent`;
  }
  const maxMonthly = roundToHundred(range.max);
  return `Approx. ₹${fmt.format(minMonthly)} – ₹${fmt.format(maxMonthly)}${range.isPlus ? '+' : ''} / mo gross equivalent`;
}

export function formatUSDAnnualRange(range: SalaryAmountRange): string {
  const fmt = new Intl.NumberFormat('en-US');
  const minText = `$${fmt.format(range.min)}`;
  if (range.max === null) {
    return `${minText}+ / yr`;
  }
  const maxText = `$${fmt.format(range.max)}`;
  return `${minText} – ${maxText}${range.isPlus ? '+' : ''} / yr`;
}

const DEFAULT_PAY_VARIATION_NOTE =
  'Actual pay varies by location (tier-1 metro vs. smaller cities), employer type, credentials, and demonstrated skills.';

export const SALARY_INSIGHTS_DATA: SalaryInsight[] = [
  // 1. TECHNOLOGY, AI & CLOUD COMPUTING (Separated)
  {
    id: 'ai_ml_engineer',
    streamId: 'tech_ai',
    careerPathway: 'Technology, AI & Cloud Computing',
    roleTitle: 'AI / Machine Learning Engineer',
    industry: 'Technology, AI & Cloud Computing',
    qualificationAndTrainingNote:
      'Usually requires a degree in CS, IT, Data Science, Math, or strong portfolio projects in Python, statistics, and deployed ML models.',
    stages: [
      {
        stageKey: 'entry',
        stageLabel: 'Entry-level after required qualification',
        typicalExperience: '0–2 years post-degree',
        qualificationAndSkills:
          'B.Tech / B.Sc CS / BCA + Python, Linear Algebra, SQL, scikit-learn / PyTorch, deployed ML/LLM projects',
        indiaAnnualGrossCTC: { min: 650000, max: 1200000 },
        usAnnualGrossUSD: { min: 95000, max: 130000 }
      },
      {
        stageKey: 'mid',
        stageLabel: 'Mid-career',
        typicalExperience: '3–6 years in ML production',
        qualificationAndSkills:
          'Model fine-tuning, MLOps pipelines, RAG/LLM evaluation, cloud ML deployment, latency & cost optimization',
        indiaAnnualGrossCTC: { min: 1500000, max: 3000000 },
        usAnnualGrossUSD: { min: 140000, max: 185000 }
      },
      {
        stageKey: 'senior',
        stageLabel: 'Senior / Lead',
        typicalExperience: '7+ years leading AI systems',
        qualificationAndSkills:
          'End-to-end AI system design, research-to-production leadership, multi-team mentoring, model safety & governance',
        indiaAnnualGrossCTC: { min: 3400000, max: 6500000, isPlus: true },
        usAnnualGrossUSD: { min: 185000, max: 260000, isPlus: true }
      }
    ],
    topHiringSectors: ['AI Product Companies', 'Cloud & SaaS Platforms', 'FinTech & Banking', 'Healthcare Tech'],
    aiImpactProjection:
      'Strong demand for engineers who can evaluate, fine-tune, and reliably deploy AI models into real user workflows.',
    payVariationNote: DEFAULT_PAY_VARIATION_NOTE,
    isIllustrativeEstimate: true
  },
  {
    id: 'software_architect',
    streamId: 'tech_ai',
    careerPathway: 'Technology, AI & Cloud Computing',
    roleTitle: 'Software Architect',
    industry: 'Technology, AI & Cloud Computing',
    qualificationAndTrainingNote:
      'Software Architect is rarely a fresh-graduate title—students begin as Software Engineers after graduation and progress into architecture after mastering large-scale backend and cloud systems.',
    stages: [
      {
        stageKey: 'entry',
        stageLabel: 'Entry-level after required qualification',
        typicalExperience: '0–2 years (Foundation: Software / Systems Engineer)',
        qualificationAndSkills:
          'B.Tech / BE / MCA or equivalent skills; Data Structures, APIs, relational/NoSQL databases, Git, cloud basics',
        indiaAnnualGrossCTC: { min: 550000, max: 1100000 },
        usAnnualGrossUSD: { min: 85000, max: 120000 }
      },
      {
        stageKey: 'mid',
        stageLabel: 'Mid-career',
        typicalExperience: '4–7 years (Module / Solution Designer)',
        qualificationAndSkills:
          'Microservices, caching, distributed queues, cloud security (AWS/GCP/Azure), system reliability & scalability',
        indiaAnnualGrossCTC: { min: 1800000, max: 3200000 },
        usAnnualGrossUSD: { min: 145000, max: 190000 }
      },
      {
        stageKey: 'senior',
        stageLabel: 'Senior / Lead',
        typicalExperience: '8+ years (Principal / Enterprise Architect)',
        qualificationAndSkills:
          'Cross-platform technical strategy, high-availability architecture, cost & compliance trade-offs, engineering leadership',
        indiaAnnualGrossCTC: { min: 3600000, max: 7000000, isPlus: true },
        usAnnualGrossUSD: { min: 190000, max: 265000, isPlus: true }
      }
    ],
    topHiringSectors: ['Enterprise SaaS', 'Global Capability Centers (GCCs)', 'FinTech & Payments', 'Cloud Consulting'],
    aiImpactProjection:
      'As AI speeds up routine coding, architects who design secure, scalable, and maintainable systems remain highly valued.',
    payVariationNote: DEFAULT_PAY_VARIATION_NOTE,
    isIllustrativeEstimate: true
  },

  // 2. HEALTHCARE, HOSPITALS & CLINICAL MEDICINE (Separated)
  {
    id: 'general_physician',
    streamId: 'health_med',
    careerPathway: 'Healthcare, Hospitals & Clinical Medicine',
    roleTitle: 'Doctor / General Physician (MBBS)',
    industry: 'Healthcare, Hospitals & Clinical Medicine',
    qualificationAndTrainingNote:
      'Experience alone does not determine pay: requires completing 5.5 years of MBBS (including 1-year compulsory clinical internship) and NMC/State Medical Council registration. Pay differs sharply across government service, private hospitals, and independent clinics.',
    stages: [
      {
        stageKey: 'entry',
        stageLabel: 'Entry-level after required qualification',
        typicalExperience: '0–2 years post-MBBS internship (Junior Resident / Medical Officer)',
        qualificationAndSkills:
          'MBBS degree, completed 1-year rotating internship, NMC registration, primary diagnosis & emergency stabilization',
        indiaAnnualGrossCTC: { min: 650000, max: 1100000 },
        usAnnualGrossUSD: { min: 65000, max: 85000 },
        usUnavailableReason: undefined
      },
      {
        stageKey: 'mid',
        stageLabel: 'Mid-career',
        typicalExperience: '3–7 years post-MBBS practice',
        qualificationAndSkills:
          'Independent outpatient care, ward management, chronic disease treatment, clinical fellowships or hospital admin skills',
        indiaAnnualGrossCTC: { min: 1100000, max: 2000000 },
        usAnnualGrossUSD: { min: 190000, max: 250000 }
      },
      {
        stageKey: 'senior',
        stageLabel: 'Senior / Lead',
        typicalExperience: '8+ years clinical / medical leadership',
        qualificationAndSkills:
          'Senior Medical Officer / Clinic Director, patient trust, multi-department coordination, preventive healthcare leadership',
        indiaAnnualGrossCTC: { min: 2000000, max: 3800000, isPlus: true },
        usAnnualGrossUSD: { min: 240000, max: 320000, isPlus: true }
      }
    ],
    topHiringSectors: ['Government & Teaching Hospitals', 'Multi-Specialty Hospitals', 'Primary Health Clinics', 'Telemedicine Platforms'],
    aiImpactProjection:
      'AI triage and diagnostic aids support doctors with faster record review, while clinical judgment stays with the licensed physician.',
    payVariationNote:
      'In the US, entry pay reflects medical residency (after USMLE/MD matching), whereas post-residency attending physicians earn substantially more. In India, government pay scales, metro corporate hospitals, and rural/urban clinic setups vary widely.',
    isIllustrativeEstimate: true
  },
  {
    id: 'surgeon_specialist',
    streamId: 'health_med',
    careerPathway: 'Healthcare, Hospitals & Clinical Medicine',
    roleTitle: 'Surgeon & Medical Specialist (MD / MS / DNB)',
    industry: 'Healthcare, Hospitals & Clinical Medicine',
    qualificationAndTrainingNote:
      'Requires MBBS (5.5 yrs) + NEET-PG + 3 years of MD/MS/DNB residency training (and optional 3-year MCh/DM super-specialty). Compensation depends heavily on specialization, procedural/surgical volume, hospital tier, and city.',
    stages: [
      {
        stageKey: 'entry',
        stageLabel: 'Entry-level after required qualification',
        typicalExperience: '0–2 years post-MD/MS/DNB (Senior Resident / Associate Consultant)',
        qualificationAndSkills:
          'MBBS + MD/MS/DNB postgraduate specialty degree, supervised surgical/specialty procedures, specialty registration',
        indiaAnnualGrossCTC: { min: 1200000, max: 2200000 },
        usAnnualGrossUSD: { min: 240000, max: 330000 }
      },
      {
        stageKey: 'mid',
        stageLabel: 'Mid-career',
        typicalExperience: '3–7 years post-PG (Consultant / Optional DM or MCh)',
        qualificationAndSkills:
          'Independent specialist consultations or surgeries, super-specialty fellowship/MCh/DM, complication management',
        indiaAnnualGrossCTC: { min: 2400000, max: 4800000 },
        usAnnualGrossUSD: { min: 320000, max: 450000 }
      },
      {
        stageKey: 'senior',
        stageLabel: 'Senior / Lead',
        typicalExperience: '8+ years post-specialization (Senior Consultant / HOD)',
        qualificationAndSkills:
          'Complex high-risk surgical/specialty cases, department leadership, clinical research, mentoring PG residents',
        indiaAnnualGrossCTC: { min: 5000000, max: 10000000, isPlus: true },
        usAnnualGrossUSD: { min: 400000, max: 600000, isPlus: true }
      }
    ],
    topHiringSectors: ['Tertiary Specialty Hospitals', 'Surgical Centers', 'Medical Colleges', 'Private Specialty Practice'],
    aiImpactProjection:
      'Robotic-assisted surgery and AI imaging enhance precision, increasing demand for specialists trained in modern surgical tech.',
    payVariationNote:
      'Actual earnings vary strongly by medical specialty (e.g., cardiology/orthopedics/radiology vs. non-procedural fields), fee-for-service volume, and hospital tier.',
    isIllustrativeEstimate: true
  },

  // 3. BIOTECHNOLOGY, GENETICS & MEDICINE DISCOVERY (Separated)
  {
    id: 'bioinformatics_specialist',
    streamId: 'bio_pharma',
    careerPathway: 'Biotechnology, Genetics & Medicine Discovery',
    roleTitle: 'Bioinformatics Specialist',
    industry: 'Biotechnology, Genetics & Medicine Discovery',
    qualificationAndTrainingNote:
      'Combines life sciences with coding and statistics—usually B.Tech/M.Sc in Bioinformatics, Biotechnology, or Computational Biology.',
    stages: [
      {
        stageKey: 'entry',
        stageLabel: 'Entry-level after required qualification',
        typicalExperience: '0–2 years post-degree',
        qualificationAndSkills:
          'B.Tech/M.Sc in Bioinformatics or Biotech; Python/R, Linux CLI, FASTQ/VCF sequence analysis, biological databases',
        indiaAnnualGrossCTC: { min: 450000, max: 850000 },
        usAnnualGrossUSD: { min: 75000, max: 105000 }
      },
      {
        stageKey: 'mid',
        stageLabel: 'Mid-career',
        typicalExperience: '3–6 years in genomics / biotech',
        qualificationAndSkills:
          'NGS pipelines, RNA-seq/proteomics workflows, statistical modeling, cloud genomics & reproducible pipelines',
        indiaAnnualGrossCTC: { min: 1000000, max: 2000000 },
        usAnnualGrossUSD: { min: 105000, max: 145000 }
      },
      {
        stageKey: 'senior',
        stageLabel: 'Senior / Lead',
        typicalExperience: '7+ years (Principal Bioinformatician)',
        qualificationAndSkills:
          'PhD/extensive R&D track record, AI-driven target discovery, multi-omics architecture, leading computational teams',
        indiaAnnualGrossCTC: { min: 2200000, max: 4200000, isPlus: true },
        usAnnualGrossUSD: { min: 145000, max: 200000, isPlus: true }
      }
    ],
    topHiringSectors: ['Genomics & Diagnostics Labs', 'Biotech Startups', 'Pharma R&D Centers', 'Agricultural Genomics'],
    aiImpactProjection:
      'AI protein-folding and genomic analysis tools make combined biology + Python/data skills increasingly valuable.',
    payVariationNote: DEFAULT_PAY_VARIATION_NOTE,
    isIllustrativeEstimate: true
  },
  {
    id: 'pharma_research_scientist',
    streamId: 'bio_pharma',
    careerPathway: 'Biotechnology, Genetics & Medicine Discovery',
    roleTitle: 'Pharmaceutical Research Scientist',
    industry: 'Biotechnology, Genetics & Medicine Discovery',
    qualificationAndTrainingNote:
      'Usually requires M.Pharm, M.Sc (Chemistry/Biochemistry/Pharmacology), or PhD for senior drug-discovery roles, plus GLP/GMP regulatory knowledge.',
    stages: [
      {
        stageKey: 'entry',
        stageLabel: 'Entry-level after required qualification',
        typicalExperience: '0–2 years post-M.Pharm / M.Sc',
        qualificationAndSkills:
          'B.Pharm/M.Pharm or M.Sc; wet-lab assays, HPLC/spectroscopy, formulation basics, GLP documentation',
        indiaAnnualGrossCTC: { min: 400000, max: 750000 },
        usAnnualGrossUSD: { min: 70000, max: 98000 }
      },
      {
        stageKey: 'mid',
        stageLabel: 'Mid-career',
        typicalExperience: '3–7 years in R&D / Formulation',
        qualificationAndSkills:
          'Drug formulation optimization, assay validation, regulatory dossiers (CDSCO/FDA), cross-functional trial support',
        indiaAnnualGrossCTC: { min: 900000, max: 1800000 },
        usAnnualGrossUSD: { min: 100000, max: 140000 }
      },
      {
        stageKey: 'senior',
        stageLabel: 'Senior / Lead',
        typicalExperience: '8+ years (Principal Scientist / R&D Lead)',
        qualificationAndSkills:
          'PhD or deep R&D leadership, clinical pipeline strategy, patents, regulatory submissions & lab team management',
        indiaAnnualGrossCTC: { min: 2000000, max: 4000000, isPlus: true },
        usAnnualGrossUSD: { min: 140000, max: 195000, isPlus: true }
      }
    ],
    topHiringSectors: ['Pharmaceutical R&D', 'Vaccine & Biologics Labs', 'Contract Research Orgs (CROs)', 'Clinical Trials'],
    aiImpactProjection:
      'AI molecule screening accelerates early testing, increasing demand for lab scientists who validate safety and efficacy.',
    payVariationNote: DEFAULT_PAY_VARIATION_NOTE,
    isIllustrativeEstimate: true
  },

  // 4. BANKING, CORPORATE FINANCE & INVESTMENT MANAGEMENT (Separated)
  {
    id: 'chartered_accountant',
    streamId: 'finance_commerce',
    careerPathway: 'Banking, Corporate Finance & Investment Management',
    roleTitle: 'Chartered Accountant (CA)',
    industry: 'Banking, Corporate Finance & Investment Management',
    qualificationAndTrainingNote:
      'Requires clearing ICAI CA Foundation, Intermediate, and Final exams plus 3 years (or current ICAI-stipulated) mandatory Articleship training before ICAI membership.',
    stages: [
      {
        stageKey: 'entry',
        stageLabel: 'Entry-level after required qualification',
        typicalExperience: '0–2 years post-CA Final qualification',
        qualificationAndSkills:
          'Qualified CA (ICAI member), statutory audit, Ind AS/IFRS accounting, GST & direct tax compliance, Excel/ERP',
        indiaAnnualGrossCTC: { min: 800000, max: 1300000 },
        usAnnualGrossUSD: { min: 70000, max: 95000 }
      },
      {
        stageKey: 'mid',
        stageLabel: 'Mid-career',
        typicalExperience: '3–6 years post-qualification (Manager / Controller)',
        qualificationAndSkills:
          'Corporate financial reporting, M&A tax structuring, FP&A, internal controls, cross-border compliance',
        indiaAnnualGrossCTC: { min: 1600000, max: 3000000 },
        usAnnualGrossUSD: { min: 105000, max: 150000 }
      },
      {
        stageKey: 'senior',
        stageLabel: 'Senior / Lead',
        typicalExperience: '7+ years (Partner / VP Finance / CFO track)',
        qualificationAndSkills:
          'Board-level financial strategy, audit/tax practice leadership, treasury & capital allocation, risk governance',
        indiaAnnualGrossCTC: { min: 3500000, max: 7500000, isPlus: true },
        usAnnualGrossUSD: { min: 160000, max: 250000, isPlus: true }
      }
    ],
    topHiringSectors: ['Big 4 & Audit Firms', 'Corporate Finance Teams', 'Banks & NBFCs', 'Independent Advisory Practice'],
    aiImpactProjection:
      'Automation handles routine bookkeeping, shifting CA value toward tax strategy, assurance, and strategic business advisory.',
    payVariationNote:
      'In the US, the comparable credential is CPA rather than CA. Actual pay depends on rank/attempts, Big 4 vs. corporate vs. independent practice, and city.',
    isIllustrativeEstimate: true
  },
  {
    id: 'investment_banker',
    streamId: 'finance_commerce',
    careerPathway: 'Banking, Corporate Finance & Investment Management',
    roleTitle: 'Investment Banker',
    industry: 'Banking, Corporate Finance & Investment Management',
    qualificationAndTrainingNote:
      'Typically entered via top-tier Finance/Commerce degrees, CA, CFA, or an MBA in Finance. Variable annual bonuses can form a large share of total CTC/pay.',
    stages: [
      {
        stageKey: 'entry',
        stageLabel: 'Entry-level after required qualification',
        typicalExperience: '0–2 years (Analyst — post-UG / CA / MBA)',
        qualificationAndSkills:
          'B.Com/Economics/Engineering + MBA/CA/CFA prep; DCF & LBO modeling, valuation comps, pitch decks, financial statements',
        indiaAnnualGrossCTC: { min: 1000000, max: 2200000 },
        usAnnualGrossUSD: { min: 110000, max: 160000 }
      },
      {
        stageKey: 'mid',
        stageLabel: 'Mid-career',
        typicalExperience: '3–6 years (Associate / Vice President)',
        qualificationAndSkills:
          'Deal execution (M&A, IPOs, debt advisory), client negotiation, complex capital structuring, team supervision',
        indiaAnnualGrossCTC: { min: 2500000, max: 5500000 },
        usAnnualGrossUSD: { min: 180000, max: 300000 }
      },
      {
        stageKey: 'senior',
        stageLabel: 'Senior / Lead',
        typicalExperience: '7+ years (Director / Managing Director)',
        qualificationAndSkills:
          'Deal origination, C-suite & institutional investor relationships, transaction structuring, revenue generation',
        indiaAnnualGrossCTC: { min: 6000000, max: 12000000, isPlus: true },
        usAnnualGrossUSD: { min: 320000, max: 550000, isPlus: true }
      }
    ],
    topHiringSectors: ['Global Investment Banks', 'Boutique M&A Advisory', 'Private Equity & VC', 'Corporate Development'],
    aiImpactProjection:
      'AI accelerates due diligence and data rooms, placing higher emphasis on deal judgment and client relationships.',
    payVariationNote:
      'Investment banking compensation includes significant performance bonuses tied to deal flow and varies greatly between bulge-bracket banks and boutique firms.',
    isIllustrativeEstimate: true
  },
  {
    id: 'financial_analyst',
    streamId: 'finance_commerce',
    careerPathway: 'Banking, Corporate Finance & Investment Management',
    roleTitle: 'Financial Analyst',
    industry: 'Banking, Corporate Finance & Investment Management',
    qualificationAndTrainingNote:
      'Accessible after B.Com, BBA, Economics, or B.Tech with strong Excel, accounting, and data skills; certifications like CFA or NISM add credibility.',
    stages: [
      {
        stageKey: 'entry',
        stageLabel: 'Entry-level after required qualification',
        typicalExperience: '0–2 years post-graduation',
        qualificationAndSkills:
          'B.Com/BBA/Economics; Excel modeling, Power BI/Tableau, SQL basics, financial ratio & variance analysis',
        indiaAnnualGrossCTC: { min: 450000, max: 900000 },
        usAnnualGrossUSD: { min: 65000, max: 90000 }
      },
      {
        stageKey: 'mid',
        stageLabel: 'Mid-career',
        typicalExperience: '3–6 years (Senior Analyst / FP&A Manager)',
        qualificationAndSkills:
          'CFA/MBA helpful; budgeting, forecasting, sector equity research, Python/SQL automation, stakeholder reporting',
        indiaAnnualGrossCTC: { min: 1000000, max: 2000000 },
        usAnnualGrossUSD: { min: 95000, max: 135000 }
      },
      {
        stageKey: 'senior',
        stageLabel: 'Senior / Lead',
        typicalExperience: '7+ years (Lead Portfolio / Finance Manager)',
        qualificationAndSkills:
          'Capital allocation strategy, risk frameworks, executive forecasting, leading analyst teams',
        indiaAnnualGrossCTC: { min: 2200000, max: 4500000, isPlus: true },
        usAnnualGrossUSD: { min: 140000, max: 200000, isPlus: true }
      }
    ],
    topHiringSectors: ['Corporate FP&A', 'Asset & Wealth Management', 'Credit Rating Agencies', 'FinTech & Analytics'],
    aiImpactProjection:
      'Analysts who pair financial intuition with Python, BI tools, and AI forecasting stand out quickly.',
    payVariationNote: DEFAULT_PAY_VARIATION_NOTE,
    isIllustrativeEstimate: true
  },

  // 5. LAW, PUBLIC ADMINISTRATION & POLICY ADVISORY (Separated)
  {
    id: 'corporate_lawyer',
    streamId: 'civil_law',
    careerPathway: 'Law, Public Administration & Policy Advisory',
    roleTitle: 'Corporate Lawyer',
    industry: 'Law, Public Administration & Policy Advisory',
    qualificationAndTrainingNote:
      'Requires an integrated 5-year BA/BBA LLB or 3-year LLB degree, passing the All India Bar Examination (AIBE), and State Bar Council enrollment (or JD + State Bar exam in the US).',
    stages: [
      {
        stageKey: 'entry',
        stageLabel: 'Entry-level after required qualification',
        typicalExperience: '0–2 years post-LLB & Bar enrollment (Associate)',
        qualificationAndSkills:
          'LLB + Bar Council enrollment; contract drafting, legal research, due diligence, Companies Act & commercial law',
        indiaAnnualGrossCTC: { min: 600000, max: 1400000 },
        usAnnualGrossUSD: { min: 95000, max: 165000 }
      },
      {
        stageKey: 'mid',
        stageLabel: 'Mid-career',
        typicalExperience: '3–7 years (Senior Associate / Legal Counsel)',
        qualificationAndSkills:
          'M&A agreements, commercial negotiation, regulatory compliance, cross-border transactions or commercial disputes',
        indiaAnnualGrossCTC: { min: 1600000, max: 3200000 },
        usAnnualGrossUSD: { min: 165000, max: 260000 }
      },
      {
        stageKey: 'senior',
        stageLabel: 'Senior / Lead',
        typicalExperience: '8+ years (Partner / General Counsel)',
        qualificationAndSkills:
          'Client advisory & deal leadership, corporate governance, high-stakes dispute strategy, team/practice management',
        indiaAnnualGrossCTC: { min: 3800000, max: 8500000, isPlus: true },
        usAnnualGrossUSD: { min: 260000, max: 450000, isPlus: true }
      }
    ],
    topHiringSectors: ['Tier-1 & Boutique Law Firms', 'In-House Corporate Legal', 'Banks & FinTechs', 'Arbitration Centers'],
    aiImpactProjection:
      'AI speeds up contract review and precedent search, freeing corporate lawyers for complex negotiation and strategy.',
    payVariationNote:
      'Pay differs widely between tier-1 corporate law firms, in-house corporate teams, and smaller litigation or boutique chambers.',
    isIllustrativeEstimate: true
  },
  {
    id: 'cyber_law_advisor',
    streamId: 'civil_law',
    careerPathway: 'Law, Public Administration & Policy Advisory',
    roleTitle: 'Cyber Law & Tech Policy Advisor',
    industry: 'Law, Public Administration & Policy Advisory',
    qualificationAndTrainingNote:
      'Typically builds on an LLB or Public Policy / Tech-Law specialization with knowledge of data privacy laws (such as India’s DPDP Act, IT Act, GDPR) and AI governance.',
    stages: [
      {
        stageKey: 'entry',
        stageLabel: 'Entry-level after required qualification',
        typicalExperience: '0–2 years post-LLB / Tech Policy degree',
        qualificationAndSkills:
          'LLB or Master’s in Public Policy; IT Act, DPDP/GDPR privacy compliance, IP & software licensing basics',
        indiaAnnualGrossCTC: { min: 550000, max: 1050000 },
        usAnnualGrossUSD: { min: 80000, max: 115000 }
      },
      {
        stageKey: 'mid',
        stageLabel: 'Mid-career',
        typicalExperience: '3–6 years (Privacy / Tech Policy Specialist)',
        qualificationAndSkills:
          'CIPP/privacy certifications helpful; AI risk governance, breach response compliance, SaaS/cloud contract policy',
        indiaAnnualGrossCTC: { min: 1300000, max: 2500000 },
        usAnnualGrossUSD: { min: 120000, max: 170000 }
      },
      {
        stageKey: 'senior',
        stageLabel: 'Senior / Lead',
        typicalExperience: '7+ years (Head of Tech Policy / DPO / Lead Counsel)',
        qualificationAndSkills:
          'Global regulatory strategy, government/regulator engagement, enterprise AI & cybersecurity governance',
        indiaAnnualGrossCTC: { min: 2800000, max: 5500000, isPlus: true },
        usAnnualGrossUSD: { min: 175000, max: 250000, isPlus: true }
      }
    ],
    topHiringSectors: ['Technology & SaaS Firms', 'Cybersecurity Consultancies', 'Policy Think Tanks', 'Regulatory Advisory'],
    aiImpactProjection:
      'Rapid AI adoption creates growing demand for advisors who bridge technology systems, privacy laws, and AI safety.',
    payVariationNote: DEFAULT_PAY_VARIATION_NOTE,
    isIllustrativeEstimate: true
  },
  {
    id: 'civil_services_officer',
    streamId: 'civil_law',
    careerPathway: 'Law, Public Administration & Policy Advisory',
    roleTitle: 'Civil Services Officer (IAS / IPS / Allied)',
    industry: 'Law, Public Administration & Policy Advisory',
    qualificationAndTrainingNote:
      'Requires any recognized bachelor’s degree plus clearing the 3-stage UPSC Civil Services Examination (Prelims, Mains, Interview) and academy training. Compensation is set by Government Pay Commission levels plus official allowances (housing, transport, etc.), not corporate negotiation.',
    stages: [
      {
        stageKey: 'entry',
        stageLabel: 'Entry-level after required qualification',
        typicalExperience: '0–4 years post-UPSC selection (Junior Time Scale — Pay Level 10)',
        qualificationAndSkills:
          'Bachelor’s degree + UPSC CSE selection + LBSNAA/academy training; public administration, law & governance, field operations',
        indiaAnnualGrossCTC: { min: 950000, max: 1300000 },
        usUnavailableReason: 'India-specific public service pathway; no direct US equivalent.'
      },
      {
        stageKey: 'mid',
        stageLabel: 'Mid-career',
        typicalExperience: '5–13 years service (Senior Time / Selection Grade)',
        qualificationAndSkills:
          'District/department administration, public finance management, policy execution, crisis & disaster coordination',
        indiaAnnualGrossCTC: { min: 1500000, max: 2300000 },
        usUnavailableReason: 'India-specific public service pathway; no direct US equivalent.'
      },
      {
        stageKey: 'senior',
        stageLabel: 'Senior / Lead',
        typicalExperience: '14+ years service (Senior Administrative Grade & above)',
        qualificationAndSkills:
          'State/central ministry policymaking, large-scale public program leadership, inter-departmental governance',
        indiaAnnualGrossCTC: { min: 2500000, max: 3500000, isPlus: true },
        usUnavailableReason: 'India-specific public service pathway; no direct US equivalent.'
      }
    ],
    topHiringSectors: ['District & State Administration', 'Central Ministries', 'Public Sector Undertakings', 'Regulatory Bodies'],
    aiImpactProjection:
      'Digital governance, e-procurement, and data-backed public delivery make tech literacy valuable for public administrators.',
    payVariationNote:
      'Gross cash estimates exclude non-cash government perks (such as official accommodation or transport) that vary by posting and grade.',
    isIllustrativeEstimate: true
  },

  // 6. AUTOMOTIVE, MANUFACTURING & AEROSPACE (Separated)
  {
    id: 'mechanical_ev_engineer',
    streamId: 'core_engineering',
    careerPathway: 'Automotive, Manufacturing & Aerospace',
    roleTitle: 'Mechanical & Electric Vehicle (EV) Design Engineer',
    industry: 'Automotive, Manufacturing & Aerospace',
    qualificationAndTrainingNote:
      'Usually requires B.Tech/BE in Mechanical, Automotive, or Electrical/EV Engineering with hands-on CAD/CAE and thermal/powertrain modeling.',
    stages: [
      {
        stageKey: 'entry',
        stageLabel: 'Entry-level after required qualification',
        typicalExperience: '0–2 years post-B.Tech / BE',
        qualificationAndSkills:
          'Mechanical/EV degree; SolidWorks/CATIA CAD, FEA/ANSYS basics, battery thermal/structural fundamentals, GD&T',
        indiaAnnualGrossCTC: { min: 450000, max: 850000 },
        usAnnualGrossUSD: { min: 75000, max: 100000 }
      },
      {
        stageKey: 'mid',
        stageLabel: 'Mid-career',
        typicalExperience: '3–6 years in product / EV R&D',
        qualificationAndSkills:
          'EV powertrain & BMS integration, DFMEA, prototype testing, thermal simulation, supplier manufacturability',
        indiaAnnualGrossCTC: { min: 1000000, max: 2000000 },
        usAnnualGrossUSD: { min: 100000, max: 140000 }
      },
      {
        stageKey: 'senior',
        stageLabel: 'Senior / Lead',
        typicalExperience: '7+ years (Lead Vehicle / Systems Engineer)',
        qualificationAndSkills:
          'Full vehicle platform architecture, safety & homologation compliance, R&D team leadership, cost-weight optimization',
        indiaAnnualGrossCTC: { min: 2200000, max: 4500000, isPlus: true },
        usAnnualGrossUSD: { min: 140000, max: 195000, isPlus: true }
      }
    ],
    topHiringSectors: ['Electric Vehicle OEMs', 'Auto R&D Centers', 'Aerospace & Defense', 'Clean Energy Hardware'],
    aiImpactProjection:
      'AI-assisted generative design and digital-twin simulations increase demand for engineers who bridge CAD hardware with EV systems.',
    payVariationNote: DEFAULT_PAY_VARIATION_NOTE,
    isIllustrativeEstimate: true
  },
  {
    id: 'robotics_automation_engineer',
    streamId: 'core_engineering',
    careerPathway: 'Automotive, Manufacturing & Aerospace',
    roleTitle: 'Robotics & Automation Engineer',
    industry: 'Automotive, Manufacturing & Aerospace',
    qualificationAndTrainingNote:
      'Combines Mechatronics, Mechanical, ECE, or CS engineering with embedded systems, control theory, ROS, and computer vision.',
    stages: [
      {
        stageKey: 'entry',
        stageLabel: 'Entry-level after required qualification',
        typicalExperience: '0–2 years post-degree',
        qualificationAndSkills:
          'B.Tech in Mechatronics/ECE/Mech/CS; C++/Python, ROS2 basics, PLC/microcontrollers, kinematics & sensors',
        indiaAnnualGrossCTC: { min: 500000, max: 950000 },
        usAnnualGrossUSD: { min: 82000, max: 112000 }
      },
      {
        stageKey: 'mid',
        stageLabel: 'Mid-career',
        typicalExperience: '3–6 years in robotics / factory automation',
        qualificationAndSkills:
          'SLAM/navigation, computer vision (OpenCV), motion control, industrial PLC/SCADA integration, safety standards',
        indiaAnnualGrossCTC: { min: 1200000, max: 2400000 },
        usAnnualGrossUSD: { min: 115000, max: 155000 }
      },
      {
        stageKey: 'senior',
        stageLabel: 'Senior / Lead',
        typicalExperience: '7+ years (Principal Robotics / Automation Lead)',
        qualificationAndSkills:
          'Autonomous fleet architecture, hardware-software co-design, plant-wide automation strategy, team leadership',
        indiaAnnualGrossCTC: { min: 2600000, max: 5200000, isPlus: true },
        usAnnualGrossUSD: { min: 155000, max: 220000, isPlus: true }
      }
    ],
    topHiringSectors: ['Warehouse & Logistics Robotics', 'Smart Manufacturing', 'Autonomous Mobility', 'Aerospace Automation'],
    aiImpactProjection:
      'Embodied AI and vision-guided robots are expanding demand for engineers skilled in sensors, control systems, and Python/C++.',
    payVariationNote: DEFAULT_PAY_VARIATION_NOTE,
    isIllustrativeEstimate: true
  }
];

export const INDUSTRY_PROJECTS_DATA: IndustryProject[] = ALL_HANDS_ON_PROJECTS;

export const CROSS_DISCIPLINARY_MAP = [
  {
    pair: 'Life Sciences + Artificial Intelligence',
    title: 'Computational Biology & Smart Healthcare',
    description: 'Using AI to discover new medicines, understand human genetics, and guide surgical tools in hospitals.',
    keySkills: ['Biology Data Tools', 'Python & AI Basics', 'Genetics Information', 'Healthcare Ethics'],
    careerTitles: ['Bioinformatics Specialist', 'AI Drug Discovery Researcher', 'Digital Health Consultant']
  },
  {
    pair: 'Commerce / Economics + Computer Science',
    title: 'Quantitative Finance & Smart FinTech',
    description: 'Modern banking and investing using automated trading, secure online contracts, and fast digital credit checks.',
    keySkills: ['Financial Math', 'Python & Coding', 'Trend Analysis', 'Risk Management'],
    careerTitles: ['Quantitative Analyst', 'FinTech Specialist', 'Financial Risk Manager']
  },
  {
    pair: 'Mechanical / Electrical + Software & AI',
    title: 'Robotics & Smart Machine Engineering',
    description: 'Building smart machines like self-driving cars, warehouse robots, and factory automation systems.',
    keySkills: ['Robotics Software', 'Computer Vision (Cameras & Sensors)', 'Control Systems', 'Microcontrollers & Hardware'],
    careerTitles: ['Robotics Engineer', 'Self-Driving Vehicle Specialist', 'Automation Engineer']
  },
  {
    pair: 'Humanities / Law + Artificial Intelligence',
    title: 'AI Ethics, Technology Law & Policy',
    description: 'Guiding new technology laws, protecting online copyright, preventing AI bias, and building smart tools for lawyers.',
    keySkills: ['Constitutional Law', 'Tech & Privacy Regulations', 'Ethics in AI', 'Legal Software Tools'],
    careerTitles: ['AI Ethics Advisor', 'Tech Policy Specialist', 'Cyber Law Consultant']
  }
];
