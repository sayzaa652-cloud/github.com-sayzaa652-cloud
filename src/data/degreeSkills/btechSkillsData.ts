import { DegreeCourseCatalog, deriveYearsFromSemesters } from './shared';
import { BTECH_SEMESTERS_1_TO_3 } from './btechSkillsPart1';
import { BTECH_SEMESTERS_4_TO_6 } from './btechSkillsPart2';
import { BTECH_SEMESTERS_7_TO_8 } from './btechSkillsPart3';

const ALL_BTECH_SEMESTERS = [
  ...BTECH_SEMESTERS_1_TO_3,
  ...BTECH_SEMESTERS_4_TO_6,
  ...BTECH_SEMESTERS_7_TO_8
];

export const BTECH_CATALOG: DegreeCourseCatalog = {
  degree: 'btech',
  degreeLabel: 'B.Tech — Bachelor of Technology (All 8 Semesters)',
  shortLabel: 'B.Tech',
  totalSemesters: 8,
  branchSelectorLabel: 'Select B.Tech Branch Track',
  branchesOrSpecializations: [
    {
      id: 'cse',
      label: 'Computer Science (CSE)',
      description: 'Systems, Full-Stack, Cloud, DSA, Distributed Systems & Applied AI engineering.'
    },
    {
      id: 'it',
      label: 'Information Technology (IT)',
      description: 'Software Engineering, Web/Cloud Infrastructure, Security, Databases & Product Delivery.'
    },
    {
      id: 'ai_ds',
      label: 'AI & Data Science',
      description: 'Statistical ML, Feature Engineering, PyTorch/Transformers, MLOps, Fine-Tuning & Multimodal AI.'
    },
    {
      id: 'ece',
      label: 'Electronics & Comm (ECE)',
      description: 'Embedded C/FreeRTOS, Verilog RTL/ASIC, KiCad PCB, Power/BMS, Edge TinyML & EMC Bring-Up.'
    },
    {
      id: 'core_eng',
      label: 'Mechanical / Civil / EEE Core',
      description: 'CAD/GD&T, FEA/CFD Simulation, PLC/Mechatronics, IIoT Vibration, Digital Twins, LCA & Plant Ops.'
    }
  ],
  semesters: ALL_BTECH_SEMESTERS,
  years: deriveYearsFromSemesters(ALL_BTECH_SEMESTERS, [
    'Year 1 (Sem 1 & Sem 2)',
    'Year 2 (Sem 3 & Sem 4)',
    'Year 3 (Sem 5 & Sem 6)',
    'Year 4 (Sem 7 & Sem 8)'
  ])
};
