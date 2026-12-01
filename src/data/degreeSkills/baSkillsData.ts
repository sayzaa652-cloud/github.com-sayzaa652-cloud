import { DegreeCourseCatalog, deriveYearsFromSemesters } from './shared';
import { BA_SEMESTERS_1_TO_3 } from './baSkillsPart1';
import { BA_SEMESTERS_4_TO_6 } from './baSkillsPart2';

const BA_SEMESTERS = [...BA_SEMESTERS_1_TO_3, ...BA_SEMESTERS_4_TO_6];

export const BA_CATALOG: DegreeCourseCatalog = {
  degree: 'ba',
  degreeLabel: 'BA (Humanities, Social Sciences, Policy & Media)',
  shortLabel: 'BA',
  totalSemesters: 6,
  branchSelectorLabel: 'BA Specialization / Track',
  branchesOrSpecializations: [
    { id: 'general', label: 'General Humanities', description: 'Balanced research, policy, writing & digital skills' },
    { id: 'economics', label: 'Economics & Policy', description: 'Adds applied econometrics, macro indicators & fiscal data' },
    { id: 'journalism', label: 'Journalism & Mass Comm', description: 'Emphasizes investigative data journalism & media law' },
    { id: 'pol_sci', label: 'Political Science & Policy', description: 'Focuses on legislative drafting, public budgets & governance' },
    { id: 'sociology', label: 'Sociology & Social Work', description: 'Highlights mixed-methods, FGDs, NGOs & community impact' },
    { id: 'psychology', label: 'Optional: Psychology', description: 'Opt-in track unlocking psychometrics, experiments & counseling ethics' }
  ],
  semesters: BA_SEMESTERS,
  years: deriveYearsFromSemesters(BA_SEMESTERS, [
    '1st Year (Sem 1–2): Digital Literacy, AI Research, Writing, Evidence & Quantitative Reasoning',
    '2nd Year (Sem 3–4): Statistics, Survey Design, SPSS, Mixed-Methods, Grants & Budgets',
    '3rd Year (Sem 5–6): Qualitative Coding, Digital Media/SEO, Dissertation & Capstone Portfolio'
  ])
};
