import { DegreeCourseCatalog, deriveYearsFromSemesters } from './shared';
import { BBA_SEMESTERS_1_TO_3 } from './bbaSkillsPart1';
import { BBA_SEMESTERS_4_TO_6 } from './bbaSkillsPart2';

const ALL_BBA_SEMESTERS = [...BBA_SEMESTERS_1_TO_3, ...BBA_SEMESTERS_4_TO_6];

export const BBA_CATALOG: DegreeCourseCatalog = {
  degree: 'bba',
  degreeLabel: 'BBA (Bachelor of Business Administration)',
  shortLabel: 'BBA',
  totalSemesters: 6,
  semesters: ALL_BBA_SEMESTERS,
  years: deriveYearsFromSemesters(ALL_BBA_SEMESTERS, [
    'Year 1 (Semesters 1 & 2): Business & Data Foundations',
    'Year 2 (Semesters 3 & 4): BI, Tally/GST & Analytics',
    'Year 3 (Semesters 5 & 6): Strategy, Modeling & Career Launch'
  ])
};
