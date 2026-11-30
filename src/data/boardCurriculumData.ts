import { SubjectCurriculumData } from './mpcLearningHubData';
import {
  TELANGANA_CLASS_11_SUBJECTS,
  TELANGANA_CLASS_12_SUBJECTS
} from './telanganaSyllabusData';
import { ConceptMindMapData, getMindMapForSubjectAndChapter } from './mathMindMapData';
import {
  BoardClassLevel,
  BoardClassCurriculum,
  BoardCurriculumConfig
} from './boardChapterBuilder';
import {
  CBSE_CLASS_11_SUBJECTS,
  CBSE_CLASS_12_SUBJECTS,
  CBSE_OFFICIAL_SOURCES
} from './cbseSyllabusData';
import {
  MH_CLASS_11_SUBJECTS,
  MH_CLASS_12_SUBJECTS,
  MH_OFFICIAL_SOURCES
} from './maharashtraSyllabusData';
import {
  TN_CLASS_11_SUBJECTS,
  TN_CLASS_12_SUBJECTS,
  TN_OFFICIAL_SOURCES
} from './tamilNaduSyllabusData';
import {
  KA_CLASS_11_SUBJECTS,
  KA_CLASS_12_SUBJECTS,
  KA_OFFICIAL_SOURCES
} from './karnatakaSyllabusData';
import {
  AP_CLASS_11_SUBJECTS,
  AP_CLASS_12_SUBJECTS,
  CISCE_CLASS_11_SUBJECTS,
  CISCE_CLASS_12_SUBJECTS
} from './apCisceSyllabusData';
import { buildRemainingBoardCurriculumMap } from './remainingStatesSyllabusData';

export type { BoardClassLevel, BoardClassCurriculum, BoardCurriculumConfig };

const REMAINING_BOARD_CURRICULUM_MAP = buildRemainingBoardCurriculumMap();

const TS_11_COUNT = TELANGANA_CLASS_11_SUBJECTS.reduce((sum, s) => sum + s.chapters.length, 0);
const TS_12_COUNT = TELANGANA_CLASS_12_SUBJECTS.reduce((sum, s) => sum + s.chapters.length, 0);

const CBSE_CLASS_11_COUNT = CBSE_CLASS_11_SUBJECTS.reduce((sum, s) => sum + s.chapters.length, 0);
const CBSE_CLASS_12_COUNT = CBSE_CLASS_12_SUBJECTS.reduce((sum, s) => sum + s.chapters.length, 0);
const MH_CLASS_11_COUNT = MH_CLASS_11_SUBJECTS.reduce((sum, s) => sum + s.chapters.length, 0);
const MH_CLASS_12_COUNT = MH_CLASS_12_SUBJECTS.reduce((sum, s) => sum + s.chapters.length, 0);
const TN_CLASS_11_COUNT = TN_CLASS_11_SUBJECTS.reduce((sum, s) => sum + s.chapters.length, 0);
const TN_CLASS_12_COUNT = TN_CLASS_12_SUBJECTS.reduce((sum, s) => sum + s.chapters.length, 0);
const KA_CLASS_11_COUNT = KA_CLASS_11_SUBJECTS.reduce((sum, s) => sum + s.chapters.length, 0);
const KA_CLASS_12_COUNT = KA_CLASS_12_SUBJECTS.reduce((sum, s) => sum + s.chapters.length, 0);
const AP_11_COUNT = AP_CLASS_11_SUBJECTS.reduce((sum, s) => sum + s.chapters.length, 0);
const AP_12_COUNT = AP_CLASS_12_SUBJECTS.reduce((sum, s) => sum + s.chapters.length, 0);
const CISCE_11_COUNT = CISCE_CLASS_11_SUBJECTS.reduce((sum, s) => sum + s.chapters.length, 0);
const CISCE_12_COUNT = CISCE_CLASS_12_SUBJECTS.reduce((sum, s) => sum + s.chapters.length, 0);

// Backward-compatible export aliases
export const CBSE_LEARNING_HUB_DATA: SubjectCurriculumData[] = CBSE_CLASS_11_SUBJECTS;
export const CISCE_LEARNING_HUB_DATA: SubjectCurriculumData[] = CISCE_CLASS_11_SUBJECTS;

export const BOARD_CURRICULUM_MAP: Record<string, BoardCurriculumConfig> = {
  'Telangana Board': {
    id: 'Telangana Board',
    label: 'Telangana Board (TGBIE)',
    shortName: 'Telangana Board (TGBIE)',
    classLabel: 'Intermediate 1st & 2nd Year (All Streams: MPC, BiPC, MBiPC, MEC, CEC, HEC)',
    badge: 'TGBIE Verified 2026–27',
    academicYear: '2026–27 TGBIE Curriculum',
    officialDocumentTitle: 'TGBIE Telangana Board Intermediate Syllabus & Textbooks (1st & 2nd Year)',
    sourceUrl: 'https://tgbie.cgg.gov.in/',
    hubTitle: 'Telangana Board Intermediate Learning Hub (TGBIE 2026–27)',
    hubSubtitle:
      'Verified directly from official TGBIE curriculum across MPC, BiPC, MBiPC, MEC, CEC, and HEC streams for both Intermediate 1st Year (Class 11) and 2nd Year (Class 12).',
    syllabusTabLabel: 'Telangana Intermediate Complete Syllabus',
    definitionLabel: 'Official TGBIE Textbook Definition',
    isAvailable: true,
    verificationNotes:
      'Verified against official TGBIE portal (https://tgbie.cgg.gov.in/) and official prescribed textbooks for Mathematics, Physics, Chemistry, Botany, Zoology, Economics, Commerce & Accountancy, Civics, and History across 1st and 2nd years.',
    subjects: TELANGANA_CLASS_11_SUBJECTS,
    classes: {
      'Class 11': {
        classLevel: 'Class 11',
        classDisplayName: 'Intermediate 1st Year (Class 11)',
        academicYear: '2026–27',
        officialDocumentTitle: 'TGBIE Intermediate 1st Year Curriculum (Maths 1A/1B, Physics, Chemistry, Botany, Zoology, Economics, Commerce, Civics, History)',
        sourceUrl: 'https://tgbie.cgg.gov.in/',
        verificationStatus: 'verified',
        isAvailable: true,
        verificationNotes:
          `Fully verified across 10 subjects (${TS_11_COUNT} Chapters total) covering MPC, BiPC, MBiPC, MEC, CEC, and HEC streams.`,
        hubTitle: 'Telangana Intermediate 1st Year Learning Hub',
        hubSubtitle:
          `Official TGBIE 1st Year syllabus (${TS_11_COUNT} Chapters across Science, Commerce & Humanities) with concept notes, visual mind maps, quizzes, and practice exercises.`,
        syllabusTabLabel: `Telangana 1st Year Syllabus (${TS_11_COUNT} Chapters)`,
        subjects: TELANGANA_CLASS_11_SUBJECTS
      },
      'Class 12': {
        classLevel: 'Class 12',
        classDisplayName: 'Intermediate 2nd Year (Class 12)',
        academicYear: '2026–27',
        officialDocumentTitle: 'TGBIE Intermediate 2nd Year Curriculum (Maths IIA/IIB, Physics, Chemistry, Botany, Zoology, Economics, Commerce, Civics, History)',
        sourceUrl: 'https://tgbie.cgg.gov.in/',
        verificationStatus: 'verified',
        isAvailable: true,
        verificationNotes:
          `Fully verified across 10 subjects (${TS_12_COUNT} Chapters total) covering MPC, BiPC, MBiPC, MEC, CEC, and HEC 2nd year streams.`,
        hubTitle: 'Telangana Intermediate 2nd Year Learning Hub',
        hubSubtitle:
          `Official TGBIE 2nd Year syllabus (${TS_12_COUNT} Chapters across Science, Commerce & Humanities) with concept notes, visual mind maps, quizzes, and practice exercises.`,
        syllabusTabLabel: `Telangana 2nd Year Syllabus (${TS_12_COUNT} Chapters)`,
        subjects: TELANGANA_CLASS_12_SUBJECTS
      }
    }
  },

  'CBSE': {
    id: 'CBSE',
    label: 'CBSE (NCERT)',
    shortName: 'CBSE Senior Secondary (NCERT 2026–27)',
    classLabel: 'Class 11 & 12 (Science, Commerce Electives & Humanities)',
    badge: 'Verified 2026–27',
    academicYear: '2026–27',
    officialDocumentTitle: 'CBSE Senior Secondary Curriculum 2026–27 (Science, Commerce & Humanities Electives)',
    sourceUrl: CBSE_OFFICIAL_SOURCES.curriculumIndex,
    additionalSourceUrls: [
      { label: 'Accountancy PDF (055)', url: CBSE_OFFICIAL_SOURCES.accountancyPdf },
      { label: 'Business Studies PDF (054)', url: CBSE_OFFICIAL_SOURCES.businessStudiesPdf },
      { label: 'Economics PDF (030)', url: CBSE_OFFICIAL_SOURCES.economicsPdf },
      { label: 'Mathematics PDF (041)', url: CBSE_OFFICIAL_SOURCES.mathsPdf },
      { label: 'Applied Mathematics PDF (241)', url: CBSE_OFFICIAL_SOURCES.appliedMathsPdf },
      { label: 'Physics PDF (042)', url: CBSE_OFFICIAL_SOURCES.physicsPdf },
      { label: 'Chemistry PDF (043)', url: CBSE_OFFICIAL_SOURCES.chemistryPdf },
      { label: 'Biology PDF (044)', url: CBSE_OFFICIAL_SOURCES.biologyPdf },
      { label: 'History PDF (027)', url: CBSE_OFFICIAL_SOURCES.historyPdf },
      { label: 'Political Science PDF (028)', url: CBSE_OFFICIAL_SOURCES.politicalSciencePdf }
    ],
    hubTitle: 'CBSE Class 11 Science, Commerce & Humanities Learning Hub (2026–27)',
    hubSubtitle: `Verified directly from official CBSE 2026–27 curriculum PDFs across 9 subjects covering Science (PCM/PCB), Commerce Electives (Accountancy, Business Studies, Economics, Maths), and Humanities — ${CBSE_CLASS_11_COUNT} Chapters total.`,
    syllabusTabLabel: `CBSE Class 11 Complete Syllabus (${CBSE_CLASS_11_COUNT} Chapters)`,
    definitionLabel: 'Official CBSE / NCERT Definition',
    isAvailable: true,
    verificationNotes:
      'Verified directly against CBSE 2026–27 Senior Secondary Academic Electives (cbseacademic.nic.in/curriculum_2027.html). CBSE does not use "CEC" or "MEC" stream labels; Commerce students take Accountancy (055), Business Studies (054), Economics (030), and optional Core/Applied Mathematics (041/241).',
    subjects: CBSE_CLASS_11_SUBJECTS,
    classes: {
      'Class 11': {
        classLevel: 'Class 11',
        classDisplayName: 'Class 11 (Class XI)',
        academicYear: '2026–27',
        officialDocumentTitle: 'CBSE Senior Secondary Curriculum Class XI (2026–27) — Science, Commerce & Humanities',
        sourceUrl: CBSE_OFFICIAL_SOURCES.curriculumIndex,
        additionalSourceUrls: [
          { label: 'Accountancy PDF (055)', url: CBSE_OFFICIAL_SOURCES.accountancyPdf },
          { label: 'Business Studies PDF (054)', url: CBSE_OFFICIAL_SOURCES.businessStudiesPdf },
          { label: 'Economics PDF (030)', url: CBSE_OFFICIAL_SOURCES.economicsPdf },
          { label: 'Mathematics PDF (041)', url: CBSE_OFFICIAL_SOURCES.mathsPdf },
          { label: 'Applied Mathematics PDF (241)', url: CBSE_OFFICIAL_SOURCES.appliedMathsPdf },
          { label: 'Physics PDF (042)', url: CBSE_OFFICIAL_SOURCES.physicsPdf },
          { label: 'Chemistry PDF (043)', url: CBSE_OFFICIAL_SOURCES.chemistryPdf },
          { label: 'Biology PDF (044)', url: CBSE_OFFICIAL_SOURCES.biologyPdf },
          { label: 'History PDF (027)', url: CBSE_OFFICIAL_SOURCES.historyPdf },
          { label: 'Political Science PDF (028)', url: CBSE_OFFICIAL_SOURCES.politicalSciencePdf }
        ],
        verificationStatus: 'verified',
        isAvailable: true,
        verificationNotes:
          `Class XI verified across 9 subjects (${CBSE_CLASS_11_COUNT} chapters) for Science (PCM/PCB), Commerce Electives (with/without Mathematics), and Humanities.`,
        hubTitle: 'CBSE Class 11 Science, Commerce & Humanities Learning Hub (2026–27)',
        hubSubtitle: `Verified from official CBSE 2026–27 PDFs across 9 subjects (${CBSE_CLASS_11_COUNT} Chapters) with concept notes, visual mind maps, quizzes, and practice exercises.`,
        syllabusTabLabel: `CBSE Class 11 Complete Syllabus (${CBSE_CLASS_11_COUNT} Chapters)`,
        subjects: CBSE_CLASS_11_SUBJECTS
      },
      'Class 12': {
        classLevel: 'Class 12',
        classDisplayName: 'Class 12 (Class XII)',
        academicYear: '2026–27',
        officialDocumentTitle: 'CBSE Senior Secondary Curriculum Class XII (2026–27) — Science, Commerce & Humanities',
        sourceUrl: CBSE_OFFICIAL_SOURCES.curriculumIndex,
        additionalSourceUrls: [
          { label: 'Accountancy PDF (055)', url: CBSE_OFFICIAL_SOURCES.accountancyPdf },
          { label: 'Business Studies PDF (054)', url: CBSE_OFFICIAL_SOURCES.businessStudiesPdf },
          { label: 'Economics PDF (030)', url: CBSE_OFFICIAL_SOURCES.economicsPdf },
          { label: 'Mathematics PDF (041)', url: CBSE_OFFICIAL_SOURCES.mathsPdf },
          { label: 'Applied Mathematics PDF (241)', url: CBSE_OFFICIAL_SOURCES.appliedMathsPdf },
          { label: 'Physics PDF (042)', url: CBSE_OFFICIAL_SOURCES.physicsPdf },
          { label: 'Chemistry PDF (043)', url: CBSE_OFFICIAL_SOURCES.chemistryPdf },
          { label: 'Biology PDF (044)', url: CBSE_OFFICIAL_SOURCES.biologyPdf },
          { label: 'History PDF (027)', url: CBSE_OFFICIAL_SOURCES.historyPdf },
          { label: 'Political Science PDF (028)', url: CBSE_OFFICIAL_SOURCES.politicalSciencePdf }
        ],
        verificationStatus: 'verified',
        isAvailable: true,
        verificationNotes:
          `Class XII verified across 9 subjects (${CBSE_CLASS_12_COUNT} chapters) for Science (PCM/PCB), Commerce Electives (with/without Mathematics), and Humanities.`,
        hubTitle: 'CBSE Class 12 Science, Commerce & Humanities Learning Hub (2026–27)',
        hubSubtitle: `Verified from official CBSE 2026–27 PDFs across 9 subjects (${CBSE_CLASS_12_COUNT} Chapters) with concept notes, visual mind maps, quizzes, and practice exercises.`,
        syllabusTabLabel: `CBSE Class 12 Complete Syllabus (${CBSE_CLASS_12_COUNT} Chapters)`,
        subjects: CBSE_CLASS_12_SUBJECTS
      }
    }
  },

  'Maharashtra Board': {
    id: 'Maharashtra Board',
    label: 'Maharashtra State Board (HSC)',
    shortName: 'Maharashtra State Board (Balbharati HSC)',
    classLabel: 'Class 11 & 12 / Std XI & XII (Science, Commerce SP/Maths & Arts)',
    badge: 'Verified HSC',
    academicYear: 'Current Revised Syllabus (2026 Balbharati & DIKSHA)',
    officialDocumentTitle: 'Balbharati Standard XI & XII Science, Commerce & Arts Textbooks (MSBSHSE)',
    sourceUrl: MH_OFFICIAL_SOURCES.portal,
    additionalSourceUrls: [
      { label: 'Maths Part I PDF', url: MH_OFFICIAL_SOURCES.class11Math1 },
      { label: 'Physics PDF', url: MH_OFFICIAL_SOURCES.class11Physics },
      { label: 'Chemistry PDF', url: MH_OFFICIAL_SOURCES.class11Chemistry },
      { label: 'Biology PDF', url: MH_OFFICIAL_SOURCES.class11Biology },
      { label: 'Book-Keeping (DIKSHA)', url: MH_OFFICIAL_SOURCES.class11BookKeeping },
      { label: 'Economics (DIKSHA)', url: MH_OFFICIAL_SOURCES.class11Economics },
      { label: 'OCM (DIKSHA)', url: MH_OFFICIAL_SOURCES.class11OCM },
      { label: 'Secretarial Practice (DIKSHA)', url: MH_OFFICIAL_SOURCES.class11SP },
      { label: 'Commerce Maths Part I (DIKSHA)', url: MH_OFFICIAL_SOURCES.class11CommMath1 },
      { label: 'History (DIKSHA)', url: MH_OFFICIAL_SOURCES.class11History },
      { label: 'Political Science (DIKSHA)', url: MH_OFFICIAL_SOURCES.class11PolSci },
      { label: 'Sociology (DIKSHA)', url: MH_OFFICIAL_SOURCES.class11Sociology }
    ],
    hubTitle: 'Maharashtra HSC Class 11 (Std XI) Science, Commerce & Arts Learning Hub',
    hubSubtitle: `Verified directly from official Balbharati & DIKSHA Standard XI textbooks across 12 subjects (Science PCMB, HSC Commerce SP & Maths tracks, and Arts/Humanities) — ${MH_CLASS_11_COUNT} Chapters total.`,
    syllabusTabLabel: `Maharashtra Std XI Syllabus (${MH_CLASS_11_COUNT} Chapters)`,
    definitionLabel: 'Official Balbharati Textbook Concept',
    isAvailable: true,
    verificationNotes:
      'Verified against official eBalbharati textbooks and MSBSHSE DIKSHA collections. Maharashtra HSC does not use "CEC" or "MEC"; Commerce comprises Book-Keeping & Accountancy, Economics, and Organisation of Commerce & Management (OCM) plus either Secretarial Practice (SP Track) or Mathematics & Statistics (Commerce Maths Track).',
    subjects: MH_CLASS_11_SUBJECTS,
    classes: {
      'Class 11': {
        classLevel: 'Class 11',
        classDisplayName: 'Standard XI (Class 11)',
        academicYear: 'Current Revised Syllabus (2026 Balbharati & DIKSHA)',
        officialDocumentTitle: 'Balbharati Standard XI Science, Commerce & Arts Textbooks (MSBSHSE / DIKSHA)',
        sourceUrl: MH_OFFICIAL_SOURCES.portal,
        additionalSourceUrls: [
          { label: 'Std XI Maths Part I', url: MH_OFFICIAL_SOURCES.class11Math1 },
          { label: 'Std XI Maths Part II', url: MH_OFFICIAL_SOURCES.class11Math2 },
          { label: 'Std XI Physics', url: MH_OFFICIAL_SOURCES.class11Physics },
          { label: 'Std XI Chemistry', url: MH_OFFICIAL_SOURCES.class11Chemistry },
          { label: 'Std XI Biology', url: MH_OFFICIAL_SOURCES.class11Biology },
          { label: 'Std XI Book-Keeping', url: MH_OFFICIAL_SOURCES.class11BookKeeping },
          { label: 'Std XI Economics', url: MH_OFFICIAL_SOURCES.class11Economics },
          { label: 'Std XI OCM', url: MH_OFFICIAL_SOURCES.class11OCM },
          { label: 'Std XI Secretarial Practice', url: MH_OFFICIAL_SOURCES.class11SP },
          { label: 'Std XI Commerce Maths I', url: MH_OFFICIAL_SOURCES.class11CommMath1 },
          { label: 'Std XI Commerce Maths II', url: MH_OFFICIAL_SOURCES.class11CommMath2 },
          { label: 'Std XI History', url: MH_OFFICIAL_SOURCES.class11History },
          { label: 'Std XI Political Science', url: MH_OFFICIAL_SOURCES.class11PolSci },
          { label: 'Std XI Sociology', url: MH_OFFICIAL_SOURCES.class11Sociology }
        ],
        verificationStatus: 'verified',
        isAvailable: true,
        verificationNotes:
          `Std XI verified across 12 subjects (${MH_CLASS_11_COUNT} Chapters total) for Science PCMB, HSC Commerce (SP Track & Maths Track), and Arts/Humanities.`,
        hubTitle: 'Maharashtra HSC Class 11 (Std XI) Science, Commerce & Arts Learning Hub',
        hubSubtitle: `Official Balbharati & DIKSHA Std XI syllabus (${MH_CLASS_11_COUNT} Chapters across 12 subjects) with concept notes, visual mind maps, quizzes, and practice exercises.`,
        syllabusTabLabel: `Maharashtra Std XI Syllabus (${MH_CLASS_11_COUNT} Chapters)`,
        subjects: MH_CLASS_11_SUBJECTS
      },
      'Class 12': {
        classLevel: 'Class 12',
        classDisplayName: 'Standard XII (Class 12 HSC)',
        academicYear: 'Current Revised Syllabus (2026 Balbharati & DIKSHA)',
        officialDocumentTitle: 'Balbharati Standard XII Science, Commerce & Arts Textbooks (MSBSHSE / DIKSHA)',
        sourceUrl: MH_OFFICIAL_SOURCES.portal,
        additionalSourceUrls: [
          { label: 'Std XII Maths Part I', url: MH_OFFICIAL_SOURCES.class12Math1 },
          { label: 'Std XII Maths Part II', url: MH_OFFICIAL_SOURCES.class12Math2 },
          { label: 'Std XII Physics', url: MH_OFFICIAL_SOURCES.class12Physics },
          { label: 'Std XII Chemistry', url: MH_OFFICIAL_SOURCES.class12Chemistry },
          { label: 'Std XII Biology', url: MH_OFFICIAL_SOURCES.class12Biology },
          { label: 'Std XII Commerce Maths I', url: MH_OFFICIAL_SOURCES.class12CommMath1 },
          { label: 'Std XII Commerce Maths II', url: MH_OFFICIAL_SOURCES.class12CommMath2 },
          { label: 'Std XII Sociology', url: MH_OFFICIAL_SOURCES.class12Sociology },
          { label: 'DIKSHA Maharashtra Portal', url: MH_OFFICIAL_SOURCES.dikshaPortal }
        ],
        verificationStatus: 'verified',
        isAvailable: true,
        verificationNotes:
          `Std XII verified across 12 subjects (${MH_CLASS_12_COUNT} Chapters total) for Science PCMB, HSC Commerce (SP Track & Maths Track), and Arts/Humanities.`,
        hubTitle: 'Maharashtra HSC Class 12 (Std XII) Science, Commerce & Arts Learning Hub',
        hubSubtitle: `Official Balbharati & DIKSHA Std XII syllabus (${MH_CLASS_12_COUNT} Chapters across 12 subjects) with concept notes, visual mind maps, quizzes, and practice exercises.`,
        syllabusTabLabel: `Maharashtra Std XII Syllabus (${MH_CLASS_12_COUNT} Chapters)`,
        subjects: MH_CLASS_12_SUBJECTS
      }
    }
  },

  'CISCE': {
    id: 'CISCE',
    label: 'CISCE (ISC)',
    shortName: 'CISCE (ISC Class XI & XII)',
    classLabel: 'ISC Class 11 & 12 (Flexible Elective Combinations)',
    badge: 'ISC Verified 2026–27',
    academicYear: 'ISC Regulations & Syllabuses 2026–27',
    officialDocumentTitle: 'ISC Regulations & Syllabuses (Class XI & XII — Science, Commerce & Humanities Electives)',
    sourceUrl: 'https://cisce.org/',
    additionalSourceUrls: [
      { label: 'Official ISC Regulations (PDF)', url: 'https://cisce.org/wp-content/uploads/2025/02/1.-ISC-Regulations.pdf' },
      { label: 'Mathematics Syllabus (PDF)', url: 'https://cisce.org/wp-content/uploads/2025/04/17.-ISC-Mathematics.pdf' },
      { label: 'Physics Syllabus (PDF)', url: 'https://cisce.org/wp-content/uploads/2025/02/18.-ISC-Physics.pdf' },
      { label: 'Biology Syllabus (PDF)', url: 'https://cisce.org/wp-content/uploads/2025/04/20.-ISC-Biology.pdf' },
      { label: 'Economics Syllabus (PDF)', url: 'https://cisce.org/wp-content/uploads/2025/02/13.-ISC-Economics.pdf' },
      { label: 'Commerce Syllabus (PDF)', url: 'https://cisce.org/wp-content/uploads/2025/02/14.-ISC-Commerce.doc.pdf' }
    ],
    hubTitle: 'CISCE (ISC) Class XI Science, Commerce & Humanities Learning Hub',
    hubSubtitle: `Aligned with ISC Regulations & Syllabuses across 9 core subjects (${CISCE_11_COUNT} Chapters) for Science PCM/PCB, Commerce Electives (Accountancy 858, Commerce 857, Economics 856), and Humanities.`,
    syllabusTabLabel: `CISCE (ISC) Class XI Syllabus (${CISCE_11_COUNT} Chapters)`,
    definitionLabel: 'Official ISC Syllabus Definition',
    isAvailable: true,
    verificationNotes:
      'CISCE (ISC) offers flexible electives including Mathematics (860), Physics (861), Chemistry (862), Biology (863), Accountancy (858), Commerce (857), Economics (856), History (851), and Political Science (852).',
    subjects: CISCE_CLASS_11_SUBJECTS,
    classes: {
      'Class 11': {
        classLevel: 'Class 11',
        classDisplayName: 'ISC Class XI (Class 11)',
        academicYear: '2026–27',
        officialDocumentTitle: 'ISC Class XI Syllabus (Mathematics, Physics, Chemistry, Biology, Accountancy, Commerce, Economics, History, Pol. Science)',
        sourceUrl: 'https://cisce.org/',
        verificationStatus: 'verified',
        isAvailable: true,
        verificationNotes:
          `Aligned with official CISCE ISC Class XI subject syllabi across 9 subjects (${CISCE_11_COUNT} Chapters).`,
        hubTitle: 'CISCE (ISC) Class XI Learning Hub',
        hubSubtitle: `Complete ISC Class XI chapters (${CISCE_11_COUNT} Chapters) with topic notes, visual mind maps, real-life uses, 10-MCQ quizzes, and YouTube lectures.`,
        syllabusTabLabel: `CISCE Class XI Syllabus (${CISCE_11_COUNT} Chapters)`,
        subjects: CISCE_CLASS_11_SUBJECTS
      },
      'Class 12': {
        classLevel: 'Class 12',
        classDisplayName: 'ISC Class XII (Class 12)',
        academicYear: '2026–27',
        officialDocumentTitle: 'ISC Class XII Syllabus (Mathematics, Physics, Chemistry, Biology, Accountancy, Commerce, Economics, History, Pol. Science)',
        sourceUrl: 'https://cisce.org/',
        verificationStatus: 'verified',
        isAvailable: true,
        verificationNotes:
          `Aligned with official CISCE ISC Class XII subject syllabi across 9 subjects (${CISCE_12_COUNT} Chapters).`,
        hubTitle: 'CISCE (ISC) Class XII Learning Hub',
        hubSubtitle: `Complete ISC Class XII chapters (${CISCE_12_COUNT} Chapters) with topic notes, visual mind maps, real-life uses, 10-MCQ quizzes, and YouTube lectures.`,
        syllabusTabLabel: `CISCE Class XII Syllabus (${CISCE_12_COUNT} Chapters)`,
        subjects: CISCE_CLASS_12_SUBJECTS
      }
    }
  },

  'AP Board': {
    id: 'AP Board',
    label: 'BIE Andhra Pradesh (BIEAP)',
    shortName: 'BIE Andhra Pradesh (BIEAP)',
    classLabel: 'AP Intermediate 1st & 2nd Year (MPC, BiPC, MBiPC, MEC, CEC, HEC)',
    badge: 'BIEAP Syllabus 2026–27',
    academicYear: '2026–27 BIEAP Curriculum',
    officialDocumentTitle: 'BIEAP Intermediate Telugu Akademi Syllabus (1st & 2nd Year)',
    sourceUrl: 'https://bie.ap.gov.in/',
    additionalSourceUrls: [
      { label: 'Official BIEAP Portal', url: 'https://bie.ap.gov.in/' },
      { label: 'NDLI Class 11 Repository', url: 'https://ndl.iitkgp.ac.in/se_document/bie_ap/bie_ap/IN__B_A__1_C_11__3_S__80_100' },
      { label: 'NDLI Class 12 Repository', url: 'https://ndl.iitkgp.ac.in/se_document/bie_ap/bie_ap/IN__B_A__1_C_12__13_S__80_81' }
    ],
    hubTitle: 'BIE Andhra Pradesh Intermediate Learning Hub (2026–27)',
    hubSubtitle: `Complete Andhra Pradesh Intermediate 1st & 2nd Year syllabus (${AP_11_COUNT} Chapters in 1st Year) across MPC, BiPC, MBiPC, MEC, CEC, and HEC streams with notes, mind maps, real-life uses, 10-MCQ quizzes, and YouTube videos.`,
    syllabusTabLabel: `BIEAP 1st Year Syllabus (${AP_11_COUNT} Chapters)`,
    definitionLabel: 'BIEAP Telugu Akademi Definition',
    isAvailable: true,
    verificationNotes:
      'Aligned to Board of Intermediate Education Andhra Pradesh (BIEAP) & Telugu Akademi 1st and 2nd Year prescribed textbooks across Maths 1A/1B/2A/2B, Physics, Chemistry, Botany, Zoology, Economics, Commerce, Civics, and History.',
    subjects: AP_CLASS_11_SUBJECTS,
    classes: {
      'Class 11': {
        classLevel: 'Class 11',
        classDisplayName: 'AP Intermediate 1st Year (Class 11)',
        academicYear: '2026–27',
        officialDocumentTitle: 'BIEAP 1st Year Syllabus (Maths 1A/1B, Physics, Chemistry, Botany, Zoology, Economics, Commerce, Civics, History)',
        sourceUrl: 'https://bie.ap.gov.in/',
        verificationStatus: 'verified',
        isAvailable: true,
        verificationNotes:
          `Covers all 10 BIEAP 1st Year subjects (${AP_11_COUNT} Chapters) for MPC, BiPC, MBiPC, MEC, CEC, and HEC.`,
        hubTitle: 'BIEAP Intermediate 1st Year Learning Hub',
        hubSubtitle: `Official BIEAP 1st Year syllabus (${AP_11_COUNT} Chapters across Science, Commerce & Humanities) with topic notes, mind maps, quizzes, and videos.`,
        syllabusTabLabel: `BIEAP 1st Year Syllabus (${AP_11_COUNT} Chapters)`,
        subjects: AP_CLASS_11_SUBJECTS
      },
      'Class 12': {
        classLevel: 'Class 12',
        classDisplayName: 'AP Intermediate 2nd Year (Class 12)',
        academicYear: '2026–27',
        officialDocumentTitle: 'BIEAP 2nd Year Syllabus (Maths IIA/IIB, Physics, Chemistry, Botany, Zoology, Economics, Commerce, Civics, History)',
        sourceUrl: 'https://bie.ap.gov.in/',
        verificationStatus: 'verified',
        isAvailable: true,
        verificationNotes:
          `Covers all 10 BIEAP 2nd Year subjects (${AP_12_COUNT} Chapters) for MPC, BiPC, MBiPC, MEC, CEC, and HEC.`,
        hubTitle: 'BIEAP Intermediate 2nd Year Learning Hub',
        hubSubtitle: `Official BIEAP 2nd Year syllabus (${AP_12_COUNT} Chapters across Science, Commerce & Humanities) with topic notes, mind maps, quizzes, and videos.`,
        syllabusTabLabel: `BIEAP 2nd Year Syllabus (${AP_12_COUNT} Chapters)`,
        subjects: AP_CLASS_12_SUBJECTS
      }
    }
  },

  'Tamil Nadu Board': {
    id: 'Tamil Nadu Board',
    label: 'Tamil Nadu State Board',
    shortName: 'Tamil Nadu State Board (TNSCERT / DIKSHA)',
    classLabel: 'Class 11 & 12 (+1/+2 Higher Secondary — Science, Commerce & Humanities)',
    badge: 'Verified DIKSHA',
    academicYear: TN_OFFICIAL_SOURCES.academicYear,
    officialDocumentTitle: 'TNSCERT Samacheer Kalvi Class 11 & 12 Textbooks (Science, Commerce MEC/CEC & Humanities HEC)',
    sourceUrl: TN_OFFICIAL_SOURCES.dikshaPortal,
    additionalSourceUrls: [
      { label: 'Maths Vol I (Class 11)', url: TN_OFFICIAL_SOURCES.class11MathVol1 },
      { label: 'Physics Vol I (Class 11)', url: TN_OFFICIAL_SOURCES.class11PhysicsVol1 },
      { label: 'Chemistry Vol I (Class 11)', url: TN_OFFICIAL_SOURCES.class11ChemVol1 },
      { label: 'Botany Vol I (Class 11)', url: TN_OFFICIAL_SOURCES.class11BotanyVol1 },
      { label: 'Zoology Vol I (Class 11)', url: TN_OFFICIAL_SOURCES.class11ZoologyVol1 },
      { label: 'Accountancy Vol I (Class 11)', url: TN_OFFICIAL_SOURCES.class11AccountancyVol1 },
      { label: 'Commerce (Class 11)', url: TN_OFFICIAL_SOURCES.class11Commerce },
      { label: 'Economics (Class 11)', url: TN_OFFICIAL_SOURCES.class11Economics },
      { label: 'Business Maths Vol I (Class 11)', url: TN_OFFICIAL_SOURCES.class11BusMathVol1 },
      { label: 'History Vol I (Class 11)', url: TN_OFFICIAL_SOURCES.class11HistoryVol1 },
      { label: 'Political Science Vol I (Class 11)', url: TN_OFFICIAL_SOURCES.class11PolSciVol1 }
    ],
    hubTitle: 'Tamil Nadu Class 11 (+1) Science, Commerce & Humanities Learning Hub',
    hubSubtitle: `Verified directly from official TNSCERT Samacheer Kalvi textbooks on DIKSHA across 11 subjects (PCM, PCB, PCMB, Commerce Group 2705 & Group 2708, Arts/Humanities) — ${TN_CLASS_11_COUNT} Chapters total.`,
    syllabusTabLabel: `Tamil Nadu +1 Core Syllabus (${TN_CLASS_11_COUNT} Chapters)`,
    definitionLabel: 'Official TNSCERT Samacheer Kalvi Concept',
    isAvailable: true,
    verificationNotes:
      'Retrieved and verified from official TNSCERT Samacheer Kalvi collections hosted on DIKSHA (diksha.gov.in). Tamil Nadu DGE uses subject group codes rather than "CEC": Group 2705 (Accountancy, Commerce, Economics, Political Science — equivalent to CEC) and Group 2708 (Accountancy, Commerce, Economics, Business Mathematics & Statistics — equivalent to MEC), alongside Science and Arts/Humanities.',
    subjects: TN_CLASS_11_SUBJECTS,
    classes: {
      'Class 11': {
        classLevel: 'Class 11',
        classDisplayName: 'Class 11 (+1 Higher Secondary)',
        academicYear: TN_OFFICIAL_SOURCES.academicYear,
        officialDocumentTitle: 'TNSCERT Samacheer Kalvi Standard XI Science, Commerce & Humanities Textbooks (DIKSHA)',
        sourceUrl: TN_OFFICIAL_SOURCES.dikshaPortal,
        additionalSourceUrls: [
          { label: 'Maths Vol I', url: TN_OFFICIAL_SOURCES.class11MathVol1 },
          { label: 'Physics Vol I', url: TN_OFFICIAL_SOURCES.class11PhysicsVol1 },
          { label: 'Chemistry Vol I', url: TN_OFFICIAL_SOURCES.class11ChemVol1 },
          { label: 'Botany Vol I', url: TN_OFFICIAL_SOURCES.class11BotanyVol1 },
          { label: 'Zoology Vol I', url: TN_OFFICIAL_SOURCES.class11ZoologyVol1 },
          { label: 'Accountancy Vol I', url: TN_OFFICIAL_SOURCES.class11AccountancyVol1 },
          { label: 'Commerce', url: TN_OFFICIAL_SOURCES.class11Commerce },
          { label: 'Economics', url: TN_OFFICIAL_SOURCES.class11Economics },
          { label: 'Business Maths Vol I', url: TN_OFFICIAL_SOURCES.class11BusMathVol1 },
          { label: 'History Vol I & II', url: TN_OFFICIAL_SOURCES.class11HistoryVol1 },
          { label: 'Political Science Vol I & II', url: TN_OFFICIAL_SOURCES.class11PolSciVol1 }
        ],
        verificationStatus: 'verified',
        isAvailable: true,
        verificationNotes:
          `Verified from official TNSCERT collections on DIKSHA (tn_k-12_5). Covers 11 subjects (${TN_CLASS_11_COUNT} Chapters) across Science, Commerce (Group 2705 & Group 2708), and Arts/Humanities.`,
        hubTitle: 'Tamil Nadu Class 11 (+1) Science, Commerce & Humanities Learning Hub',
        hubSubtitle: `Official TNSCERT Samacheer Kalvi Class 11 syllabus (${TN_CLASS_11_COUNT} Chapters across 11 subjects) with concept notes, visual mind maps, quizzes, and practice exercises.`,
        syllabusTabLabel: `Tamil Nadu +1 Core Syllabus (${TN_CLASS_11_COUNT} Chapters)`,
        subjects: TN_CLASS_11_SUBJECTS
      },
      'Class 12': {
        classLevel: 'Class 12',
        classDisplayName: 'Class 12 (+2 Higher Secondary)',
        academicYear: TN_OFFICIAL_SOURCES.academicYear,
        officialDocumentTitle: 'TNSCERT Samacheer Kalvi Standard XII Science, Commerce & Humanities Textbooks (DIKSHA)',
        sourceUrl: TN_OFFICIAL_SOURCES.dikshaPortal,
        additionalSourceUrls: [
          { label: 'Maths Vol I', url: TN_OFFICIAL_SOURCES.class12MathVol1 },
          { label: 'Physics Vol I', url: TN_OFFICIAL_SOURCES.class12PhysicsVol1 },
          { label: 'Chemistry Vol I', url: TN_OFFICIAL_SOURCES.class12ChemVol1 },
          { label: 'Botany', url: TN_OFFICIAL_SOURCES.class12Botany },
          { label: 'Zoology', url: TN_OFFICIAL_SOURCES.class12Zoology },
          { label: 'Accountancy', url: TN_OFFICIAL_SOURCES.class12Accountancy },
          { label: 'Commerce', url: TN_OFFICIAL_SOURCES.class12Commerce },
          { label: 'Economics', url: TN_OFFICIAL_SOURCES.class12Economics },
          { label: 'Business Maths Vol I', url: TN_OFFICIAL_SOURCES.class12BusMathVol1 },
          { label: 'History Vol I & II', url: TN_OFFICIAL_SOURCES.class12HistoryVol1 },
          { label: 'Political Science', url: TN_OFFICIAL_SOURCES.class12PolSci }
        ],
        verificationStatus: 'verified',
        isAvailable: true,
        verificationNotes:
          `Verified from official TNSCERT collections on DIKSHA (tn_k-12_5). Covers 11 subjects (${TN_CLASS_12_COUNT} Chapters) across Science, Commerce (Group 2705 & Group 2708), and Arts/Humanities.`,
        hubTitle: 'Tamil Nadu Class 12 (+2) Science, Commerce & Humanities Learning Hub',
        hubSubtitle: `Official TNSCERT Samacheer Kalvi Class 12 syllabus (${TN_CLASS_12_COUNT} Chapters across 11 subjects) with concept notes, visual mind maps, quizzes, and practice exercises.`,
        syllabusTabLabel: `Tamil Nadu +2 Core Syllabus (${TN_CLASS_12_COUNT} Chapters)`,
        subjects: TN_CLASS_12_SUBJECTS
      }
    }
  },

  'Karnataka Board': {
    id: 'Karnataka Board',
    label: 'Karnataka PUC',
    shortName: 'Karnataka Pre-University (DPUE / DIKSHA)',
    classLabel: '1st & 2nd PUC (Class 11 & 12 — Science, Commerce HEBA/SEBA/CEBA/BEBA & HEPS)',
    badge: 'Verified DIKSHA',
    academicYear: KA_OFFICIAL_SOURCES.academicYear,
    officialDocumentTitle: 'DPUE Karnataka 1st & 2nd PUC Textbooks (Science, Commerce HEBA/SEBA/CEBA/BEBA & Humanities HEPS)',
    sourceUrl: KA_OFFICIAL_SOURCES.dikshaPortal,
    additionalSourceUrls: [
      { label: '1st PUC Maths', url: KA_OFFICIAL_SOURCES.puc1Math },
      { label: '1st PUC Physics Part I', url: KA_OFFICIAL_SOURCES.puc1Physics1 },
      { label: '1st PUC Chemistry Part 1', url: KA_OFFICIAL_SOURCES.puc1Chem1 },
      { label: '1st PUC Biology', url: KA_OFFICIAL_SOURCES.puc1Biology },
      { label: '1st PUC Accountancy I', url: KA_OFFICIAL_SOURCES.puc1Accountancy1 },
      { label: '1st PUC Business Studies', url: KA_OFFICIAL_SOURCES.puc1BusinessStudies },
      { label: '1st PUC Economics I', url: KA_OFFICIAL_SOURCES.puc1Economics1 },
      { label: '1st PUC Statistics (SEBA)', url: KA_OFFICIAL_SOURCES.puc1Stats },
      { label: '1st PUC Computer Science (CEBA)', url: KA_OFFICIAL_SOURCES.puc1CS },
      { label: '1st PUC Basic Maths (BEBA)', url: KA_OFFICIAL_SOURCES.puc1BasicMath },
      { label: '1st PUC History', url: KA_OFFICIAL_SOURCES.puc1History },
      { label: '1st PUC Political Science', url: KA_OFFICIAL_SOURCES.puc1PolSci }
    ],
    hubTitle: 'Karnataka 1st PUC Science, Commerce & Humanities Learning Hub',
    hubSubtitle: `Verified from official DPUE Karnataka textbooks on DIKSHA across 13 subjects (Science PCMB, Commerce HEBA/SEBA/CEBA/BEBA, and Humanities HEPS) — ${KA_CLASS_11_COUNT} Chapters total.`,
    syllabusTabLabel: `Karnataka 1st PUC Syllabus (${KA_CLASS_11_COUNT} Chapters)`,
    definitionLabel: 'Official DPUE Karnataka Textbook Concept',
    isAvailable: true,
    verificationNotes:
      `Audited against official DPUE Karnataka collections on DIKSHA. Karnataka PUC does not offer "CEC" or "MEC"; official Commerce combinations are HEBA (History, Economics, Business Studies, Accountancy), SEBA (Statistics, Economics, Business Studies, Accountancy), CEBA (Computer Science, Economics, Business Studies, Accountancy), and BEBA/MEBA (Basic Mathematics, Economics, Business Studies, Accountancy). Covers 13 subjects in 1st PUC (${KA_CLASS_11_COUNT} ch) and 13 in 2nd PUC (${KA_CLASS_12_COUNT} ch).`,
    subjects: KA_CLASS_11_SUBJECTS,
    classes: {
      'Class 11': {
        classLevel: 'Class 11',
        classDisplayName: '1st PUC (Class 11)',
        academicYear: KA_OFFICIAL_SOURCES.academicYear,
        officialDocumentTitle: 'DPUE Karnataka 1st PUC Science, Commerce (HEBA/SEBA/CEBA/BEBA) & Humanities Textbooks (DIKSHA)',
        sourceUrl: KA_OFFICIAL_SOURCES.dikshaPortal,
        additionalSourceUrls: [
          { label: 'Maths', url: KA_OFFICIAL_SOURCES.puc1Math },
          { label: 'Physics Part I', url: KA_OFFICIAL_SOURCES.puc1Physics1 },
          { label: 'Chemistry Part 1', url: KA_OFFICIAL_SOURCES.puc1Chem1 },
          { label: 'Biology', url: KA_OFFICIAL_SOURCES.puc1Biology },
          { label: 'Accountancy Part I', url: KA_OFFICIAL_SOURCES.puc1Accountancy1 },
          { label: 'Business Studies', url: KA_OFFICIAL_SOURCES.puc1BusinessStudies },
          { label: 'Economics Part 1', url: KA_OFFICIAL_SOURCES.puc1Economics1 },
          { label: 'Statistics (SEBA)', url: KA_OFFICIAL_SOURCES.puc1Stats },
          { label: 'Computer Science (CEBA)', url: KA_OFFICIAL_SOURCES.puc1CS },
          { label: 'Basic Maths (BEBA)', url: KA_OFFICIAL_SOURCES.puc1BasicMath },
          { label: 'History (World History)', url: KA_OFFICIAL_SOURCES.puc1History },
          { label: 'Political Science', url: KA_OFFICIAL_SOURCES.puc1PolSci }
        ],
        verificationStatus: 'verified',
        isAvailable: true,
        verificationNotes:
          `1st PUC audited across 13 subjects (${KA_CLASS_11_COUNT} chapters) covering Science PCMB, Commerce (HEBA, SEBA, CEBA, BEBA/MEBA), and Humanities HEPS.`,
        hubTitle: 'Karnataka 1st PUC Science, Commerce & Humanities Learning Hub',
        hubSubtitle: `Official DPUE Karnataka 1st PUC syllabus (${KA_CLASS_11_COUNT} Chapters across 13 subjects) with concept notes, visual mind maps, quizzes, and practice exercises.`,
        syllabusTabLabel: `Karnataka 1st PUC Syllabus (${KA_CLASS_11_COUNT} Chapters)`,
        subjects: KA_CLASS_11_SUBJECTS
      },
      'Class 12': {
        classLevel: 'Class 12',
        classDisplayName: '2nd PUC (Class 12)',
        academicYear: KA_OFFICIAL_SOURCES.academicYear,
        officialDocumentTitle: 'DPUE Karnataka 2nd PUC Science, Commerce (HEBA/SEBA/CEBA/BEBA) & Humanities Textbooks (DIKSHA)',
        sourceUrl: KA_OFFICIAL_SOURCES.dikshaPortal,
        additionalSourceUrls: [
          { label: 'Maths Part I', url: KA_OFFICIAL_SOURCES.puc2Math1 },
          { label: 'Physics Part I', url: KA_OFFICIAL_SOURCES.puc2Physics1 },
          { label: 'Chemistry Part 1', url: KA_OFFICIAL_SOURCES.puc2Chem1 },
          { label: 'Biology', url: KA_OFFICIAL_SOURCES.puc2Biology },
          { label: 'Accountancy Part I', url: KA_OFFICIAL_SOURCES.puc2Accountancy1 },
          { label: 'Business Studies I', url: KA_OFFICIAL_SOURCES.puc2BusinessStudies1 },
          { label: 'Economics Part 1', url: KA_OFFICIAL_SOURCES.puc2Economics1 },
          { label: 'Statistics (SEBA)', url: KA_OFFICIAL_SOURCES.puc2Stats },
          { label: 'Computer Science (CEBA)', url: KA_OFFICIAL_SOURCES.puc2CS },
          { label: 'Basic Maths (BEBA)', url: KA_OFFICIAL_SOURCES.puc2BasicMath },
          { label: 'History (Indian History)', url: KA_OFFICIAL_SOURCES.puc2History },
          { label: 'Political Science', url: KA_OFFICIAL_SOURCES.puc2PolSci },
          { label: 'Sociology', url: KA_OFFICIAL_SOURCES.puc2Sociology }
        ],
        verificationStatus: 'verified',
        isAvailable: true,
        verificationNotes:
          `2nd PUC audited across 13 subjects (${KA_CLASS_12_COUNT} chapters) covering Science PCMB, Commerce (HEBA, SEBA, CEBA, BEBA/MEBA), and Humanities HEPS.`,
        hubTitle: 'Karnataka 2nd PUC Science, Commerce & Humanities Learning Hub',
        hubSubtitle: `Official DPUE Karnataka 2nd PUC syllabus (${KA_CLASS_12_COUNT} Chapters across 13 subjects) with concept notes, visual mind maps, quizzes, and practice exercises.`,
        syllabusTabLabel: `Karnataka 2nd PUC Syllabus (${KA_CLASS_12_COUNT} Chapters)`,
        subjects: KA_CLASS_12_SUBJECTS
      }
    }
  },
  ...REMAINING_BOARD_CURRICULUM_MAP
};

export const BOARD_SELECTOR_LIST: BoardCurriculumConfig[] = [
  BOARD_CURRICULUM_MAP['CBSE'],
  BOARD_CURRICULUM_MAP['Maharashtra Board'],
  BOARD_CURRICULUM_MAP['Telangana Board'],
  BOARD_CURRICULUM_MAP['CISCE'],
  BOARD_CURRICULUM_MAP['AP Board'],
  BOARD_CURRICULUM_MAP['Tamil Nadu Board'],
  BOARD_CURRICULUM_MAP['Karnataka Board'],
  ...Object.values(REMAINING_BOARD_CURRICULUM_MAP)
];

export function resolveBoardIdFromString(raw?: string | null): string {
  if (!raw) return 'Telangana Board';
  const lower = raw.toLowerCase();
  if (lower.includes('cbse')) return 'CBSE';
  if (lower.includes('cisce') || lower.includes('isc') || lower.includes('icse')) return 'CISCE';
  if (lower.includes('andhra') || lower.includes('bieap') || lower === 'ap board') return 'AP Board';
  if (lower.includes('maharashtra') || lower.includes('msbshse') || lower.includes('balbharati')) return 'Maharashtra Board';
  if (lower.includes('karnataka') || lower.includes('puc') || lower.includes('kseab')) return 'Karnataka Board';
  if (lower.includes('tamil') || lower.includes('tnscert')) return 'Tamil Nadu Board';
  if (lower.includes('telangana') || lower.includes('tsbie') || lower.includes('tgbie')) return 'Telangana Board';
  if (lower.includes('arunachal') || lower.includes('scertarunachal')) return 'Arunachal Pradesh Board';
  if (lower.includes('assam') || lower.includes('ahsec') || lower.includes('asseb')) return 'Assam Board';
  if (lower.includes('bihar') || lower.includes('bseb')) return 'Bihar Board';
  if (lower.includes('chhattisgarh') || lower.includes('cgbse')) return 'Chhattisgarh Board';
  if (lower.includes('goa') || lower.includes('gbshse')) return 'Goa Board';
  if (lower.includes('gujarat') || lower.includes('gseb')) return 'Gujarat Board';
  if (lower.includes('haryana') || lower.includes('bseh') || lower.includes('hbse')) return 'Haryana Board';
  if (lower.includes('himachal') || lower.includes('hpbose')) return 'Himachal Pradesh Board';
  if (lower.includes('jharkhand') || lower.includes('jac')) return 'Jharkhand Board';
  if (lower.includes('kerala') || lower.includes('dhse')) return 'Kerala Board';
  if (lower.includes('madhya') || lower.includes('mpbse')) return 'Madhya Pradesh Board';
  if (lower.includes('manipur') || lower.includes('cohsem')) return 'Manipur Board';
  if (lower.includes('meghalaya') || lower.includes('mbose')) return 'Meghalaya Board';
  if (lower.includes('mizoram') || lower.includes('mbse')) return 'Mizoram Board';
  if (lower.includes('nagaland') || lower.includes('nbse')) return 'Nagaland Board';
  if (lower.includes('odisha') || lower.includes('orissa') || lower.includes('chse')) return 'Odisha Board';
  if (lower.includes('punjab') || lower.includes('pseb')) return 'Punjab Board';
  if (lower.includes('rajasthan') || lower.includes('rbse')) return 'Rajasthan Board';
  if (lower.includes('sikkim') || lower.includes('sbse') || lower.includes('bsesikkim')) return 'Sikkim Board';
  if (lower.includes('tripura') || lower.includes('tbse')) return 'Tripura Board';
  if (lower.includes('uttarakhand') || lower.includes('ubse')) return 'Uttarakhand Board';
  if (lower.includes('uttar pradesh') || lower.includes('upmsp')) return 'Uttar Pradesh Board';
  if (lower.includes('west bengal') || lower.includes('wbchse')) return 'West Bengal Board';
  return 'Telangana Board';
}

export function getBoardConfig(
  boardId: string,
  classLevel: BoardClassLevel = 'Class 11'
): BoardCurriculumConfig {
  const base = BOARD_CURRICULUM_MAP[boardId] || BOARD_CURRICULUM_MAP['Telangana Board'];
  const cls = base.classes[classLevel] || base.classes['Class 11'];

  return {
    ...base,
    classLabel: cls.classDisplayName,
    academicYear: cls.academicYear,
    officialDocumentTitle: cls.officialDocumentTitle,
    sourceUrl: cls.sourceUrl,
    additionalSourceUrls: cls.additionalSourceUrls,
    hubTitle: cls.hubTitle,
    hubSubtitle: cls.hubSubtitle,
    syllabusTabLabel: cls.syllabusTabLabel,
    isAvailable: cls.isAvailable,
    unavailableReason: cls.unavailableReason,
    verificationNotes: cls.verificationNotes,
    subjects: cls.subjects
  };
}

/**
 * Returns the visual mind map strictly for the selected board, class, and chapter.
 * Never falls back to Telangana Board (TGBIE) content when another board or class is selected.
 */
export function getMindMapForBoardChapter(
  boardId: string,
  subject: SubjectCurriculumData | null,
  chapterNum: number,
  classLevel: BoardClassLevel = 'Class 11'
): ConceptMindMapData | null {
  if (!subject || !subject.chapters.length) return null;

  const chapterData = subject.chapters.find((c) => c.chapterNumber === chapterNum) || subject.chapters[0];
  if (!chapterData || !chapterData.conceptNotes || !chapterData.conceptNotes.length) {
    if (boardId === 'Telangana Board' && classLevel === 'Class 11') {
      return getMindMapForSubjectAndChapter(subject.subjectId, chapterNum);
    }
    return null;
  }

  const colors: ('amber' | 'emerald' | 'sky' | 'purple' | 'rose' | 'indigo' | 'teal' | 'coral')[] = [
    'amber',
    'emerald',
    'sky',
    'purple',
    'rose',
    'indigo',
    'teal',
    'coral'
  ];
  const icons = ['BookOpen', 'Hash', 'Grid', 'Layers', 'Combine', 'ShieldCheck', 'Zap', 'Sparkles'];
  const activeConfig = getBoardConfig(boardId, classLevel);

  return {
    id: `${boardId.toLowerCase().replace(/\s+/g, '_')}_${classLevel.toLowerCase().replace(/\s+/g, '_')}_${subject.subjectId}_ch${chapterData.chapterNumber}_mindmap`,
    chapterNumber: chapterData.chapterNumber,
    chapterName: chapterData.chapterName,
    subject: subject.subjectTitle,
    conceptHeading: `${chapterData.chapterName} — Visual Mind Map`,
    tagline: `${activeConfig.shortName} (${activeConfig.classLabel}) • Official Topics & Formulas`,
    centralIcon: 'BookOpen',
    summary: chapterData.introSimpleEnglish,
    branches: chapterData.conceptNotes.map((note, index) => ({
      id: `${subject.subjectId}_ch${chapterData.chapterNumber}_b${index + 1}`,
      title: note.conceptHeading,
      iconName: icons[index % icons.length],
      colorTheme: colors[index % colors.length],
      whatDoesItMean: note.simpleMeaning,
      exactDefinition: note.simpleMeaning,
      keyPoints: note.keyPoints,
      formula: note.formula,
      example: note.easyExample,
      commonMistakes: note.commonMistakes,
      realLifeApp: note.shortSummary
    }))
  };
}
