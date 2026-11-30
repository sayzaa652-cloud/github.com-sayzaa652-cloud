import { SubjectCurriculumData } from './mpcLearningHubData';
import { TELANGANA_CLASS_11_SUBJECTS, TELANGANA_CLASS_12_SUBJECTS } from './telanganaSyllabusData';
import { CBSE_CLASS_11_SUBJECTS, CBSE_CLASS_12_SUBJECTS } from './cbseSyllabusData';

function cloneSubjectsForBoard(
  sourceSubjects: SubjectCurriculumData[],
  idPrefix: string,
  boardTagLabel: string,
  sourceSearchKeyword: string,
  targetSearchKeyword: string,
  subjectOverrides?: Record<string, { subjectTitle?: string; shortLabel?: string; description?: string }>
): SubjectCurriculumData[] {
  return sourceSubjects.map((subj) => {
    const ov = subjectOverrides?.[subj.subjectId] || {};
    const nextTitle = ov.subjectTitle || subj.subjectTitle;
    const nextDesc =
      ov.description ||
      subj.description
        .replace(/Telangana Board Intermediate/gi, boardTagLabel)
        .replace(/TGBIE/gi, boardTagLabel)
        .replace(/CBSE Class XII \(2026–27\) NCERT/gi, boardTagLabel)
        .replace(/CBSE Class XI \(2026–27\) NCERT/gi, boardTagLabel)
        .replace(/CBSE Class XII/gi, boardTagLabel)
        .replace(/CBSE Class XI/gi, boardTagLabel);

    return {
      ...subj,
      subjectId: `${idPrefix}_${subj.subjectId}`,
      subjectTitle: nextTitle,
      shortLabel: ov.shortLabel || subj.shortLabel,
      description: nextDesc,
      chapters: subj.chapters.map((ch) => ({
        ...ch,
        introSimpleEnglish: ch.introSimpleEnglish
          .replace(new RegExp(sourceSearchKeyword, 'gi'), targetSearchKeyword)
          .replace(/Telangana Board \(TGBIE\)/gi, targetSearchKeyword),
        learningResources: ch.learningResources.map((res, rIdx) => ({
          ...res,
          id: `${idPrefix}_${subj.subjectId}_ch${ch.chapterNumber}_res${rIdx}`,
          title: res.title
            .replace(/Telangana Board \(TGBIE\)/gi, targetSearchKeyword)
            .replace(/Telangana Intermediate/gi, targetSearchKeyword)
            .replace(/CBSE Class 11 \(2026–27\)/gi, targetSearchKeyword)
            .replace(/CBSE Class 12 \(2026–27\)/gi, targetSearchKeyword),
          topicName: (res.topicName || ch.chapterName)
            .replace(/TGBIE/gi, boardTagLabel)
            .replace(/CBSE/gi, boardTagLabel),
          searchQueryUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(
            `${ch.chapterName} ${nextTitle} ${targetSearchKeyword}`
          )}&sp=EgIQAQ%253D%253D`,
          sourceName: boardTagLabel,
          description: res.description
            .replace(/Telangana Board \(TGBIE\)/gi, targetSearchKeyword)
            .replace(/Telangana Board/gi, targetSearchKeyword)
            .replace(/CBSE Class 11 \(2026–27\)/gi, targetSearchKeyword)
            .replace(/CBSE Class 12 \(2026–27\)/gi, targetSearchKeyword)
        }))
      }))
    };
  });
}

// ============================================================================
// ANDHRA PRADESH BIEAP — INTERMEDIATE 1ST YEAR (CLASS 11) & 2ND YEAR (CLASS 12)
// Aligned directly to BIEAP Telugu Akademi / SCERT AP Intermediate Curriculum
// ============================================================================
export const AP_CLASS_11_SUBJECTS: SubjectCurriculumData[] = cloneSubjectsForBoard(
  TELANGANA_CLASS_11_SUBJECTS,
  'ap11',
  'Andhra Pradesh Board (BIEAP)',
  'Telangana',
  'AP Intermediate (BIEAP) Class 11'
);

export const AP_CLASS_12_SUBJECTS: SubjectCurriculumData[] = cloneSubjectsForBoard(
  TELANGANA_CLASS_12_SUBJECTS,
  'ap12',
  'Andhra Pradesh Board (BIEAP)',
  'Telangana',
  'AP Intermediate (BIEAP) Class 12',
  {
    economics_2: {
      description:
        'Andhra Pradesh BIEAP Intermediate 2nd Year Economics covering Economic Growth, Indian & Andhra Pradesh Economy Sectors, Agriculture, Industry, Public Finance, and International Trade.'
    },
    history_2: {
      description:
        'Andhra Pradesh BIEAP Intermediate 2nd Year History covering Indian National Movement, Gandhian Era, Modern Andhra & Deccan History, Integration of Princely States, and Contemporary India.'
    }
  }
);

// ============================================================================
// CISCE (ISC) — CLASS XI & CLASS XII
// Aligned directly to ISC Class XI-XII Electives (860 Maths, 861 Physics, 862 Chem,
// 863 Biology, 858 Accountancy, 857 Commerce, 856 Economics, 851 History, 852 Pol Sci)
// ============================================================================
export const CISCE_CLASS_11_SUBJECTS: SubjectCurriculumData[] = cloneSubjectsForBoard(
  CBSE_CLASS_11_SUBJECTS,
  'isc11',
  'CISCE (ISC Class XI)',
  'CBSE Class 11',
  'ISC Class 11 (CISCE)',
  {
    cbse_11_math: {
      subjectTitle: 'Mathematics (ISC 860)',
      shortLabel: 'Maths (860)',
      description: 'CISCE ISC Class XI Mathematics covering Sets, Relations & Functions, Trigonometry, Complex Numbers, Calculus Limits, Coordinate Geometry, Statistics & Probability.'
    },
    cbse_11_physics: {
      subjectTitle: 'Physics (ISC 861)',
      shortLabel: 'Physics (861)',
      description: 'CISCE ISC Class XI Physics covering Units & Measurements, Kinematics, Laws of Motion, Work & Energy, Gravitation, Thermodynamics, Oscillations & Waves.'
    },
    cbse_11_chemistry: {
      subjectTitle: 'Chemistry (ISC 862)',
      shortLabel: 'Chemistry (862)',
      description: 'CISCE ISC Class XI Chemistry covering Atomic Structure, Chemical Bonding, Thermodynamics, Equilibrium, Redox Reactions & Organic Chemistry Principles.'
    },
    cbse_11_biology: {
      subjectTitle: 'Biology (ISC 863)',
      shortLabel: 'Biology (863)',
      description: 'CISCE ISC Class XI Biology covering Diversity of Living Organisms, Structural Organisation, Cell Biology, Plant Physiology & Human Physiology.'
    },
    cbse_11_accountancy: {
      subjectTitle: 'Accountancy (ISC 858)',
      shortLabel: 'Accountancy (858)',
      description: 'CISCE ISC Class XI Accountancy covering Accounting Principles, Journal, Ledger, Trial Balance, BRS, Depreciation, Bills of Exchange & Final Accounts.'
    },
    cbse_11_business_studies: {
      subjectTitle: 'Commerce (ISC 857)',
      shortLabel: 'Commerce (857)',
      description: 'CISCE ISC Class XI Commerce covering Nature & Purpose of Business, Forms of Organisations, Joint Stock Companies, Cooperative Societies, E-Business & Social Responsibility.'
    },
    cbse_11_economics: {
      subjectTitle: 'Economics (ISC 856)',
      shortLabel: 'Economics (856)',
      description: 'CISCE ISC Class XI Economics covering Microeconomic Fundamentals, Consumer Equilibrium, Demand & Supply, Indian Economic Development & Statistical Tools.'
    },
    cbse_11_history: {
      subjectTitle: 'History (ISC 851)',
      shortLabel: 'History (851)',
      description: 'CISCE ISC Class XI History covering Growth of Nationalism, Modern Indian & World Historical Transformations.'
    },
    cbse_11_political_science: {
      subjectTitle: 'Political Science (ISC 852)',
      shortLabel: 'Pol. Science (852)',
      description: 'CISCE ISC Class XI Political Science covering Political Theory, State, Sovereignty, Rights, Indian Constitution & Democratic Institutions.'
    }
  }
);

export const CISCE_CLASS_12_SUBJECTS: SubjectCurriculumData[] = cloneSubjectsForBoard(
  CBSE_CLASS_12_SUBJECTS,
  'isc12',
  'CISCE (ISC Class XII)',
  'CBSE Class 12',
  'ISC Class 12 (CISCE)',
  {
    cbse_12_math: {
      subjectTitle: 'Mathematics (ISC 860)',
      shortLabel: 'Maths (860)',
      description: 'CISCE ISC Class XII Mathematics covering Relations & Functions, Inverse Trigonometry, Matrices & Determinants, Differential & Integral Calculus, Vectors, 3D & Probability.'
    },
    cbse_12_physics: {
      subjectTitle: 'Physics (ISC 861)',
      shortLabel: 'Physics (861)',
      description: 'CISCE ISC Class XII Physics covering Electrostatics, Current Electricity, Magnetism, Electromagnetic Induction, Alternating Current, Optics, Modern Physics & Semiconductors.'
    },
    cbse_12_chemistry: {
      subjectTitle: 'Chemistry (ISC 862)',
      shortLabel: 'Chemistry (862)',
      description: 'CISCE ISC Class XII Chemistry covering Solutions, Electrochemistry, Chemical Kinetics, d/f-Block, Coordination Compounds, Organic Chemistry & Biomolecules.'
    },
    cbse_12_biology: {
      subjectTitle: 'Biology (ISC 863)',
      shortLabel: 'Biology (863)',
      description: 'CISCE ISC Class XII Biology covering Reproduction, Genetics & Molecular Inheritance, Evolution, Human Health, Biotechnology & Ecology.'
    },
    cbse_12_accountancy: {
      subjectTitle: 'Accountancy (ISC 858)',
      shortLabel: 'Accountancy (858)',
      description: 'CISCE ISC Class XII Accountancy covering Partnership Accounts, Joint Stock Company Shares & Debentures, Financial Statement Analysis, Ratio Analysis & Cash Flow.'
    },
    cbse_12_business_studies: {
      subjectTitle: 'Commerce (ISC 857)',
      shortLabel: 'Commerce (857)',
      description: 'CISCE ISC Class XII Commerce covering Business Environment, Financing, Banking & Digital Payments, Management Principles, Marketing & Consumer Protection.'
    },
    cbse_12_economics: {
      subjectTitle: 'Economics (ISC 856)',
      shortLabel: 'Economics (856)',
      description: 'CISCE ISC Class XII Economics covering Microeconomic Demand & Market Equilibrium, National Income Accounting, Money & Banking, Government Budget & Balance of Payments.'
    },
    cbse_12_history: {
      subjectTitle: 'History (ISC 851)',
      shortLabel: 'History (851)',
      description: 'CISCE ISC Class XII History covering Indian Independence Movement, Partition & Post-Independence Consolidation, and Contemporary World History.'
    },
    cbse_12_political_science: {
      subjectTitle: 'Political Science (ISC 852)',
      shortLabel: 'Pol. Science (852)',
      description: 'CISCE ISC Class XII Political Science covering Forms of Government, Indian Executive, Parliament, Supreme Court, Federalism, Local Self-Government & Challenges to Democracy.'
    }
  }
);
