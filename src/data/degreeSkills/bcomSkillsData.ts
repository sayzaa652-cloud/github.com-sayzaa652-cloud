import { DegreeCourseCatalog, deriveYearsFromSemesters } from './shared';
import { BCOM_SEMESTERS_1_TO_3 } from './bcomSkillsPart1';
import { BCOM_SEMESTERS_4_TO_6 } from './bcomSkillsPart2';

const BCOM_SEMESTERS = [...BCOM_SEMESTERS_1_TO_3, ...BCOM_SEMESTERS_4_TO_6];

export const BCOM_CATALOG: DegreeCourseCatalog = {
  degree: 'bcom',
  degreeLabel: 'B.Com (Commerce, Accounting & Financial Analytics)',
  shortLabel: 'B.Com',
  totalSemesters: 6,
  semesters: BCOM_SEMESTERS,
  years: deriveYearsFromSemesters(BCOM_SEMESTERS, [
    '1st Year (Sem 1–2): Accounting Masterclass, Practical Excel, AI Tools & Reporting',
    '2nd Year (Sem 3–4): Tally Prime, GST/TDS, Power BI, Tableau & Audit Papers',
    '3rd Year (Sem 5–6): Cash Flow Modeling, Cloud ERP, Capstone Books & Fintech Recon'
  ])
};
