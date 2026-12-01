import { DegreeCourseCatalog, deriveYearsFromSemesters } from './shared';
import { BCA_SEMESTERS_1_TO_3 } from './bcaSkillsPart1';
import { BCA_SEMESTERS_4_TO_6 } from './bcaSkillsPart2';

const BCA_SEMESTERS = [...BCA_SEMESTERS_1_TO_3, ...BCA_SEMESTERS_4_TO_6];

export const BCA_CATALOG: DegreeCourseCatalog = {
  degree: 'bca',
  degreeLabel: 'BCA (Bachelor of Computer Applications)',
  shortLabel: 'BCA',
  totalSemesters: 6,
  semesters: BCA_SEMESTERS,
  years: deriveYearsFromSemesters(BCA_SEMESTERS, [
    '1st Year (Sem 1–2): Python, C/C++ OOP, Web Core, Git, Linux & SQL Basics',
    '2nd Year (Sem 3–4): Advanced Python, DSA, React, Backend, ML & Testing',
    '3rd Year (Sem 5–6): GenAI/RAG, Security, Cloud, Docker CI & Full-Stack Capstone'
  ])
};
