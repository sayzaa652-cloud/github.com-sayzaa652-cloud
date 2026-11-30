import {
  CareerCategoryId,
  CareerPathwayDefinition,
  CareerSpecializationOption
} from '../../types/careerRoadmapTypes';

export interface CareerOverlayConfig {
  titleOverride?: string;
  categoryOverride?: {
    id: CareerCategoryId;
    label: string;
  };
  specializations?: CareerSpecializationOption[];
}

export const CAREER_OVERLAYS: Record<string, CareerOverlayConfig> = {
  'digital-marketing': {
    titleOverride: 'Digital Marketing Executive',
    categoryOverride: { id: 'marketing_media', label: 'Marketing, Writing & Media' },
    specializations: [
      {
        id: 'seo',
        title: 'SEO Specialist (Search Engine Optimization)',
        summary: 'Grow organic Google visibility through keyword research, on-page structure, technical crawl health, and search intent analysis.',
        focusAreas: ['Search intent keyword clustering', 'Technical crawlability & Core Web Vitals', 'Search Console CTR & ranking audits'],
        additionalResponsibilities: ['Run weekly Google Search Console query-drop audits and optimize title/meta click-through rates'],
        recommendedTools: [
          { name: 'Google Search Console', purpose: 'Monitor search impressions, clicks, indexing status, and page ranking shifts' },
          { name: 'Screaming Frog (Free tier) / Keyword Planner', purpose: 'Audit broken links, duplicate titles, and monthly search demand' }
        ],
        nodeOverrides: [
          {
            nodeId: 'dm-seo-content',
            title: 'Technical & On-Page SEO Audit Mastery',
            toolsWithPurpose: [
              { name: 'Google Search Console', purpose: 'Inspect search queries, indexing coverage, and mobile usability issues' },
              { name: 'Google Keyword Planner & SERP Checks', purpose: 'Validate search volume and informational vs commercial user intent' }
            ],
            practicalActivity: {
              title: 'Full 10-Point On-Page & Technical SEO Audit',
              steps: [
                'Pick a real educational blog or local business site and audit H1 hierarchy, title tags, meta descriptions, and internal links.',
                'Group 15 target keywords into informational vs transactional search intent clusters.'
              ],
              outcome: 'Prioritized SEO fix sheet with high-impact quick wins.'
            },
            expectedResultProof: 'Completed 10-point SEO audit spreadsheet with keyword intent map and rewritten meta tags.'
          }
        ]
      },
      {
        id: 'social-media',
        title: 'Social Media Marketing Specialist',
        summary: 'Plan community calendars, short-form visual hooks, creator collaborations, and engagement retention across Instagram, LinkedIn, and YouTube.',
        focusAreas: ['Platform-native content hooks', 'Community management & retention', 'Creator/reel storytelling'],
        additionalResponsibilities: ['Manage weekly editorial calendars and analyze saves/shares vs vanity impressions'],
        recommendedTools: [
          { name: 'Canva & CapCut', purpose: 'Design clean carousels, thumbnails, and short-form vertical video edits' },
          { name: 'Native Platform Insights', purpose: 'Track watch-time drop-off, saves, shares, and profile-visit conversion' }
        ],
        nodeOverrides: [
          {
            nodeId: 'dm-seo-content',
            title: 'Social Content Hooks, Carousels & Community Growth',
            toolsWithPurpose: [
              { name: 'Canva & Native Platform Insights', purpose: 'Produce consistent visual templates and evaluate saves/shares retention' }
            ],
            practicalActivity: {
              title: '14-Day Multi-Format Social Calendar',
              steps: [
                'Plan 6 posts mixing educational carousels, short reels, and community polls for a chosen student or D2C brand.',
                'Write 3-second opening hooks and clear non-spammy calls to action.'
              ],
              outcome: 'Complete 2-week content calendar with hook rationale and metric targets.'
            },
            expectedResultProof: 'Structured 14-day content plan + 2 sample carousel mockups.'
          }
        ]
      },
      {
        id: 'content-marketing',
        title: 'Content Marketing Strategist',
        summary: 'Attract and educate audiences using long-form guides, comparison articles, lead magnets, and newsletter nurture funnels.',
        focusAreas: ['Top/Mid/Bottom-of-funnel topic planning', 'Editorial distribution & repurposing', 'Email capture & nurture journeys'],
        nodeOverrides: [
          {
            nodeId: 'dm-storytelling',
            title: 'Content Funnel Mapping & Multi-Channel Repurposing',
            practicalActivity: {
              title: '1-to-4 Content Repurposing Blueprint',
              steps: [
                'Outline one pillar blog guide answering a real customer problem.',
                'Adapt it into a LinkedIn carousel, short video script, and 2-email welcome sequence.'
              ],
              outcome: 'Cohesive funnel brief connecting awareness content to reader action.'
            },
            expectedResultProof: 'Published pillar outline + 3 adapted channel assets.'
          }
        ]
      },
      {
        id: 'paid-campaigns',
        title: 'Paid Campaigns (Performance Marketing)',
        summary: 'Structure search & social ad sets, calculate CAC vs LTV, test creative variations, and optimize ROAS without wasting budget.',
        focusAreas: ['Google Search & Meta Ads structure', 'A/B creative & landing-page testing', 'ROAS, CPA, and budget pacing'],
        nodeOverrides: [
          {
            nodeId: 'dm-paid-crm',
            title: 'Paid Ad Architecture, Bidding & ROAS Optimization',
            toolsWithPurpose: [
              { name: 'Google Ads Skillshop & Meta Blueprint', purpose: 'Practice campaign hierarchy, negative keywords, and pixel conversion setup' },
              { name: 'Excel / Google Sheets Budget Tracker', purpose: 'Calculate CTR, CPC, CPA, and Break-even ROAS cleanly' }
            ],
            practicalActivity: {
              title: '₹25,000 Mock Ad Budget & Split-Test Plan',
              steps: [
                'Allocate a hypothetical ₹25,000 budget across Google Search and Meta retargeting.',
                'Calculate break-even CPA and define 2 A/B ad copy variants with hypothesis.'
              ],
              outcome: 'Structured performance campaign plan with financial guardrails.'
            },
            expectedResultProof: 'Campaign budget spreadsheet showing CTR, conversion rate, and break-even CPA math.'
          }
        ]
      },
      {
        id: 'marketing-analytics',
        title: 'Marketing Analytics & Attribution',
        summary: 'Connect GA4 events, UTM links, funnel cohorts, and channel ROI dashboards to show which campaigns actually generate revenue.',
        focusAreas: ['UTM taxonomy discipline', 'GA4 conversion & funnel analysis', 'Multi-channel ROI reporting'],
        nodeOverrides: [
          {
            nodeId: 'dm-analytics',
            title: 'GA4 Conversion Funnels, UTM Governance & Channel ROI',
            practicalActivity: {
              title: 'UTM Naming Standard & Funnel Drop-Off Audit',
              steps: [
                'Design a clean UTM convention sheet covering source, medium, and campaign.',
                'Compute stage-by-stage conversion drop-off from click -> landing page -> signup -> purchase.'
              ],
              outcome: 'Executive attribution brief identifying highest-ROI channels.'
            },
            expectedResultProof: 'Standardized UTM sheet + funnel conversion summary chart.'
          }
        ]
      }
    ]
  },

  'school-teacher': {
    specializations: [
      {
        id: 'mathematics',
        title: 'Mathematics Teacher (Classes 6–10)',
        summary: 'Teach algebra, geometry, mensuration, and data handling conceptually using visual models and step-by-step error diagnosis.',
        focusAreas: ['Visual geometry & algebra intuition', 'Diagnosing sign/procedural errors', 'Competency word problems'],
        additionalResponsibilities: ['Build visual GeoGebra proofs and scaffold multi-step word problems for diverse learners'],
        nodeOverrides: [
          {
            nodeId: 'school-teacher_n1',
            title: 'Conceptual Mathematics Clarity & Common Error Diagnosis',
            toolsWithPurpose: [
              { name: 'GeoGebra & NCERT Exemplar', purpose: 'Demonstrate geometric theorems and algebraic graphs dynamically' }
            ],
            practicalActivity: {
              title: 'Diagnose 3 Classic Class 8–10 Math Misconceptions',
              steps: [
                'Analyze common errors (e.g., (a+b)^2 = a^2+b^2 or fraction cross-addition).',
                'Create a visual area-model or number-line explanation fixing each mistake.'
              ],
              outcome: 'Visual remediation toolkit for middle/high school math.'
            },
            expectedResultProof: '3 visual math misconception cards + step-by-step practice sheet.'
          }
        ]
      },
      {
        id: 'science',
        title: 'Science Teacher (Physics, Chemistry & Biology)',
        summary: 'Connect scientific inquiry, safe lab demonstrations, PhET simulations, and everyday phenomena into memorable classes.',
        focusAreas: ['Predict-Observe-Explain (POE) demos', 'Safe lab procedure habits', 'Claim-Evidence-Reasoning writing'],
        additionalResponsibilities: ['Demonstrate phenomena safely using low-cost lab kits and PhET simulations'],
        nodeOverrides: [
          {
            nodeId: 'school-teacher_n3',
            title: 'Inquiry Labs, PhET Simulations & Science Assessments',
            toolsWithPurpose: [
              { name: 'PhET Interactive Simulations', purpose: 'Visualize circuits, chemical equations, optics, and cellular processes safely' }
            ],
            practicalActivity: {
              title: 'Predict-Observe-Explain (POE) Science Lesson',
              steps: [
                'Pick one Class 8–10 topic (e.g., Ohm’s Law, Acids/Bases, Photosynthesis).',
                'Design a safe classroom demo or PhET activity with prediction questions before revealing the result.'
              ],
              outcome: 'Active inquiry science lesson plan with lab safety notes.'
            },
            expectedResultProof: 'Complete POE science worksheet + safety checklist.'
          }
        ]
      },
      {
        id: 'english-languages',
        title: 'English & Languages Teacher',
        summary: 'Build reading comprehension, clear paragraph composition, speaking confidence, and grammar-in-context fluency.',
        focusAreas: ['Active reading & inference strategies', 'Structured writing scaffolds', 'Inclusive spoken-language practice'],
        nodeOverrides: [
          {
            nodeId: 'school-teacher_n2',
            title: 'Reading Comprehension, Writing Scaffolds & Speaking Practice',
            practicalActivity: {
              title: '40-Minute Active Reading & Writing Lesson Plan',
              steps: [
                'Pair a short narrative or informational passage with 3 inference questions (not just copy-paste recall).',
                'Include a 4-row rubric for clarity, vocabulary, and grammar.'
              ],
              outcome: 'Scaffolded language lesson plan with clear writing rubric.'
            },
            expectedResultProof: 'Annotated reading passage + 4-criteria writing rubric.'
          }
        ]
      },
      {
        id: 'social-studies',
        title: 'Social Studies Teacher (History, Civics & Geography)',
        summary: 'Teach primary-source analysis, constitutional literacy, map skills, and balanced civic discussions respectfully.',
        focusAreas: ['Primary source & map interpretation', 'Cause-and-effect timelines', 'Respectful civic debate moderation'],
        nodeOverrides: [
          {
            nodeId: 'school-teacher_n1',
            title: 'Source Analysis, Map Literacy & Civic Discussion Design',
            practicalActivity: {
              title: 'Primary-Source History/Civics Inquiry Sheet',
              steps: [
                'Select one historical excerpt, map, or constitutional article from NCERT.',
                'Write 4 source-analysis questions distinguishing facts, context, and perspectives.'
              ],
              outcome: 'Engaging inquiry worksheet moving beyond rote date memorization.'
            },
            expectedResultProof: 'Primary-source inquiry activity + marking guide.'
          }
        ]
      },
      {
        id: 'commerce',
        title: 'Commerce & Economics Teacher',
        summary: 'Connect accounting principles, business case studies, household/national economics, and spreadsheet literacy for secondary/senior classes.',
        focusAreas: ['Real-world business case teaching', 'Double-entry logic clarity', 'Data & graph interpretation'],
        nodeOverrides: [
          {
            nodeId: 'school-teacher_n1',
            title: 'Applied Commerce Concepts & Real-World Case Teaching',
            practicalActivity: {
              title: 'Local Shop Case Study for Accountancy / Economics',
              steps: [
                'Build a relatable 5-transaction neighborhood store scenario.',
                'Show students how demand/supply or debit/credit entries appear in real business decisions.'
              ],
              outcome: 'Student-friendly applied commerce lesson handout.'
            },
            expectedResultProof: '5-transaction commerce classroom case + solution key.'
          }
        ]
      }
    ]
  },

  'human-resources': {
    titleOverride: 'Human Resources (HR Specialist)',
    specializations: [
      {
        id: 'talent-acquisition',
        title: 'Talent Acquisition & Recruitment',
        summary: 'Partner with hiring managers, craft bias-free job descriptions, run structured interviews, and manage candidate experience.',
        focusAreas: ['Role intake & competency rubrics', 'Boolean sourcing & screening', 'Candidate pipeline & offer coordination'],
        nodeOverrides: [
          {
            nodeId: 'hr-lifecycle',
            title: 'Structured Recruitment, Sourcing & Candidate Evaluation',
            practicalActivity: {
              title: 'Role Intake Brief & 5-Criterion Interview Scorecard',
              steps: [
                'Draft a clear job description separating must-have skills from nice-to-have skills.',
                'Design 5 behavioral interview questions with a 1–5 scoring rubric.'
              ],
              outcome: 'Repeatable, fair recruitment toolkit.'
            },
            expectedResultProof: 'Complete job brief + structured behavioral interview scorecard.'
          }
        ]
      },
      {
        id: 'onboarding-hr-ops',
        title: 'Onboarding & HR Operations',
        summary: 'Run smooth Day-1 joiner checklists, policy documentation, attendance/payroll inputs, and compliant exit procedures.',
        focusAreas: ['30-60-90 day onboarding flows', 'Employee record accuracy & confidentiality', 'Leave, payroll & statutory compliance'],
        nodeOverrides: [
          {
            nodeId: 'hr-compliance',
            title: 'Onboarding Workflows, HRIS Hygiene & Statutory Payroll Ops',
            practicalActivity: {
              title: '30-60-90 Day New-Hire Onboarding Checklist',
              steps: [
                'Map pre-boarding document checks, Day-1 orientation, and Week-1 buddy touchpoints.',
                'Include PF/ESIC verification milestones and confidentiality safeguards.'
              ],
              outcome: 'Zero-gap employee onboarding SOP.'
            },
            expectedResultProof: 'Ready-to-use 30-60-90 onboarding checklist & SOP sheet.'
          }
        ]
      },
      {
        id: 'hr-business-partner',
        title: 'HR Business Partnering (HRBP) & Employee Relations',
        summary: 'Coach managers on performance reviews, team engagement, conflict resolution, and organizational culture.',
        focusAreas: ['Performance appraisal calibration', 'Manager coaching & feedback frameworks', 'Retention & grievance handling'],
        nodeOverrides: [
          {
            nodeId: 'hr-comm',
            title: 'Employee Relations, Performance Coaching & Retention Strategy',
            practicalActivity: {
              title: 'Constructive Performance Check-In & Retention Plan',
              steps: [
                'Draft a neutral, fact-based coaching script for an employee struggling with missed deadlines.',
                'Outline 3 root-cause retention actions based on exit-interview themes.'
              ],
              outcome: 'Balanced HRBP coaching & engagement brief.'
            },
            expectedResultProof: 'Written manager coaching guide + retention action matrix.'
          }
        ]
      },
      {
        id: 'people-analytics-ld',
        title: 'People Analytics & Learning & Development (L&D)',
        summary: 'Measure attrition, hiring funnel conversion, and training impact to guide workforce planning and upskilling.',
        focusAreas: ['Attrition & funnel cohort metrics', 'Training needs analysis (TNA)', 'Skill-gap dashboards'],
        nodeOverrides: [
          {
            nodeId: 'hr-analytics',
            title: 'People Analytics Dashboards & L&D Impact Measurement',
            practicalActivity: {
              title: 'Monthly Attrition & Training Impact Summary',
              steps: [
                'Compute monthly vs annualized attrition and time-to-fill across 3 departments in Excel.',
                'Propose one targeted L&D intervention backed by the data.'
              ],
              outcome: 'Clean people analytics summary slide/sheet.'
            },
            expectedResultProof: 'Excel attrition & funnel workbook + 3-bullet executive insight.'
          }
        ]
      }
    ]
  },

  'data-analytics': {
    titleOverride: 'Data Analyst',
    specializations: [
      {
        id: 'bi-sql-reporting',
        title: 'BI & SQL Reporting Analyst',
        summary: 'Design clean relational SQL views, Star Schema models, and executive Power BI / Tableau KPI dashboards.',
        focusAreas: ['Relational SQL views & CTEs', 'Star Schema & DAX measures', 'Executive KPI storytelling'],
        nodeOverrides: [
          {
            nodeId: 'da-powerbi',
            title: 'Star Schema Modeling, DAX Measures & Executive Dashboards',
            expectedResultProof: '2-page interactive Power BI dashboard with documented KPI formulas.'
          }
        ]
      },
      {
        id: 'product-growth-analytics',
        title: 'Product & Growth Data Analyst',
        summary: 'Analyze user activation funnels, retention cohorts, feature adoption, and A/B test experiment significance.',
        focusAreas: ['User activation & funnel metrics', 'Retention cohort tables', 'A/B hypothesis testing'],
        nodeOverrides: [
          {
            nodeId: 'da-stats',
            title: 'Cohort Retention, Funnel Drop-Off & A/B Experiment Testing',
            expectedResultProof: 'Retention cohort spreadsheet + A/B test recommendation memo.'
          }
        ]
      }
    ]
  },

  'accounting': {
    titleOverride: 'Accountant',
    specializations: [
      {
        id: 'corporate-gst-accounting',
        title: 'Corporate, Tally & GST Accounting',
        summary: 'Manage day-to-day TallyPrime ledgers, GSTR-2B vs purchase register reconciliation, TDS deductions, and monthly close.',
        focusAreas: ['TallyPrime vouchers & party ledgers', 'GSTR-2B ITC reconciliation', 'TDS & monthly close schedules']
      },
      {
        id: 'chartered-accountancy',
        title: 'Chartered Accountancy (CA) & Audit Track',
        summary: 'Align accounting mastery with ICAI CA Foundation/Intermediate/Final progression, Ind AS standards, and statutory audit rigor.',
        focusAreas: ['ICAI CA Articleship & Audit rigor', 'Ind AS financial reporting', 'Direct & Indirect Tax compliance']
      }
    ]
  },

  'business-analytics': {
    titleOverride: 'Business Analyst'
  },

  'cybersecurity': {
    titleOverride: 'Cybersecurity Analyst',
    specializations: [
      {
        id: 'soc-blue-team',
        title: 'SOC & Defensive Blue Team Analyst',
        summary: 'Monitor SIEM security logs, triage phishing/login alerts, verify false positives, and write crisp incident escalation reports.',
        focusAreas: ['SIEM log correlation & triage', 'Phishing & IAM alert analysis', 'Incident escalation reports']
      },
      {
        id: 'appsec-owasp',
        title: 'Application Security & Ethical Testing (OWASP)',
        summary: 'Test authorized lab apps for OWASP Top 10 flaws (SQLi, XSS, broken access control) and explain code-level fixes clearly.',
        focusAreas: ['OWASP Top 10 vulnerability mechanics', 'Authorized lab testing (PortSwigger)', 'Developer-friendly remediation advice']
      }
    ]
  },

  'marketing': { categoryOverride: { id: 'marketing_media', label: 'Marketing, Writing & Media' } },
  'digital-content': { categoryOverride: { id: 'marketing_media', label: 'Marketing, Writing & Media' } },
  'design': { titleOverride: 'Graphic & Brand Designer', categoryOverride: { id: 'fashion_creative', label: 'Fashion & Creative Design' } },
  'creative-industries': { categoryOverride: { id: 'fashion_creative', label: 'Fashion & Creative Design' } },
  'science': { categoryOverride: { id: 'engineering_law_science', label: 'Engineering, Science & Law' } },
  'research': { categoryOverride: { id: 'engineering_law_science', label: 'Engineering, Science & Law' } },
  'psychology': { categoryOverride: { id: 'engineering_law_science', label: 'Engineering, Science & Law' } },
  'humanities': { categoryOverride: { id: 'engineering_law_science', label: 'Engineering, Science & Law' } },
  'social-sciences': { categoryOverride: { id: 'engineering_law_science', label: 'Engineering, Science & Law' } },
  'operations': { categoryOverride: { id: 'commerce_business', label: 'Business, Commerce & HR' } }
};

export function applyCareerOverlay(pathway: CareerPathwayDefinition): CareerPathwayDefinition {
  const overlay = CAREER_OVERLAYS[pathway.id];
  if (!overlay) return pathway;
  return {
    ...pathway,
    title: overlay.titleOverride ?? pathway.title,
    categoryId: overlay.categoryOverride?.id ?? pathway.categoryId,
    categoryLabel: overlay.categoryOverride?.label ?? pathway.categoryLabel,
    specializations: overlay.specializations ?? pathway.specializations
  };
}
