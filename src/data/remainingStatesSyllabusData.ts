import {
  BoardClassLevel,
  BoardCurriculumConfig,
  createBoardResources
} from './boardChapterBuilder';
import {
  ChapterLearningSuite,
  ConceptNoteItem,
  QuizQuestion,
  RealLifeApplication,
  SubjectCurriculumData
} from './mpcLearningHubData';

export interface RemainingStateMeta {
  boardId: string;
  stateName: string;
  boardCode: string;
  label: string;
  shortName: string;
  officialPortal: string;
  secondaryPortal?: string;
  class11Display: string;
  class12Display: string;
  syllabusSourceNote: string;
  regionalLanguage: 'Hindi' | 'Bengali' | 'Malayalam' | 'Gujarati' | 'Punjabi' | 'Odia' | 'Assamese' | 'Konkani';
  profileTrack:
    | 'wbchse'
    | 'kerala_dhse'
    | 'gujarat_gseb'
    | 'assam_ahsec'
    | 'odisha_chse'
    | 'punjab_pseb'
    | 'bihar_jac_eps'
    | 'hindi_heartland_ncert'
    | 'northern_himalayan_ncert'
    | 'northeast_scert_ncert'
    | 'goa_gbshse';
}

export const REMAINING_23_STATE_BOARDS: RemainingStateMeta[] = [
  {
    boardId: 'Arunachal Pradesh Board',
    stateName: 'Arunachal Pradesh',
    boardCode: 'SCERT Arunachal',
    label: 'Arunachal Pradesh (SCERT)',
    shortName: 'Arunachal Pradesh (+2 SCERT)',
    officialPortal: 'https://scertarunachal.nic.in/',
    class11Display: 'Class 11 (+2 Stage)',
    class12Display: 'Class 12 (+2 Stage)',
    syllabusSourceNote:
      'Official SCERT Arunachal Pradesh portal (scertarunachal.nic.in). Senior Secondary schools follow SCERT Arunachal / NCERT Class 11 & 12 curricula; state-specific language/elective circulars may be checked on the portal.',
    regionalLanguage: 'Hindi',
    profileTrack: 'northeast_scert_ncert'
  },
  {
    boardId: 'Assam Board',
    stateName: 'Assam',
    boardCode: 'AHSEC / ASSEB',
    label: 'Assam (AHSEC)',
    shortName: 'Assam HS (AHSEC)',
    officialPortal: 'https://ahsec.assam.gov.in/',
    class11Display: 'HS 1st Year (Class 11)',
    class12Display: 'HS 2nd Year (Class 12)',
    syllabusSourceNote:
      'Verified against AHSEC / ASSEB Assam Higher Secondary syllabus structure (ahsec.assam.gov.in), including distinct HS Commerce Finance (Banking & Financial Institutions), Accountancy, Business Studies, Science, and Arts.',
    regionalLanguage: 'Assamese',
    profileTrack: 'assam_ahsec'
  },
  {
    boardId: 'Bihar Board',
    stateName: 'Bihar',
    boardCode: 'BSEB / SCERT Bihar',
    label: 'Bihar (BSEB)',
    shortName: 'Bihar Intermediate (BSEB)',
    officialPortal: 'https://biharboardonline.bihar.gov.in/',
    secondaryPortal: 'https://scert.bihar.gov.in/',
    class11Display: 'Intermediate 1st Year (Class 11)',
    class12Display: 'Intermediate 2nd Year (Class 12)',
    syllabusSourceNote:
      'Aligned with Bihar School Examination Board (BSEB) & SCERT Bihar Intermediate (I.Sc., I.Com. with Entrepreneurship, and I.A.) syllabi published on scert.bihar.gov.in and biharboardonline.bihar.gov.in.',
    regionalLanguage: 'Hindi',
    profileTrack: 'bihar_jac_eps'
  },
  {
    boardId: 'Chhattisgarh Board',
    stateName: 'Chhattisgarh',
    boardCode: 'CGBSE / SCERT CG',
    label: 'Chhattisgarh (CGBSE)',
    shortName: 'Chhattisgarh (CGBSE)',
    officialPortal: 'https://cgbse.nic.in/',
    secondaryPortal: 'https://scert.cg.gov.in/',
    class11Display: 'Class 11 (Higher Secondary)',
    class12Display: 'Class 12 (Higher Secondary)',
    syllabusSourceNote:
      'Aligned with CGBSE & SCERT Chhattisgarh Class 11 & 12 Higher Secondary Science, Commerce, and Arts syllabi (scert.cg.gov.in, cgbse.nic.in).',
    regionalLanguage: 'Hindi',
    profileTrack: 'hindi_heartland_ncert'
  },
  {
    boardId: 'Goa Board',
    stateName: 'Goa',
    boardCode: 'GBSHSE',
    label: 'Goa (GBSHSE)',
    shortName: 'Goa HSSC (GBSHSE)',
    officialPortal: 'https://gbshse.in/',
    class11Display: 'Std XI (HSSC)',
    class12Display: 'Std XII (HSSC)',
    syllabusSourceNote:
      'Aligned with Goa Board of Secondary & Higher Secondary Education (gbshse.in) HSSC Std XI & XII Science, Commerce, and Arts curriculum.',
    regionalLanguage: 'Konkani',
    profileTrack: 'goa_gbshse'
  },
  {
    boardId: 'Gujarat Board',
    stateName: 'Gujarat',
    boardCode: 'GSEB',
    label: 'Gujarat (GSEB)',
    shortName: 'Gujarat HSC (GSEB)',
    officialPortal: 'https://www.gseb.org/',
    class11Display: 'Std 11 (Science / General)',
    class12Display: 'Std 12 (Science / General)',
    syllabusSourceNote:
      'Aligned with GSEB Gandhinagar (gseb.org) Group A/B/AB Science and General Stream subjects including Elements of Accounts, Organisation of Commerce & Management, Economics, and Commerce Statistics.',
    regionalLanguage: 'Gujarati',
    profileTrack: 'gujarat_gseb'
  },
  {
    boardId: 'Haryana Board',
    stateName: 'Haryana',
    boardCode: 'BSEH / HBSE',
    label: 'Haryana (HBSE)',
    shortName: 'Haryana Senior Sec. (HBSE)',
    officialPortal: 'https://bseh.org.in/',
    class11Display: 'Class 11 (Senior Secondary)',
    class12Display: 'Class 12 (Senior Secondary)',
    syllabusSourceNote:
      'Aligned with Board of School Education Haryana (bseh.org.in) Medical, Non-Medical, Commerce, and Humanities Senior Secondary syllabi.',
    regionalLanguage: 'Hindi',
    profileTrack: 'northern_himalayan_ncert'
  },
  {
    boardId: 'Himachal Pradesh Board',
    stateName: 'Himachal Pradesh',
    boardCode: 'HPBOSE',
    label: 'Himachal Pradesh (HPBOSE)',
    shortName: 'Himachal Pradesh (HPBOSE)',
    officialPortal: 'https://hpbose.org/',
    class11Display: '+1 (Class 11)',
    class12Display: '+2 (Class 12)',
    syllabusSourceNote:
      'Aligned with Himachal Pradesh Board of School Education (hpbose.org) +1 and +2 Medical, Non-Medical, Commerce, and Arts syllabi.',
    regionalLanguage: 'Hindi',
    profileTrack: 'northern_himalayan_ncert'
  },
  {
    boardId: 'Jharkhand Board',
    stateName: 'Jharkhand',
    boardCode: 'JAC',
    label: 'Jharkhand (JAC)',
    shortName: 'Jharkhand Inter (JAC)',
    officialPortal: 'https://jac.jharkhand.gov.in/',
    class11Display: 'Class 11 (Intermediate)',
    class12Display: 'Class 12 (Intermediate)',
    syllabusSourceNote:
      'Aligned with Jharkhand Academic Council (jac.jharkhand.gov.in) Intermediate I.Sc., I.Com. (including Entrepreneurship), and I.A. syllabi.',
    regionalLanguage: 'Hindi',
    profileTrack: 'bihar_jac_eps'
  },
  {
    boardId: 'Kerala Board',
    stateName: 'Kerala',
    boardCode: 'DHSE Kerala',
    label: 'Kerala (DHSE)',
    shortName: 'Kerala Plus One / Two (DHSE)',
    officialPortal: 'https://dhsekerala.gov.in/',
    class11Display: 'Plus One (Class 11)',
    class12Display: 'Plus Two (Class 12)',
    syllabusSourceNote:
      'Aligned with DHSE & SCERT Kerala (dhsekerala.gov.in) Plus One / Plus Two curriculum including Biology Science, Computer Science (C++/Data Structures/SQL), Commerce (Computer Application/Maths), and Humanities.',
    regionalLanguage: 'Malayalam',
    profileTrack: 'kerala_dhse'
  },
  {
    boardId: 'Madhya Pradesh Board',
    stateName: 'Madhya Pradesh',
    boardCode: 'MPBSE',
    label: 'Madhya Pradesh (MPBSE)',
    shortName: 'Madhya Pradesh (MPBSE)',
    officialPortal: 'https://www.mpbse.nic.in/',
    class11Display: 'Class 11 (Higher Secondary)',
    class12Display: 'Class 12 (Higher Secondary)',
    syllabusSourceNote:
      'Aligned with Board of Secondary Education Madhya Pradesh (mpbse.nic.in) Class 11 & 12 Science (Maths/Biology), Commerce, and Arts curricula.',
    regionalLanguage: 'Hindi',
    profileTrack: 'hindi_heartland_ncert'
  },
  {
    boardId: 'Manipur Board',
    stateName: 'Manipur',
    boardCode: 'COHSEM',
    label: 'Manipur (COHSEM)',
    shortName: 'Manipur HS (COHSEM)',
    officialPortal: 'https://www.cohsem.nic.in/',
    class11Display: 'Class 11 (HS First Year)',
    class12Display: 'Class 12 (HS Second Year)',
    syllabusSourceNote:
      'Aligned with Council of Higher Secondary Education Manipur (cohsem.nic.in) Class 11 & 12 Science, Commerce, and Arts syllabi; check portal for Manipur regional electives.',
    regionalLanguage: 'Hindi',
    profileTrack: 'northeast_scert_ncert'
  },
  {
    boardId: 'Meghalaya Board',
    stateName: 'Meghalaya',
    boardCode: 'MBOSE',
    label: 'Meghalaya (MBOSE)',
    shortName: 'Meghalaya HSSLC (MBOSE)',
    officialPortal: 'https://www.mbose.in/',
    class11Display: 'Class 11 (HSSLC)',
    class12Display: 'Class 12 (HSSLC)',
    syllabusSourceNote:
      'Aligned with Meghalaya Board of School Education (mbose.in) HSSLC Science, Commerce, and Arts syllabi; consult portal for state vocational/language electives.',
    regionalLanguage: 'Hindi',
    profileTrack: 'northeast_scert_ncert'
  },
  {
    boardId: 'Mizoram Board',
    stateName: 'Mizoram',
    boardCode: 'MBSE',
    label: 'Mizoram (MBSE)',
    shortName: 'Mizoram HSSLC (MBSE)',
    officialPortal: 'https://www.mbse.edu.in/',
    class11Display: 'Class 11 (HSSLC)',
    class12Display: 'Class 12 (HSSLC)',
    syllabusSourceNote:
      'Aligned with Mizoram Board of School Education (mbse.edu.in) HSSLC Science, Commerce, and Arts curricula.',
    regionalLanguage: 'Hindi',
    profileTrack: 'northeast_scert_ncert'
  },
  {
    boardId: 'Nagaland Board',
    stateName: 'Nagaland',
    boardCode: 'NBSE',
    label: 'Nagaland (NBSE)',
    shortName: 'Nagaland HSSLC (NBSE)',
    officialPortal: 'https://nbsenl.edu.in/',
    class11Display: 'Class 11 (HSSLC)',
    class12Display: 'Class 12 (HSSLC)',
    syllabusSourceNote:
      'Aligned with Nagaland Board of School Education (nbsenl.edu.in) HSSLC Science, Commerce, and Arts syllabi.',
    regionalLanguage: 'Hindi',
    profileTrack: 'northeast_scert_ncert'
  },
  {
    boardId: 'Odisha Board',
    stateName: 'Odisha',
    boardCode: 'CHSE Odisha',
    label: 'Odisha (CHSE)',
    shortName: 'Odisha +2 (CHSE)',
    officialPortal: 'https://chseodisha.nic.in/',
    class11Display: '+2 First Year (Class 11)',
    class12Display: '+2 Second Year (Class 12)',
    syllabusSourceNote:
      'Aligned with CHSE Odisha (chseodisha.nic.in) +2 Science, Commerce (Accountancy, Business Studies & Management, Business Math & Statistics), IT, and Arts curricula.',
    regionalLanguage: 'Odia',
    profileTrack: 'odisha_chse'
  },
  {
    boardId: 'Punjab Board',
    stateName: 'Punjab',
    boardCode: 'PSEB',
    label: 'Punjab (PSEB)',
    shortName: 'Punjab 10+2 (PSEB)',
    officialPortal: 'https://www.pseb.ac.in/',
    class11Display: '10+1 (Class 11)',
    class12Display: '10+2 (Class 12)',
    syllabusSourceNote:
      'Aligned with Punjab School Education Board (pseb.ac.in) 10+1 & 10+2 Non-Medical, Medical, Commerce, and Humanities (including History of Punjab) curricula.',
    regionalLanguage: 'Punjabi',
    profileTrack: 'punjab_pseb'
  },
  {
    boardId: 'Rajasthan Board',
    stateName: 'Rajasthan',
    boardCode: 'RBSE',
    label: 'Rajasthan (RBSE)',
    shortName: 'Rajasthan (RBSE)',
    officialPortal: 'https://rajeduboard.rajasthan.gov.in/',
    class11Display: 'Class 11 (Senior Sec.)',
    class12Display: 'Class 12 (Senior Sec.)',
    syllabusSourceNote:
      'Aligned with Board of Secondary Education Rajasthan (rajeduboard.rajasthan.gov.in) Class 11 & 12 Science, Commerce, and Arts syllabi.',
    regionalLanguage: 'Hindi',
    profileTrack: 'hindi_heartland_ncert'
  },
  {
    boardId: 'Sikkim Board',
    stateName: 'Sikkim',
    boardCode: 'SBSE',
    label: 'Sikkim (SBSE)',
    shortName: 'Sikkim Senior Sec. (SBSE)',
    officialPortal: 'https://bsesikkim.com/',
    class11Display: 'Class 11 (Senior Sec.)',
    class12Display: 'Class 12 (Senior Sec.)',
    syllabusSourceNote:
      'Aligned with Sikkim Board (bsesikkim.com) Senior Secondary Science, Commerce, and Humanities syllabi; consult portal for state elective papers.',
    regionalLanguage: 'Hindi',
    profileTrack: 'northeast_scert_ncert'
  },
  {
    boardId: 'Tripura Board',
    stateName: 'Tripura',
    boardCode: 'TBSE',
    label: 'Tripura (TBSE)',
    shortName: 'Tripura +2 (TBSE)',
    officialPortal: 'https://tbse.tripura.gov.in/',
    class11Display: 'Class 11 (+2 Stage)',
    class12Display: 'Class 12 (+2 Stage)',
    syllabusSourceNote:
      'Aligned with Tripura Board of Secondary Education (tbse.tripura.gov.in) Higher Secondary (+2 Stage) Science, Commerce, and Arts syllabi.',
    regionalLanguage: 'Bengali',
    profileTrack: 'northeast_scert_ncert'
  },
  {
    boardId: 'Uttar Pradesh Board',
    stateName: 'Uttar Pradesh',
    boardCode: 'UPMSP',
    label: 'Uttar Pradesh (UPMSP)',
    shortName: 'UP Board Inter (UPMSP)',
    officialPortal: 'https://upmsp.edu.in/',
    class11Display: 'Class 11 (Intermediate)',
    class12Display: 'Class 12 (Intermediate)',
    syllabusSourceNote:
      'Aligned with UPMSP Prayagraj (upmsp.edu.in) Intermediate Class 11 & 12 Science, Commerce (Lekhashastra & Vyapar Sangathan), and Arts curricula.',
    regionalLanguage: 'Hindi',
    profileTrack: 'hindi_heartland_ncert'
  },
  {
    boardId: 'Uttarakhand Board',
    stateName: 'Uttarakhand',
    boardCode: 'UBSE',
    label: 'Uttarakhand (UBSE)',
    shortName: 'Uttarakhand (UBSE)',
    officialPortal: 'https://ubse.uk.gov.in/',
    class11Display: 'Class 11 (Intermediate)',
    class12Display: 'Class 12 (Intermediate)',
    syllabusSourceNote:
      'Aligned with Uttarakhand Board of School Education (ubse.uk.gov.in) Class 11 & 12 Science, Commerce, and Humanities syllabi.',
    regionalLanguage: 'Hindi',
    profileTrack: 'northern_himalayan_ncert'
  },
  {
    boardId: 'West Bengal Board',
    stateName: 'West Bengal',
    boardCode: 'WBCHSE',
    label: 'West Bengal (WBCHSE)',
    shortName: 'West Bengal HS (WBCHSE)',
    officialPortal: 'https://wbchse.wb.gov.in/student/curriculum-syllabus/',
    class11Display: 'HS Class XI (Sem I & II)',
    class12Display: 'HS Class XII (Sem III & IV)',
    syllabusSourceNote:
      'Aligned directly with West Bengal Council of Higher Secondary Education (wbchse.wb.gov.in/student/curriculum-syllabus/) HS Science, Commerce (Accountancy, Business Studies, Costing & Taxation, Commercial Law & Auditing), Computer Science, and Arts.',
    regionalLanguage: 'Bengali',
    profileTrack: 'wbchse'
  }
];

interface ChapterSeed {
  num: number;
  name: string;
  unitLabel: string;
  simpleMeaning: string;
  keyTopics: string[];
  terms: Array<{ term: string; definition: string }>;
  formula?: string;
  example: string;
  mistake: string;
  realLifeScenario: string;
  whereUsed: string;
  everydayExample: string;
  careers: string;
  iconName: string;
}

function buildStateSubjectChapters(
  boardTag: string,
  boardDisplay: string,
  subjectTitle: string,
  seeds: ChapterSeed[]
): ChapterLearningSuite[] {
  const cleanSubj = subjectTitle.toLowerCase().replace(/[^a-z0-9]/g, '');

  return seeds.map((ch, sIdx) => {
    const prefix = `${boardTag}_${cleanSubj}_c${ch.num}`;
    const siblingSeeds = seeds.filter((x) => x.num !== ch.num);
    const altTopic1 = siblingSeeds[0]?.keyTopics[0] || siblingSeeds[0]?.name || 'Unrelated External Module';
    const altTopic2 = siblingSeeds[1]?.keyTopics[0] || siblingSeeds[1]?.name || 'Non-Syllabus Topic';
    const altTopic3 = siblingSeeds[2]?.keyTopics[0] || siblingSeeds[2]?.name || 'General Reference Topic';
    const altFormula1 = siblingSeeds[0]?.formula || `Rule of ${siblingSeeds[0]?.name || 'Chapter A'}`;
    const altFormula2 = siblingSeeds[1]?.formula || `Rule of ${siblingSeeds[1]?.name || 'Chapter B'}`;
    const altFormula3 = siblingSeeds[2]?.formula || `Rule of ${siblingSeeds[2]?.name || 'Chapter C'}`;

    // Multi-section, easy-English Concept Notes tailored to this exact board & chapter
    const conceptNotes: ConceptNoteItem[] = [
      {
        id: `${prefix}_n1`,
        conceptHeading: `${ch.name} — Meaning, Core Ideas & Vocabulary`,
        simpleMeaning: ch.simpleMeaning,
        keyPoints: ch.keyTopics,
        terminology: ch.terms,
        formula: ch.formula,
        easyExample: ch.example,
        commonMistakes: [ch.mistake],
        shortSummary: `${ch.unitLabel}: Master the meaning of ${ch.terms.map((t) => t.term).join(', ')} and practice applying them step by step.`
      },
      {
        id: `${prefix}_n2`,
        conceptHeading: `${ch.keyTopics[0] || ch.name} — Step-by-Step Guide & Solved Example`,
        simpleMeaning: `Breaks down "${ch.keyTopics[0] || ch.name}" in plain beginner-friendly language so you can solve ${boardDisplay} theory and numerical/application questions confidently.`,
        keyPoints: [
          `Focus Topic: ${ch.keyTopics[0] || ch.name}`,
          ...(ch.keyTopics.slice(1, 3)),
          `Practical Check: ${ch.everydayExample}`
        ],
        terminology: ch.terms.slice(0, 2),
        formula: ch.formula,
        easyExample: ch.example,
        commonMistakes: [
          ch.mistake,
          `Forgetting to connect ${ch.keyTopics[0] || ch.name} clearly to the final conclusion in board answers.`
        ],
        shortSummary: `Quick exam-ready guide for ${ch.keyTopics[0] || ch.name} under ${boardDisplay}.`
      },
      {
        id: `${prefix}_n3`,
        conceptHeading: `${ch.keyTopics[1] || ch.name} — Real-World Context & Board Revision`,
        simpleMeaning: `Shows why ${ch.name} matters outside the textbook and highlights the key points examiners test in ${boardDisplay} ${subjectTitle}.`,
        keyPoints: [
          `Application Area: ${ch.whereUsed}`,
          ...(ch.keyTopics.slice(2)),
          `Key Revision Formula / Rule: ${ch.formula || ch.terms[0]?.definition || ch.name}`
        ],
        terminology: ch.terms.slice(-1),
        formula: ch.formula,
        easyExample: ch.everydayExample,
        commonMistakes: [
          'Memorizing statements word-for-word without understanding how they work in an everyday example.'
        ],
        shortSummary: `${ch.name} links classroom concepts directly to ${ch.whereUsed}.`
      }
    ];

    const realLifeUses: RealLifeApplication[] = [
      {
        title: `Practical & Industry Use of ${ch.name}`,
        scenario: ch.realLifeScenario,
        whatIsItUsedFor: `Used to understand and apply ${ch.keyTopics.slice(0, 2).join(' and ')} to solve real-world problems in ${subjectTitle}.`,
        whereIsItUsed: ch.whereUsed,
        relatableExample: ch.everydayExample,
        howIsItApplied: `Identify the situation clearly, apply ${ch.formula || ch.terms[0]?.term || ch.name}, and verify the result step by step.`,
        industriesAndCareers: ch.careers,
        iconName: ch.iconName
      }
    ];

    // Chapter-based MCQs mixing conceptual & application questions strictly from this chapter
    const rawQuizzes: Array<{
      question: string;
      correct: string;
      wrongs: [string, string, string];
      explanation: string;
      difficulty: 'Easy' | 'Medium' | 'Challenging';
    }> = [
      {
        question: `In ${boardDisplay} ${subjectTitle} Chapter ${ch.num} (${ch.name}), which topic is directly studied?`,
        correct: ch.keyTopics[0] || ch.name,
        wrongs: [altTopic1, altTopic2, altTopic3],
        explanation: `"${ch.keyTopics[0] || ch.name}" is a core syllabus topic inside Chapter ${ch.num}: ${ch.name}.`,
        difficulty: 'Easy'
      },
      {
        question: `What does "${ch.terms[0]?.term || ch.name}" mean in the context of ${ch.name}?`,
        correct: ch.terms[0]?.definition || ch.simpleMeaning,
        wrongs: [
          siblingSeeds[0]?.terms[0]?.definition || `Definition belonging specifically to ${altTopic1}.`,
          siblingSeeds[1]?.terms[0]?.definition || `Rule belonging specifically to ${altTopic2}.`,
          'An unrelated historical administrative term outside this chapter.'
        ],
        explanation: `In ${ch.name}, ${ch.terms[0]?.term || ch.name} means: ${ch.terms[0]?.definition || ch.simpleMeaning}`,
        difficulty: 'Easy'
      },
      {
        question: ch.formula
          ? `Which key rule, equation, or principle belongs to ${ch.name} (${subjectTitle})?`
          : `Which statement best explains the main idea of ${ch.name}?`,
        correct: ch.formula || ch.simpleMeaning,
        wrongs: ch.formula ? [altFormula1, altFormula2, altFormula3] : [
          siblingSeeds[0]?.simpleMeaning || `Concept exclusively from ${altTopic1}.`,
          siblingSeeds[1]?.simpleMeaning || `Concept exclusively from ${altTopic2}.`,
          'A random statement with zero connection to this subject.'
        ],
        explanation: ch.formula
          ? `${ch.formula} is the governing rule for ${ch.name}.`
          : ch.simpleMeaning,
        difficulty: 'Medium'
      },
      {
        question: `Where is "${ch.name}" genuinely applied in everyday life or modern industry?`,
        correct: ch.whereUsed,
        wrongs: [
          'Only in ancient fictional storytelling with no practical use',
          'Exclusively for memorizing dates without any technical or business application',
          'Never used outside classroom tests in any career'
        ],
        explanation: `${ch.everydayExample} This shows how ${ch.name} is applied in ${ch.whereUsed}.`,
        difficulty: 'Medium'
      },
      {
        question: `When answering exam questions on ${ch.name}, which common student mistake should you avoid?`,
        correct: ch.mistake,
        wrongs: [
          'Writing definitions clearly with proper units or labels',
          'Checking each intermediate step against the question conditions',
          'Illustrating the concept with a clean textbook or practical example'
        ],
        explanation: `Avoiding "${ch.mistake}" prevents unnecessary mark deductions in ${boardDisplay} exams.`,
        difficulty: 'Challenging'
      }
    ];

    const quizQuestions: QuizQuestion[] = rawQuizzes.map((rq, qIdx) => {
      const targetPos = (sIdx + ch.num + qIdx) % 4;
      const uniqueWrongs = Array.from(new Set(rq.wrongs.filter((w) => w && w !== rq.correct)));
      while (uniqueWrongs.length < 3) {
        uniqueWrongs.push(`Unrelated ${subjectTitle} concept option ${uniqueWrongs.length + 1}`);
      }
      const opts: string[] = [];
      let wPtr = 0;
      for (let slot = 0; slot < 4; slot++) {
        if (slot === targetPos) opts.push(rq.correct);
        else opts.push(uniqueWrongs[wPtr++]);
      }
      return {
        id: `${prefix}_q${qIdx + 1}`,
        question: rq.question,
        options: opts,
        correctAnswerIndex: targetPos,
        explanation: rq.explanation,
        difficulty: rq.difficulty
      };
    });

    return {
      chapterNumber: ch.num,
      chapterName: ch.name,
      introSimpleEnglish: `${boardDisplay} ${subjectTitle} — ${ch.unitLabel} • Chapter ${ch.num}: ${ch.simpleMeaning}`,
      conceptNotes,
      realLifeUses,
      quizQuestions,
      practiceProblems: [
        {
          id: `${prefix}_p1`,
          title: `${boardDisplay} Guided Exercise: ${ch.name}`,
          category: 'Concept-Based',
          problemText: `Define ${ch.terms[0]?.term || ch.name}, explain ${ch.keyTopics.slice(0, 2).join(' and ')}, and work through: ${ch.example}`,
          hintStepByStep: [
            `Start with the clear meaning: ${ch.terms[0]?.definition || ch.simpleMeaning}`,
            ch.formula ? `Write down the rule/formula: ${ch.formula}` : `List the main steps for ${ch.keyTopics[0] || ch.name}.`,
            `Check against common pitfall: avoid "${ch.mistake}".`
          ],
          fullExplanation: `${ch.example} Remember: ${ch.terms[0]?.definition || ch.simpleMeaning}`,
          finalAnswer: ch.formula || ch.everydayExample
        }
      ],
      miniProjects: [
        {
          id: `${prefix}_mp1`,
          title: `${ch.name} — Concept & Real-Life Revision Card`,
          objective: `Summarize ${ch.name} (${subjectTitle}) with key definitions, formulas/rules, and one real-life application.`,
          materialsRequired: ['Notebook or A4 paper', 'Highlighter'],
          steps: [
            `Write the core meaning of ${ch.terms.map((t) => t.term).join(' & ')}.`,
            `Connect ${ch.keyTopics.slice(0, 3).join(', ')} in a branching diagram.`,
            `Add the real-life example: ${ch.everydayExample}`
          ],
          expectedOutcome: `A fast 3-minute revision card tailored for ${boardDisplay} ${subjectTitle}.`
        }
      ],
      learningResources: createBoardResources(boardTag, boardDisplay, subjectTitle, ch.num, ch.name)
    };
  });
}

// ============================================================================
// CORE CURATED CHAPTER CATALOGS BY STATE BOARD PROFILE (CLASS 11 & CLASS 12)
// ============================================================================

const MATH_11_SEEDS: ChapterSeed[] = [
  {
    num: 1,
    name: 'Sets, Relations and Functions',
    unitLabel: 'Unit I: Sets & Functions',
    simpleMeaning: 'A Set is a well-defined collection of distinct items, while Relations and Functions pair elements from one set to another.',
    keyTopics: ['Roster & Set-Builder Forms', 'Subsets, Union, Intersection & Complement', 'Cartesian Product & Relations', 'Domain, Codomain & Functions'],
    terms: [
      { term: 'Subset (A ⊆ B)', definition: 'Every item in set A also belongs to set B.' },
      { term: 'Function', definition: 'A rule where every input x has exactly one output f(x).' }
    ],
    formula: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)',
    example: 'If 30 students like Maths, 25 like Physics, and 10 like both, students liking at least one = 30 + 25 − 10 = 45.',
    mistake: 'Treating a one-to-many relation as a valid function or double-counting elements in A ∩ B.',
    realLifeScenario: 'Databases and search engines use set intersections and unions to filter products by multiple tags at once.',
    whereUsed: 'SQL Database Queries, Recommendation Systems, & Software Logic',
    everydayExample: 'Filtering an e-commerce store by "Under ₹1000" AND "4+ Star Rating" computes a set intersection.',
    careers: 'Data Scientists, Software Engineers, Database Architects',
    iconName: 'Grid'
  },
  {
    num: 2,
    name: 'Trigonometric Functions',
    unitLabel: 'Unit I: Trigonometry',
    simpleMeaning: 'Trigonometry extends acute-triangle ratios to any angle measured in radians using the unit circle.',
    keyTopics: ['Degree & Radian Measure', 'Unit Circle & Sign by Quadrant', 'Compound Angle Identities', 'Trigonometric Graphs & Equations'],
    terms: [
      { term: 'Radian', definition: 'The angle made at a circle center by an arc equal in length to its radius.' },
      { term: 'Periodicity', definition: 'Repeating wave behavior of sine and cosine every 2π radians.' }
    ],
    formula: 'sin²θ + cos²θ = 1 ; sin(A ± B) = sinA cosB ± cosA sinB',
    example: 'Convert 60° to radians: 60 × (π / 180) = π / 3 radians.',
    mistake: 'Using degrees in radian-only formulas like arc length l = rθ.',
    realLifeScenario: 'Radio signals, alternating electric current, and GPS satellites rely on sine and cosine waves.',
    whereUsed: 'Electrical Engineering, Architecture, Audio Signal Processing, Navigation',
    everydayExample: 'A music equalizer displays sound waves built from combinations of sine and cosine curves.',
    careers: 'Civil Engineers, Telecom Engineers, Acoustics Designers',
    iconName: 'Compass'
  },
  {
    num: 3,
    name: 'Complex Numbers and Quadratic Equations',
    unitLabel: 'Unit II: Algebra',
    simpleMeaning: 'Complex numbers introduce i = √(−1) so every quadratic equation has solutions even when its discriminant is negative.',
    keyTopics: ['Imaginary Unit i & Powers', 'Real & Imaginary Parts (a + ib)', 'Modulus & Conjugate', 'Quadratic Roots with Δ < 0'],
    terms: [
      { term: 'Complex Conjugate', definition: 'For z = a + ib, its conjugate is z̄ = a − ib.' },
      { term: 'Modulus |z|', definition: 'Distance from origin to (a, b): √(a² + b²).' }
    ],
    formula: 'i² = −1 ; x = (−b ± √(b² − 4ac)) / 2a',
    example: 'Solve x² + 9 = 0 → x² = −9 → x = ±3i.',
    mistake: 'Writing √(−4) × √(−9) = √36 = +6 instead of (2i)(3i) = −6.',
    realLifeScenario: 'Electrical engineers use complex impedance (R + jX) to analyze AC power grids cleanly.',
    whereUsed: 'AC Electrical Circuits, Control Systems, Signal Filtering',
    everydayExample: 'Smartphone Wi-Fi and Bluetooth chips process signal amplitude and phase together as complex numbers.',
    careers: 'Electrical Engineers, Aerospace Control Specialists, Applied Mathematicians',
    iconName: 'Hash'
  },
  {
    num: 4,
    name: 'Permutations, Combinations & Binomial Theorem',
    unitLabel: 'Unit II: Combinatorics',
    simpleMeaning: 'Counting techniques measure how many ways items can be arranged (order matters) or chosen (order does not matter).',
    keyTopics: ['Fundamental Counting Principle', 'Permutations nPr', 'Combinations nCr', 'Binomial Expansion (a + b)ⁿ'],
    terms: [
      { term: 'Permutation', definition: 'An ordered arrangement where sequence matters (PIN codes).' },
      { term: 'Combination', definition: 'A selection where order does not matter (choosing a committee).' }
    ],
    formula: 'nPr = n! / (n − r)! ; nCr = n! / (r!(n − r)!)',
    example: 'Choosing 2 captains from 5 players: 5C2 = (5 × 4) / (2 × 1) = 10 teams.',
    mistake: 'Using nPr when choosing unordered groups or forgetting 0! = 1.',
    realLifeScenario: 'Password security, lottery odds, and genetics probabilities rely on counting combinations.',
    whereUsed: 'Cybersecurity, Operations Research, Genetics & Statistics',
    everydayExample: 'Calculating why an 8-character mixed password takes far longer to crack than a 4-digit PIN.',
    careers: 'Security Analysts, Actuaries, Quantitative Analysts',
    iconName: 'Combine'
  },
  {
    num: 5,
    name: 'Sequences, Straight Lines & Conic Sections',
    unitLabel: 'Unit III: Coordinate Geometry',
    simpleMeaning: 'Algebraic equations represent straight lines, circles, parabolas, ellipses, and hyperbolas on the x–y coordinate plane.',
    keyTopics: ['Arithmetic & Geometric Progressions', 'Slope & Forms of a Straight Line', 'Circle & Parabola Equations', 'Ellipse & Hyperbola Geometry'],
    terms: [
      { term: 'Slope (m)', definition: 'Steepness of a line: (y₂ − y₁) / (x₂ − x₁).' },
      { term: 'Geometric Progression', definition: 'Sequence where each term is multiplied by a fixed ratio r.' }
    ],
    formula: 'y − y₁ = m(x − x₁) ; (x − h)² + (y − k)² = r²',
    example: 'A line with slope 2 passing through (1, 3) has equation y − 3 = 2(x − 1) ⇒ y = 2x + 1.',
    mistake: 'Swapping rise (Δy) and run (Δx) when calculating slope.',
    realLifeScenario: 'Satellite dish antennas use parabolic reflectors so incoming signals bounce to one focus.',
    whereUsed: 'Satellite Dishes, Architecture Arches, Computer Graphics, Orbital Mechanics',
    everydayExample: 'Car headlights place a bulb at the focus of a parabolic mirror to shine a straight beam.',
    careers: 'CAD Designers, Optical Engineers, Game Developers',
    iconName: 'Layers'
  },
  {
    num: 6,
    name: 'Limits, Derivatives, Statistics & Probability',
    unitLabel: 'Unit IV–V: Calculus & Statistics',
    simpleMeaning: 'Derivatives measure instantaneous rate of change (slope of a curve), while Statistics and Probability measure data spread and uncertainty.',
    keyTopics: ['Intuitive Meaning of Limits', 'Standard Derivatives (xⁿ, sin x)', 'Variance & Standard Deviation', 'Sample Space & Event Probability'],
    terms: [
      { term: 'Derivative f′(x)', definition: 'Instantaneous rate of change or slope of the tangent at x.' },
      { term: 'Standard Deviation', definition: 'Average spread of data values around the mean.' }
    ],
    formula: 'd/dx(xⁿ) = n·xⁿ⁻¹ ; P(E) = n(E) / n(S)',
    example: 'If distance s(t) = 5t², instantaneous velocity v(t) = ds/dt = 10t.',
    mistake: 'Confusing average speed over an interval with instantaneous derivative at a moment.',
    realLifeScenario: 'Weather models, speedometer readings, and quality-control tolerances use calculus and variance.',
    whereUsed: 'Physics Motion Modeling, Financial Risk Analysis, Weather Forecasting',
    everydayExample: 'A car speedometer reads the derivative of distance covered with respect to time right now.',
    careers: 'Data Analysts, Economists, Engineers, Meteorologists',
    iconName: 'PieChart'
  }
];

const MATH_12_SEEDS: ChapterSeed[] = [
  {
    num: 1,
    name: 'Relations, Functions & Inverse Trigonometry',
    unitLabel: 'Unit I: Functions',
    simpleMeaning: 'Examines one-one and onto functions that can be reversed, along with principal value branches of inverse trig functions.',
    keyTopics: ['Reflexive, Symmetric & Transitive Relations', 'One-One (Injective) & Onto (Surjective)', 'Composition & Inverse Functions', 'Principal Values of sin⁻¹x & tan⁻¹x'],
    terms: [
      { term: 'Bijective Function', definition: 'A function that is both one-one and onto, so its inverse exists.' },
      { term: 'Principal Branch', definition: 'Restricted range (like [−π/2, π/2] for sin⁻¹x) making the inverse single-valued.' }
    ],
    formula: 'sin⁻¹(sin x) = x for x ∈ [−π/2, π/2]',
    example: 'sin⁻¹(1/2) = π/6 because sin(π/6) = 1/2 and π/6 lies inside [−π/2, π/2].',
    mistake: 'Forgetting to check principal value intervals when simplifying sin⁻¹(sin(5π/6)).',
    realLifeScenario: 'Robotic arms use inverse trigonometry to calculate exact joint angles from target hand coordinates.',
    whereUsed: 'Robotics Inverse Kinematics, Surveying, Encryption Systems',
    everydayExample: 'A robotic welding arm computes joint angles via arctan(y/x) to reach an exact spot on a car frame.',
    careers: 'Robotics Engineers, Cryptographers, Mechanical Designers',
    iconName: 'Compass'
  },
  {
    num: 2,
    name: 'Matrices and Determinants',
    unitLabel: 'Unit II: Linear Algebra',
    simpleMeaning: 'Matrices organize numbers in rectangular grids to solve multi-variable systems cleanly using determinants and inverses.',
    keyTopics: ['Matrix Addition & Multiplication', 'Transpose, Symmetric & Skew-Symmetric', 'Determinant Expansion & Properties', 'Adjoint, Inverse & Solving AX = B'],
    terms: [
      { term: 'Determinant |A|', definition: 'A single number calculated from a square matrix showing if it is invertible (|A| ≠ 0).' },
      { term: 'Matrix Inverse A⁻¹', definition: 'A⁻¹ = adj(A) / |A| used to solve linear systems.' }
    ],
    formula: 'AX = B ⇒ X = A⁻¹B (when |A| ≠ 0)',
    example: 'For A = [[2, 1], [1, 3]], |A| = (2×3) − (1×1) = 5 ≠ 0, so A⁻¹ exists.',
    mistake: 'Assuming matrix multiplication commutes (AB ≠ BA in general).',
    realLifeScenario: '3D video games, neural networks, and airline scheduling run millions of matrix multiplications per second.',
    whereUsed: 'Computer Graphics, Machine Learning, Circuit Mesh Analysis',
    everydayExample: 'Rotating and zooming a 3D map on your phone multiplies vertex coordinates by transformation matrices.',
    careers: 'AI/ML Engineers, Graphics Programmers, Structural Engineers',
    iconName: 'Grid'
  },
  {
    num: 3,
    name: 'Continuity, Differentiability & Applications of Derivatives',
    unitLabel: 'Unit III: Differential Calculus',
    simpleMeaning: 'Analyzes unbroken curves, chain-rule differentiation, increasing/decreasing behavior, and finding maxima or minima.',
    keyTopics: ['Continuity & Differentiability', 'Chain Rule, Implicit & Logarithmic Diff.', 'Increasing/Decreasing Functions', 'Maxima, Minima & Rate of Change'],
    terms: [
      { term: 'Critical Point', definition: 'A point where f′(x) = 0 or undefined, marking possible peaks or valleys.' },
      { term: 'Chain Rule', definition: 'd/dx[f(g(x))] = f′(g(x)) · g′(x).' }
    ],
    formula: 'f′(c) = 0 & f″(c) < 0 ⇒ Local Maximum',
    example: 'To maximize f(x) = −x² + 6x, set f′(x) = −2x + 6 = 0 ⇒ x = 3 (f″(3) = −2 < 0).',
    mistake: 'Forgetting to multiply by the inner derivative when applying the chain rule.',
    realLifeScenario: 'Factories minimize packaging material costs and airlines optimize fuel burn using maxima/minima.',
    whereUsed: 'Manufacturing Optimization, Economics Profit Maximization, Control Theory',
    everydayExample: 'Designing a cylindrical tin can that holds 500 ml using the smallest possible sheet of metal.',
    careers: 'Industrial Engineers, Quantitative Economists, Operations Managers',
    iconName: 'Sparkles'
  },
  {
    num: 4,
    name: 'Integrals & Differential Equations',
    unitLabel: 'Unit III: Integral Calculus',
    simpleMeaning: 'Integration reverses differentiation to compute total accumulation and areas under curves, solving differential equations.',
    keyTopics: ['Indefinite Integrals by Substitution & Parts', 'Definite Integrals & Fundamental Theorem', 'Area Under Bounded Curves', 'Order, Degree & Variable Separable DEs'],
    terms: [
      { term: 'Definite Integral ∫ₐᵇ f(x)dx', definition: 'Signed net area under y = f(x) from x = a to x = b.' },
      { term: 'Differential Equation', definition: 'An equation connecting a quantity with its rate of change (dy/dx).' }
    ],
    formula: '∫ₐᵇ f(x)dx = F(b) − F(a)',
    example: '∫₀² 3x² dx = [x³]₀² = 8 − 0 = 8.',
    mistake: 'Omitting "+ C" in indefinite integrals or treating signed negative areas below x-axis without absolute values.',
    realLifeScenario: 'Medicine dosage decay, population growth, and rocket fuel burn integrate rates over time.',
    whereUsed: 'Aerospace Engineering, Pharmacokinetics, Civil Volume Estimation',
    everydayExample: 'Calculating total water flowing into a reservoir over 6 hours when inflow speed changes every minute.',
    careers: 'Aerospace Engineers, Pharmacologists, Quantitative Researchers',
    iconName: 'Combine'
  },
  {
    num: 5,
    name: 'Vectors and 3D Geometry',
    unitLabel: 'Unit IV: Vectors & 3D',
    simpleMeaning: 'Vectors carry both magnitude and direction in 3D space, describing lines, angles, and shortest distances.',
    keyTopics: ['Vector Addition & Unit Vectors', 'Scalar (Dot) & Vector (Cross) Products', 'Direction Cosines & Ratios', 'Equation of Line & Shortest Distance in 3D'],
    terms: [
      { term: 'Dot Product (a · b)', definition: '|a||b|cosθ; equals zero when two non-zero vectors are perpendicular.' },
      { term: 'Cross Product (a × b)', definition: 'Produces a vector perpendicular to both a and b with magnitude |a||b|sinθ.' }
    ],
    formula: 'a · b = |a||b|cosθ ; Work W = F · d',
    example: 'If a = 2i + j and b = i − 2j, a · b = 2(1) + 1(−2) = 0, so a and b are perpendicular.',
    mistake: 'Confusing the scalar dot product with the vector cross product.',
    realLifeScenario: 'Drones, aircraft autopilots, and bridges resolve wind, lift, and gravity forces in 3D vectors.',
    whereUsed: 'Aviation, Robotics Navigation, Structural Load Analysis, 3D Animation',
    everydayExample: 'A drone balancing wind force and propeller thrust in x, y, and z axes to hover steadily.',
    careers: 'Drone & Flight Engineers, Civil Designers, 3D Graphics Engineers',
    iconName: 'Compass'
  },
  {
    num: 6,
    name: 'Linear Programming & Probability',
    unitLabel: 'Unit V–VI: Optimization & Chance',
    simpleMeaning: 'Linear Programming maximizes profit or minimizes cost under resource limits, while Conditional Probability updates chances given new evidence.',
    keyTopics: ['Feasible Region & Corner-Point Method', 'Conditional Probability P(A|B)', 'Bayes’ Theorem', 'Random Variables & Probability Distributions'],
    terms: [
      { term: 'Feasible Region', definition: 'Shaded region satisfying all linear inequality constraints simultaneously.' },
      { term: 'Conditional Probability P(A|B)', definition: 'Probability of A occurring knowing B has already occurred.' }
    ],
    formula: 'P(A|B) = P(A ∩ B) / P(B)',
    example: 'Test Z = 4x + 3y at corner points of constraints to find the highest profit combination.',
    mistake: 'Assuming P(A|B) equals P(B|A) without applying Bayes’ Theorem.',
    realLifeScenario: 'Medical tests, spam filters, and delivery fleet routing rely on Bayes’ Theorem and Linear Programming.',
    whereUsed: 'Supply Chain Logistics, Medical Diagnostics, Machine Learning Classifiers',
    everydayExample: 'Email spam filters update the chance a message is spam whenever specific words appear.',
    careers: 'Supply Chain Analysts, Biostatisticians, Data Scientists',
    iconName: 'PieChart'
  }
];

const PHYSICS_11_SEEDS: ChapterSeed[] = [
  {
    num: 1,
    name: 'Units, Measurements and Motion in a Plane',
    unitLabel: 'Unit I: Kinematics',
    simpleMeaning: 'Measures physical quantities accurately using SI units and dimensions, then analyzes motion along straight lines and curved projectile paths.',
    keyTopics: ['SI Units & Dimensional Analysis', 'Speed, Velocity & Uniform Acceleration', 'Kinematic Graphs (v-t, x-t)', 'Vectors & Projectile Motion'],
    terms: [
      { term: 'Dimensional Formula', definition: 'Expresses a derived unit in powers of [M], [L], and [T].' },
      { term: 'Projectile Motion', definition: '2D curved flight under gravity with constant horizontal velocity.' }
    ],
    formula: 'v = u + at ; s = ut + ½at² ; Range R = u² sin(2θ) / g',
    example: 'A ball thrown at 20 m/s at 45° achieves maximum horizontal range R = 400 / 9.8 ≈ 40.8 m.',
    mistake: 'Mixing non-SI units like km/h directly with m/s² without converting (× 5/18).',
    realLifeScenario: 'Sports analytics, satellite launches, and self-driving car braking distances use kinematics.',
    whereUsed: 'Automotive Safety, Sports Biomechanics, Metrology Labs',
    everydayExample: 'Calculating safe stopping distance on a wet highway from speed and deceleration.',
    careers: 'Mechanical Engineers, Robotics Engineers, Physicists',
    iconName: 'Zap'
  },
  {
    num: 2,
    name: 'Laws of Motion, Work, Energy and Power',
    unitLabel: 'Unit II: Dynamics & Energy',
    simpleMeaning: 'Forces explain why motion changes (Newton’s Laws), while Energy and Work track how force over distance transforms motion.',
    keyTopics: ['Newton’s First, Second & Third Laws', 'Linear Momentum & Impulse', 'Static vs Kinetic Friction', 'Work–Energy Theorem & Conservation of Energy'],
    terms: [
      { term: 'Momentum (p)', definition: 'Quantity of motion p = mv, conserved in isolated collisions.' },
      { term: 'Work (W)', definition: 'Energy transferred by force F over displacement s: F·s cosθ.' }
    ],
    formula: 'F = ma ; KE = ½mv² ; W = ΔKE',
    example: 'A 2 kg object accelerated at 3 m/s² requires net force F = 2 × 3 = 6 N.',
    mistake: 'Thinking action and reaction forces cancel out (they act on two DIFFERENT objects).',
    realLifeScenario: 'Seatbelts, airbags, roller coasters, and hydroelectric turbines are engineered using impulse and energy conservation.',
    whereUsed: 'Automobile Crash Safety, Renewable Energy, Mechanical Design',
    everydayExample: 'Airbags extend collision stopping time Δt, reducing peak force F = Δp/Δt on passengers.',
    careers: 'Automotive Engineers, Energy Systems Engineers, Structural Analysts',
    iconName: 'Zap'
  },
  {
    num: 3,
    name: 'Rotational Motion and Gravitation',
    unitLabel: 'Unit III: Rotation & Gravity',
    simpleMeaning: 'Extends linear mechanics to spinning rigid bodies (torque, moment of inertia) and planetary orbits under universal gravity.',
    keyTopics: ['Center of Mass & Torque', 'Moment of Inertia & Angular Momentum', 'Newton’s Law of Gravitation', 'Orbital & Escape Velocity, Kepler’s Laws'],
    terms: [
      { term: 'Torque (τ)', definition: 'Turning effect of force around an axis: τ = r F sinθ.' },
      { term: 'Escape Velocity', definition: 'Minimum launch speed (~11.2 km/s on Earth) needed to leave gravity forever.' }
    ],
    formula: 'τ = Iα ; F = G m₁m₂ / r² ; vₑ = √(2GM / R)',
    example: 'Pushing a door near the handle (large r) takes far less force than pushing near the hinges.',
    mistake: 'Assuming mass alone decides rotation speed instead of mass distribution (Moment of Inertia I).',
    realLifeScenario: 'Spinning figure skaters, wrenches, GPS satellites, and space missions use angular momentum and orbital mechanics.',
    whereUsed: 'Spacecraft Orbits, Mechanical Tools, Wind Turbines',
    everydayExample: 'Geostationary TV/weather satellites stay over one spot by matching Earth’s 24-hour orbital period.',
    careers: 'Aerospace Engineers, Astrophysicists, Mechanical Engineers',
    iconName: 'Compass'
  },
  {
    num: 4,
    name: 'Properties of Matter and Thermodynamics',
    unitLabel: 'Unit IV: Matter & Heat',
    simpleMeaning: 'Explores elasticity and fluid pressure/flow, followed by heat transfer, thermodynamic work, and engine efficiency.',
    keyTopics: ['Stress, Strain & Young’s Modulus', 'Pascal’s Law & Bernoulli’s Principle', 'First & Second Laws of Thermodynamics', 'Isothermal & Adiabatic Processes'],
    terms: [
      { term: 'Bernoulli’s Principle', definition: 'Faster fluid speed lowers static fluid pressure along a streamline.' },
      { term: 'First Law of Thermodynamics', definition: 'Heat supplied equals increase in internal energy plus work done: ΔQ = ΔU + ΔW.' }
    ],
    formula: 'ΔQ = ΔU + PΔV ; Efficiency η = 1 − T₂/T₁',
    example: 'Hydraulic car lifts use Pascal’s Law so small input force on a narrow piston lifts heavy cars.',
    mistake: 'Using Celsius instead of Kelvin (K = °C + 273) inside thermal efficiency or gas formulas.',
    realLifeScenario: 'Airplane wings, hydraulic brakes, refrigerators, and power plant turbines operate on fluid & thermal laws.',
    whereUsed: 'Aviation Aerodynamics, HVAC & Refrigeration, Power Generation',
    everydayExample: 'Air rushing faster over a curved airplane wing lowers top pressure, creating upward lift.',
    careers: 'Aerodynamics Engineers, HVAC Engineers, Thermal Power Engineers',
    iconName: 'Flame'
  },
  {
    num: 5,
    name: 'Kinetic Theory, Oscillations and Waves',
    unitLabel: 'Unit V: Oscillations & Sound',
    simpleMeaning: 'Connects gas temperature to molecular speed, then explains repeating back-and-forth motion (SHM) and travelling sound waves.',
    keyTopics: ['Kinetic Pressure & RMS Speed', 'Simple Harmonic Motion (SHM)', 'Simple Pendulum Time Period', 'Transverse vs Longitudinal Waves & Beats'],
    terms: [
      { term: 'Simple Harmonic Motion', definition: 'Restoring force/acceleration always points toward mean position proportional to displacement.' },
      { term: 'Resonance', definition: 'Large vibration amplitude when driving frequency matches natural frequency.' }
    ],
    formula: 'T = 2π √(l / g) ; v = fλ',
    example: 'If sound wave speed is 340 m/s and frequency is 170 Hz, wavelength λ = 340 / 170 = 2 m.',
    mistake: 'Thinking pendulum time period depends on bob mass (it depends on length l and gravity g).',
    realLifeScenario: 'Musical instruments, earthquake-resistant bridges, and ultrasound medical imaging use oscillations and waves.',
    whereUsed: 'Acoustics, Medical Ultrasound, Seismic Structural Design',
    everydayExample: 'Tuning a guitar adjusts string tension to change wave speed and match exact musical pitch.',
    careers: 'Acoustic Engineers, Ultrasound Technologists, Structural Engineers',
    iconName: 'Zap'
  }
];

const PHYSICS_12_SEEDS: ChapterSeed[] = [
  {
    num: 1,
    name: 'Electrostatics and Capacitance',
    unitLabel: 'Unit I: Electrostatics',
    simpleMeaning: 'Studies stationary electric charges, electric field lines, voltage (potential), and energy stored inside capacitors.',
    keyTopics: ['Coulomb’s Law & Electric Field', 'Gauss’s Law & Symmetry', 'Electric Potential & Equipotential Surfaces', 'Capacitors in Series & Parallel'],
    terms: [
      { term: 'Electric Potential (V)', definition: 'Work done per unit positive charge moving it from infinity to that point.' },
      { term: 'Capacitance (C)', definition: 'Charge stored per volt: C = Q / V, measured in Farads.' }
    ],
    formula: 'F = k q₁q₂ / r² ; Energy U = ½CV²',
    example: 'Two 4 μF capacitors in parallel give total capacitance C = 4 + 4 = 8 μF.',
    mistake: 'Using series resistor addition rules for series capacitors (series capacitors add as 1/C = 1/C₁ + 1/C₂).',
    realLifeScenario: 'Touchscreens, camera flashes, and heart defibrillators store rapid-release electrical energy in capacitors.',
    whereUsed: 'Consumer Touchscreens, Power Electronics, Medical Defibrillators',
    everydayExample: 'Capacitive smartphone screens detect the tiny change in electric field when your finger touches glass.',
    careers: 'Electronics Engineers, Semiconductor Designers, Hardware Engineers',
    iconName: 'Zap'
  },
  {
    num: 2,
    name: 'Current Electricity and Magnetic Effects',
    unitLabel: 'Unit II–III: Circuits & Magnetism',
    simpleMeaning: 'Explains steady electric current in circuits (Ohm’s & Kirchhoff’s laws) and how moving charges produce magnetic fields.',
    keyTopics: ['Drift Velocity & Ohm’s Law', 'Kirchhoff’s Junction & Loop Rules', 'Biot–Savart & Ampere’s Circuital Law', 'Force on Moving Charge & Galvanometer'],
    terms: [
      { term: 'Kirchhoff’s Loop Rule', definition: 'Algebraic sum of voltage changes around any closed circuit loop equals zero.' },
      { term: 'Lorentz Force', definition: 'Force on charge q moving at v in electric & magnetic fields: q(E + v × B).' }
    ],
    formula: 'V = IR ; P = I²R ; F = qvB sinθ',
    example: 'A 12 V battery connected across a 4 Ω resistor drives current I = 12 / 4 = 3 A.',
    mistake: 'Thinking magnetic force changes a particle’s speed (magnetic force is perpendicular to velocity, changing direction only).',
    realLifeScenario: 'Home circuit breakers, electric motors, MRI scanners, and EV drivetrains rely on current and electromagnetism.',
    whereUsed: 'Electric Vehicles, Home Electrical Grids, MRI Medical Imaging',
    everydayExample: 'Ceiling fans spin because magnetic fields exert torque on current-carrying copper coils.',
    careers: 'Electrical Power Engineers, EV Motor Engineers, Biomedical Engineers',
    iconName: 'Zap'
  },
  {
    num: 3,
    name: 'Electromagnetic Induction and Alternating Current',
    unitLabel: 'Unit IV: EMI & AC',
    simpleMeaning: 'Changing magnetic flux induces electricity (Faraday’s & Lenz’s laws), powering generators, transformers, and AC grids.',
    keyTopics: ['Faraday’s Laws & Lenz’s Law', 'Self & Mutual Inductance', 'AC Peak vs RMS Values', 'LCR Resonance & Transformers'],
    terms: [
      { term: 'Lenz’s Law', definition: 'Induced current always opposes the change in magnetic flux that produced it.' },
      { term: 'Transformer', definition: 'Device stepping AC voltage up or down via mutual induction.' }
    ],
    formula: 'ε = −dΦ/dt ; Vₛ / Vₚ = Nₛ / Nₚ',
    example: 'A step-up transformer with 10× more secondary turns raises 220 V AC to 2200 V AC.',
    mistake: 'Trying to run a DC battery through a transformer (steady DC produces zero changing flux).',
    realLifeScenario: 'Wireless phone chargers, induction cooktops, and national power grids depend on electromagnetic induction.',
    whereUsed: 'National Power Grids, Wireless Charging, Induction Cooking',
    everydayExample: 'Placing a phone on a wireless charging pad induces current inside its back coil without wires.',
    careers: 'Grid Engineers, Power Electronics Designers, Renewable Energy Engineers',
    iconName: 'Flame'
  },
  {
    num: 4,
    name: 'Ray Optics and Wave Optics',
    unitLabel: 'Unit V–VI: Optics',
    simpleMeaning: 'Ray optics explains mirrors, lenses, and prisms via straight light rays, while wave optics explains interference and diffraction.',
    keyTopics: ['Reflection, Refraction & Snell’s Law', 'Total Internal Reflection (Optical Fibers)', 'Thin Lens Formula & Optical Instruments', 'Young’s Double-Slit Interference & Diffraction'],
    terms: [
      { term: 'Total Internal Reflection', definition: 'Complete reflection inside a denser medium when angle exceeds critical angle.' },
      { term: 'Interference', definition: 'Light waves overlapping to form bright constructive and dark destructive fringes.' }
    ],
    formula: 'n₁ sin i = n₂ sin r ; 1/f = 1/v − 1/u',
    example: 'Internet fiber-optic cables trap laser pulses inside glass cores using total internal reflection.',
    mistake: 'Ignoring New Cartesian sign conventions for object distance u (always negative in front of lens).',
    realLifeScenario: 'Fiber-optic broadband, eyeglasses, microscopes, and smartphone cameras rely on optics.',
    whereUsed: 'Fiber-Optic Telecom, Ophthalmology, Camera Lens Design',
    everydayExample: 'Eyeglass lenses shift focal length cleanly to project sharp images onto the retina.',
    careers: 'Optical Physicists, Optometrists, Photonics Engineers',
    iconName: 'Compass'
  },
  {
    num: 5,
    name: 'Dual Nature, Atoms, Nuclei and Semiconductors',
    unitLabel: 'Unit VII–IX: Modern Physics & Electronics',
    simpleMeaning: 'Explores photons, atomic spectra, nuclear fission/fusion, and p-n junction semiconductor diodes that run all digital electronics.',
    keyTopics: ['Photoelectric Effect & Photons', 'Bohr Hydrogen Model & Energy Levels', 'Mass Defect, Binding Energy & Fission/Fusion', 'p-n Junction Diode, Rectifier & Logic Gates'],
    terms: [
      { term: 'Photoelectric Effect', definition: 'Light above threshold frequency ejects electrons from a metal surface.' },
      { term: 'p-n Junction Diode', definition: 'Semiconductor component allowing electric current easily in forward bias only.' }
    ],
    formula: 'hν = φ₀ + KEₘₐₓ ; E = mc²',
    example: 'Solar panels convert sunlight photons into DC current across silicon p-n junctions.',
    mistake: 'Thinking brighter dim-frequency light ejects electrons (threshold frequency depends on photon energy, not intensity).',
    realLifeScenario: 'Solar panels, LEDs, microchips, and nuclear medicine imaging operate on modern physics and semiconductors.',
    whereUsed: 'Semiconductor Chips, Solar Energy, Medical PET/CT Imaging',
    everydayExample: 'Mobile chargers use diode bridge rectifiers to turn wall AC into smooth DC battery power.',
    careers: 'VLSI Chip Engineers, Solar Technologists, Nuclear Medicine Physicists',
    iconName: 'Sparkles'
  }
];

const CHEMISTRY_11_SEEDS: ChapterSeed[] = [
  {
    num: 1,
    name: 'Some Basic Concepts & Atomic Structure',
    unitLabel: 'Unit I–II: Physical Chemistry',
    simpleMeaning: 'Uses the Mole concept to count atoms by mass and explains quantum orbitals describing where electrons exist.',
    keyTopics: ['Mole Concept & Molarity', 'Stoichiometry & Limiting Reagent', 'Bohr Model vs Quantum Mechanics', 'Aufbau, Pauli & Hund’s Rules'],
    terms: [
      { term: 'Mole', definition: '6.022 × 10²³ particles, equal in grams to molecular mass.' },
      { term: 'Quantum Numbers', definition: 'Four numbers (n, l, m, s) uniquely addressing every electron.' }
    ],
    formula: 'n = Mass / Molar Mass ; M = n / Volume (L)',
    example: '36 g of H₂O (molar mass 18 g/mol) equals 36 / 18 = 2 moles = 1.204 × 10²⁴ molecules.',
    mistake: 'Writing electron configuration of Chromium (Z=24) as 3d⁴ 4s² instead of half-filled stable 3d⁵ 4s¹.',
    realLifeScenario: 'Pharmaceutical chemists calculate exact molar doses and purity percentages using stoichiometry.',
    whereUsed: 'Pharmaceutical Synthesis, Water Quality Testing, Battery R&D',
    everydayExample: 'Testing TDS and dissolved salt molarity in municipal drinking water.',
    careers: 'Analytical Chemists, Pharmacists, Chemical Engineers',
    iconName: 'FlaskConical'
  },
  {
    num: 2,
    name: 'Periodic Classification & Chemical Bonding',
    unitLabel: 'Unit III–IV: Bonding & Periodicity',
    simpleMeaning: 'Periodic trends predict element behavior, while Ionic, Covalent, and Hybridization models explain 3D molecular shapes.',
    keyTopics: ['Atomic Radius, Ionization Enthalpy & Electronegativity', 'Ionic vs Covalent Bonds', 'VSEPR Theory & Molecular Shapes', 'Hybridization (sp, sp², sp³) & Hydrogen Bonding'],
    terms: [
      { term: 'Electronegativity', definition: 'Tendency of a bonded atom to attract shared electrons toward itself.' },
      { term: 'VSEPR Theory', definition: 'Electron pairs around a central atom repel to adopt the farthest 3D geometry.' }
    ],
    formula: 'Water (H₂O): sp³ hybridized, Bent shape (~104.5°)',
    example: 'Water boils at 100°C (far higher than H₂S) because strong intermolecular hydrogen bonds hold H₂O molecules together.',
    mistake: 'Calling H₂O linear instead of bent (two lone pairs on oxygen push the O–H bonds down).',
    realLifeScenario: 'Drug molecules dock onto target proteins strictly because of their 3D VSEPR shapes and hydrogen bonds.',
    whereUsed: 'Medicinal Chemistry, Polymers & Plastics, Material Science',
    everydayExample: 'DNA’s double helix stays zipped together yet unzips during copying thanks to hydrogen bonds.',
    careers: 'Biochemists, Drug Discovery Scientists, Materials Engineers',
    iconName: 'FlaskConical'
  },
  {
    num: 3,
    name: 'Thermodynamics and Chemical Equilibrium',
    unitLabel: 'Unit V–VI: Energetics & Equilibrium',
    simpleMeaning: 'Thermodynamics predicts whether a reaction releases heat and occurs spontaneously, while Equilibrium measures balance and pH.',
    keyTopics: ['Enthalpy (ΔH), Entropy (ΔS) & Gibbs Energy (ΔG)', 'Hess’s Law of Heat Summation', 'Equilibrium Constant Kc & Le Chatelier’s Principle', 'Acids, Bases & pH Scale'],
    terms: [
      { term: 'Gibbs Free Energy (ΔG)', definition: 'Spontaneity test ΔG = ΔH − TΔS; reaction is spontaneous when ΔG < 0.' },
      { term: 'Le Chatelier’s Principle', definition: 'A system at equilibrium shifts to oppose changes in concentration, pressure, or temperature.' }
    ],
    formula: 'ΔG = ΔH − TΔS ; pH = −log₁₀[H⁺]',
    example: 'A solution with [H⁺] = 10⁻³ M has pH = −log(10⁻³) = 3 (acidic).',
    mistake: 'Confusing thermodynamic feasibility (ΔG < 0) with fast reaction speed (kinetics).',
    realLifeScenario: 'Fertilizer factories (Haber ammonia synthesis) tune temperature and pressure via Le Chatelier’s Principle.',
    whereUsed: 'Fertilizer Plants, Soil pH Management, Environmental Chemistry',
    everydayExample: 'Farmers test soil pH to decide whether acidic soil needs lime treatment before sowing crops.',
    careers: 'Chemical Process Engineers, Agronomists, Environmental Analysts',
    iconName: 'Flame'
  },
  {
    num: 4,
    name: 'Redox Reactions & General Organic Chemistry',
    unitLabel: 'Unit VII–VIII: Redox & Organic Foundations',
    simpleMeaning: 'Redox tracks electron transfer (oxidation and reduction), while Organic Chemistry introduces carbon chains, IUPAC naming, and hydrocarbons.',
    keyTopics: ['Oxidation Numbers & Balancing Redox', 'IUPAC Nomenclature & Functional Groups', 'Isomerism, Inductive & Resonance Effects', 'Alkanes, Alkenes, Alkynes & Benzene'],
    terms: [
      { term: 'OIL RIG (Redox)', definition: 'Oxidation Is Loss of electrons; Reduction Is Gain of electrons.' },
      { term: 'Structural Isomers', definition: 'Compounds having the same molecular formula but different carbon bonding patterns.' }
    ],
    formula: 'Alkane: CₙH₂ₙ₊₂ ; Alkene: CₙH₂ₙ ; Alkyne: CₙH₂ₙ₋₂',
    example: 'In Zn + Cu²⁺ → Zn²⁺ + Cu, Zinc is oxidized (loses 2e⁻) and Copper ion is reduced (gains 2e⁻).',
    mistake: 'Numbering an organic chain from the end farther away from the main functional group or double bond.',
    realLifeScenario: 'Lithium-ion batteries, cooking LPG fuels, and pharmaceutical synthesis rely on redox and hydrocarbon chemistry.',
    whereUsed: 'EV Batteries, Petrochemical Refining, Organic Synthesis',
    everydayExample: 'LPG cooking gas cylinders store propane (C₃H₈) and butane (C₄H₁₀), simple alkane hydrocarbons.',
    careers: 'Battery Chemists, Petrochemical Engineers, Synthetic Chemists',
    iconName: 'FlaskConical'
  }
];

const CHEMISTRY_12_SEEDS: ChapterSeed[] = [
  {
    num: 1,
    name: 'Solutions, Electrochemistry and Chemical Kinetics',
    unitLabel: 'Unit I–III: Physical Chemistry XII',
    simpleMeaning: 'Studies colligative solution properties, galvanic batteries and electrolysis, and how catalysts and temperature speed up reactions.',
    keyTopics: ['Raoult’s Law & Osmotic Pressure', 'Nernst Equation & Fuel Cells / Batteries', 'Rate Law, Order & Half-Life', 'Activation Energy & Arrhenius Equation'],
    terms: [
      { term: 'Osmotic Pressure (π)', definition: 'Pressure needed to stop solvent flowing across a semipermeable membrane: π = CRT.' },
      { term: 'Half-Life (t₁/₂)', definition: 'Time taken for half the initial reactant concentration to react.' }
    ],
    formula: 'π = iCRT ; First-order t₁/₂ = 0.693 / k',
    example: 'For a first-order reaction with k = 0.0693 min⁻¹, t₁/₂ = 0.693 / 0.0693 = 10 minutes.',
    mistake: 'Forgetting the Van ’t Hoff factor (i) when computing freezing point depression for ionic salts like NaCl.',
    realLifeScenario: 'Reverse osmosis (RO) water purifiers, EV batteries, and food shelf-life dating apply these principles.',
    whereUsed: 'RO Desalination, Battery Engineering, Drug Stability Testing',
    everydayExample: 'Home RO water filters apply pressure above osmotic pressure to push pure water out of salty tap water.',
    careers: 'Electrochemists, Process Engineers, Quality Control Chemists',
    iconName: 'FlaskConical'
  },
  {
    num: 2,
    name: 'd & f Block Elements and Coordination Compounds',
    unitLabel: 'Unit IV–V: Inorganic XII',
    simpleMeaning: 'Explains why transition metals show vivid colors and multiple oxidation states, forming metal-ligand complexes essential to life.',
    keyTopics: ['Transition Metal Properties & Catalysts', 'Lanthanoid Contraction', 'Werner’s Theory & Ligands', 'IUPAC Naming & Crystal Field Splitting'],
    terms: [
      { term: 'Ligand', definition: 'An ion or neutral molecule donating a lone electron pair to a central metal atom.' },
      { term: 'Coordination Number', definition: 'Total number of ligand donor atoms attached directly to the central metal.' }
    ],
    formula: 'Example Complex: [Fe(CN)₆]⁴⁻ (Hexacyanidoferrate(II))',
    example: 'Hemoglobin in human blood is an Iron(II) coordination complex carrying oxygen, and chlorophyll is a Magnesium complex.',
    mistake: 'Confusing oxidation number of the central metal with its coordination number.',
    realLifeScenario: 'Cancer chemotherapy (cisplatin), industrial catalysts, and gemstones derive their function from coordination complexes.',
    whereUsed: 'Catalytic Converters, Healthcare Diagnostics, Pigments & Metallurgy',
    everydayExample: 'Car exhaust catalytic converters use platinum and rhodium transition metals to detoxify exhaust gases.',
    careers: 'Metallurgists, Clinical Chemists, Industrial Catalysis Researchers',
    iconName: 'Sparkles'
  },
  {
    num: 3,
    name: 'Haloalkanes, Alcohols, Aldehydes, Amines & Biomolecules',
    unitLabel: 'Unit VI–X: Organic & Biochemistry XII',
    simpleMeaning: 'Traces how functional groups transform via SN1/SN2, oxidation, and condensation into medicines, polymers, carbohydrates, and proteins.',
    keyTopics: ['SN1 vs SN2 Nucleophilic Substitution', 'Alcohols, Phenols & Ethers', 'Aldehydes, Ketones & Carboxylic Acids', 'Amines, Carbohydrates, Amino Acids & DNA'],
    terms: [
      { term: 'SN2 Mechanism', definition: 'One-step backside nucleophilic attack causing configuration inversion.' },
      { term: 'Peptide Bond', definition: 'Amide link (−CONH−) joining amino acids together into proteins.' }
    ],
    formula: 'Aldol / Esterification: R−COOH + R′−OH ⇌ R−COOR′ + H₂O',
    example: 'Fruity-smelling esters form when a carboxylic acid reacts with an alcohol under an acid catalyst.',
    mistake: 'Reversing primary/secondary/tertiary carbocation stability order (3° > 2° > 1° in SN1).',
    realLifeScenario: 'Aspirin, paracetamol, food flavorings, and mRNA vaccines are built through organic functional-group reactions.',
    whereUsed: 'Pharmaceutical Manufacturing, Biotechnology, Food Science',
    everydayExample: 'Vitamin C, glucose energy drinks, and protein powders are studied directly under Biomolecules.',
    careers: 'Medicinal Chemists, Biotechnologists, Food Technologists',
    iconName: 'FlaskConical'
  }
];

const BIOLOGY_11_SEEDS: ChapterSeed[] = [
  {
    num: 1,
    name: 'Biological Classification, Plant & Animal Diversity',
    unitLabel: 'Unit I: Diversity of Living World',
    simpleMeaning: 'Organizes living organisms from bacteria and fungi to flowering plants and chordates into Five Kingdoms using shared features.',
    keyTopics: ['Binomial Nomenclature & Taxonomy', 'Five Kingdom Classification (Whittaker)', 'Algae, Bryophytes, Pteridophytes, Gymnosperms & Angiosperms', 'Non-Chordates & Chordates'],
    terms: [
      { term: 'Binomial Nomenclature', definition: 'Two-word scientific naming: Genus (capitalized) followed by species (lowercase).' },
      { term: 'Notochord', definition: 'Flexible rod-like supportive structure present in chordates.' }
    ],
    formula: 'Hierarchy: Kingdom → Phylum → Class → Order → Family → Genus → Species',
    example: 'Humans are classified scientifically as Homo sapiens and mango as Mangifera indica.',
    mistake: 'Forgetting to italicize/underline scientific names or capitalizing the species epithet.',
    realLifeScenario: 'Botanical gardens, disease pathogen identification, and wildlife conservation depend on accurate taxonomy.',
    whereUsed: 'Medical Microbiology, Wildlife Conservation, Agriculture',
    everydayExample: 'Identifying whether a crop infection is bacterial or fungal determines the exact safe treatment.',
    careers: 'Botanists, Zoologists, Microbiologists, Conservationists',
    iconName: 'Brain'
  },
  {
    num: 2,
    name: 'Cell Structure, Cell Cycle and Biomolecules',
    unitLabel: 'Unit III: Cell Biology',
    simpleMeaning: 'Describes the cell as life’s basic unit, detailing organelles, enzymes, and how cells divide by Mitosis and Meiosis.',
    keyTopics: ['Prokaryotic vs Eukaryotic Cells', 'Mitochondria, Chloroplast & Fluid Mosaic Membrane', 'Enzymes & Proteins', 'Mitosis vs Meiosis Cell Division'],
    terms: [
      { term: 'Mitosis', definition: 'Equational division producing two identical diploid daughter cells for growth/repair.' },
      { term: 'Meiosis', definition: 'Reductional division producing four haploid gametes with genetic crossing-over.' }
    ],
    formula: '2n → 2n + 2n (Mitosis) ; 2n → 4 × n (Meiosis)',
    example: 'Skin cuts heal via mitosis, whereas pollen grains and egg cells form by meiosis.',
    mistake: 'Confusing mitosis (chromosome number unchanged) with meiosis (chromosome number halved).',
    realLifeScenario: 'Cancer screening, vaccine production, and enzyme-based detergents depend on cell biology.',
    whereUsed: 'Biotechnology, Oncology Research, Fermentation Industry',
    everydayExample: 'Biological laundry detergents contain protease and lipase enzymes that digest food stains in cold water.',
    careers: 'Cell Biologists, Pathologists, Biotech Researchers',
    iconName: 'Brain'
  },
  {
    num: 3,
    name: 'Plant & Human Physiology',
    unitLabel: 'Unit IV–V: Physiology',
    simpleMeaning: 'Explains photosynthesis and respiration in plants alongside breathing, circulation, kidney filtration, and nervous control in humans.',
    keyTopics: ['Photosynthesis (Light & Calvin Reactions)', 'Cellular Respiration & ATP Yield', 'Human Breathing, Heart & Blood Circulation', 'Nephron Excretion, Locomotion & Hormones'],
    terms: [
      { term: 'Nephron', definition: 'Microscopic filtering unit of the human kidney forming urine.' },
      { term: 'Synapse', definition: 'Tiny junction across which neurotransmitters pass signals between neurons.' }
    ],
    formula: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (Photosynthesis)',
    example: 'Your heart pumps oxygenated blood from the left ventricle through the aorta to every organ continuously.',
    mistake: 'Assuming plants only photosynthesize and do not respire (plants respire continuously 24/7).',
    realLifeScenario: 'Blood pressure monitors, dialysis machines, and sports endurance training apply human physiology directly.',
    whereUsed: 'Clinical Medicine, Nursing, Sports Physiology, Agronomy',
    everydayExample: 'Pulse oximeters clip onto a fingertip to measure arterial hemoglobin oxygen saturation.',
    careers: 'Doctors, Physiotherapists, Nurses, Agricultural Scientists',
    iconName: 'Brain'
  }
];

const BIOLOGY_12_SEEDS: ChapterSeed[] = [
  {
    num: 1,
    name: 'Reproduction, Genetics and Molecular Basis of Inheritance',
    unitLabel: 'Unit VI–VII: Genetics & DNA',
    simpleMeaning: 'Covers flower & human reproduction, Mendelian trait inheritance, and how DNA replicates, transcribes to mRNA, and translates into proteins.',
    keyTopics: ['Pollination & Double Fertilization', 'Mendel’s Laws & Pedigree Analysis', 'DNA Double Helix & Replication', 'Transcription, Genetic Code & Translation'],
    terms: [
      { term: 'Central Dogma', definition: 'Flow of genetic information: DNA → RNA (Transcription) → Protein (Translation).' },
      { term: 'Double Fertilization', definition: 'Unique flowering plant process forming both a diploid zygote and triploid endosperm.' }
    ],
    formula: 'A = T (2 H-bonds) ; G ≡ C (3 H-bonds)',
    example: 'If a DNA template reads 3′-TAC GGA-5′, complementary mRNA reads 5′-AUG CCU-3′.',
    mistake: 'Using Thymine (T) instead of Uracil (U) inside an mRNA sequence.',
    realLifeScenario: 'Forensic DNA fingerprinting, genetic counseling, and crop breeding apply molecular genetics daily.',
    whereUsed: 'Clinical Genetics, Forensic Science, Modern Agriculture',
    everydayExample: 'RT-PCR diagnostic tests detect viral RNA sequences accurately using complementary base pairing.',
    careers: 'Genetic Counselors, Forensic Biologists, Molecular Researchers',
    iconName: 'Brain'
  },
  {
    num: 2,
    name: 'Human Health, Biotechnology and Ecology',
    unitLabel: 'Unit VIII–X: Biotech & Environment',
    simpleMeaning: 'Examines immunity and vaccines, recombinant DNA & PCR tools in biotechnology, and biodiversity conservation inside ecosystems.',
    keyTopics: ['Innate vs Acquired Immunity & Vaccines', 'Restriction Enzymes, Plasmids & PCR', 'Bt Crops & Gene Therapy', 'Ecosystem Energy Flow & Biodiversity Conservation'],
    terms: [
      { term: 'PCR (Polymerase Chain Reaction)', definition: 'Lab method making millions of copies of a target DNA segment in hours.' },
      { term: '10% Law of Energy', definition: 'Only ~10% of energy transfers from one trophic level to the next in a food chain.' }
    ],
    formula: 'PCR Cycle Amplification ≈ 2ⁿ copies after n cycles',
    example: 'Human insulin is produced safely at scale by inserting the human insulin gene into harmless E. coli bacteria.',
    mistake: 'Reversing ecological pyramids (energy pyramids are ALWAYS upright; biomass pyramids can be inverted in aquatic food webs).',
    realLifeScenario: 'Insulin manufacturing, vaccination drives, and wildlife sanctuary planning rely on biotech and ecology.',
    whereUsed: 'Biopharma Vaccines, Environmental Conservation, Public Health',
    everydayExample: 'Vaccines train memory B and T cells using harmless antigens so your immune system fights real pathogens fast.',
    careers: 'Immunologists, Biotech Engineers, Environmental Ecologists',
    iconName: 'Brain'
  }
];

const COMMERCE_ACCOUNTS_SEEDS_11: ChapterSeed[] = [
  {
    num: 1,
    name: 'Introduction to Accounting, Rules & Journal Entries',
    unitLabel: 'Unit I–II: Recording Transactions',
    simpleMeaning: 'Accounting records business money flows systematically using the Golden Rules of Debit and Credit and the Accounting Equation.',
    keyTopics: ['Accounting Principles (GAAP) & Concepts', 'Accounting Equation: Assets = Liabilities + Capital', 'Debit & Credit Rules (Personal, Real, Nominal)', 'Journalizing & GST Basics'],
    terms: [
      { term: 'Asset', definition: 'A valuable resource owned by a business (cash, equipment, building).' },
      { term: 'Liability', definition: 'Money owed by the business to outsiders (loans, suppliers).' }
    ],
    formula: 'Assets = Liabilities + Owner’s Equity (Capital)',
    example: 'Investing ₹1,00,000 cash into a new shop increases Cash (Asset) by ₹1,00,000 and Capital by ₹1,00,000.',
    mistake: 'Confusing business cash transactions with the owner’s personal expenses (violating the Business Entity Concept).',
    realLifeScenario: 'Every store, startup, and bank maintains double-entry books to track profits, taxes, and solvency.',
    whereUsed: 'Chartered Accountancy, Small Businesses, Corporate Finance, Auditing',
    everydayExample: 'Recording daily UPI shop sales, supplier bills, and rent cleanly so profits are never guessed.',
    careers: 'Chartered Accountants (CA), Financial Controllers, Tax Consultants',
    iconName: 'IndianRupee'
  },
  {
    num: 2,
    name: 'Ledger, Trial Balance & Bank Reconciliation',
    unitLabel: 'Unit III: Verification & Controls',
    simpleMeaning: 'Groups journal entries into Ledger accounts, verifies arithmetic accuracy with a Trial Balance, and matches cash books with bank statements.',
    keyTopics: ['Posting from Journal to Ledger', 'Cash Book & Subsidiary Books', 'Trial Balance Preparation & Errors', 'Bank Reconciliation Statement (BRS)'],
    terms: [
      { term: 'Trial Balance', definition: 'A statement listing all ledger balances to check total Debits equal total Credits.' },
      { term: 'Bank Reconciliation (BRS)', definition: 'Statement explaining timing differences between Cash Book and Bank Passbook.' }
    ],
    formula: 'Total Debit Balances = Total Credit Balances',
    example: 'If a cheque issued to a supplier hasn’t cleared the bank yet, Passbook balance exceeds Cash Book until cleared.',
    mistake: 'Assuming a tallied Trial Balance guarantees zero errors (omitted entries or wrong account heads can still hide).',
    realLifeScenario: 'Finance teams run monthly bank reconciliations to catch missed payments, bank fees, or fraud immediately.',
    whereUsed: 'Corporate Treasury, Retail Banking, Audit Firms',
    everydayExample: 'Checking why your business accounting balance differs from your bank statement at month-end.',
    careers: 'Auditors, Treasury Analysts, Bookkeepers',
    iconName: 'IndianRupee'
  },
  {
    num: 3,
    name: 'Depreciation & Financial Statements of Sole Proprietors',
    unitLabel: 'Unit IV–V: Final Accounts',
    simpleMeaning: 'Accounts for wear-and-tear of machinery (Depreciation) and prepares Trading, Profit & Loss Account, and Balance Sheet.',
    keyTopics: ['Straight Line vs Written Down Value Depreciation', 'Trading Account & Gross Profit', 'Profit & Loss Account & Net Profit', 'Balance Sheet & Closing Adjustments'],
    terms: [
      { term: 'Gross Profit', definition: 'Sales revenue minus direct purchase/manufacturing costs.' },
      { term: 'Balance Sheet', definition: 'Snapshot of Assets, Liabilities, and Capital on a specific closing date.' }
    ],
    formula: 'SLM Annual Depreciation = (Original Cost − Scrap Value) / Useful Life',
    example: 'A ₹1,10,000 delivery bike with ₹10,000 scrap value over 5 years depreciates by ₹20,000 per year.',
    mistake: 'Putting personal drawings as an expense in Profit & Loss instead of subtracting from Capital in Balance Sheet.',
    realLifeScenario: 'Banks examine Balance Sheets and Profit & Loss Statements before approving business expansion loans.',
    whereUsed: 'Annual Tax Filing, Bank Loan Underwriting, Startup Financial Reporting',
    everydayExample: 'Calculating whether a bakery’s annual revenue left a real net profit after flour, oven depreciation, and rent.',
    careers: 'Financial Analysts, Tax Advisors, Business Founders',
    iconName: 'Building2'
  }
];

const COMMERCE_ACCOUNTS_SEEDS_12: ChapterSeed[] = [
  {
    num: 1,
    name: 'Partnership Accounting: Goodwill, Admission & Retirement',
    unitLabel: 'Unit I: Partnership Firms',
    simpleMeaning: 'Tracks profit-sharing ratios, partner capital accounts, and goodwill valuation when a partner joins, retires, or dissolves a firm.',
    keyTopics: ['Fixed vs Fluctuating Partner Capitals', 'Goodwill Valuation (Average & Super Profit)', 'Sacrificing & Gaining Ratios', 'Revaluation Account & Dissolution'],
    terms: [
      { term: 'Goodwill', definition: 'Intangible value of a business’s reputation helping earn super profits.' },
      { term: 'Sacrificing Ratio', definition: 'Old Ratio − New Ratio; share surrendered by existing partners to a new partner.' }
    ],
    formula: 'Super Profit = Actual Average Profit − Normal Profit',
    example: 'If normal profit is ₹80,000 and average profit is ₹1,10,000, Super Profit = ₹30,000.',
    mistake: 'Using Gaining Ratio instead of Sacrificing Ratio when distributing incoming partner’s goodwill.',
    realLifeScenario: 'Law firms, medical clinics, and audit partnerships rely on partnership deeds and fair goodwill valuation.',
    whereUsed: 'CA/Law Partnerships, SME Mergers, Business Valuation',
    everydayExample: 'Two café co-founders bringing in a third investor calculate fair goodwill for their brand reputation.',
    careers: 'Valuation Analysts, Chartered Accountants, Corporate Lawyers',
    iconName: 'IndianRupee'
  },
  {
    num: 2,
    name: 'Company Accounts: Shares, Debentures & Financial Ratios',
    unitLabel: 'Unit II–III: Corporate Accounting',
    simpleMeaning: 'Explains how joint-stock companies raise capital via equity shares and debentures and evaluate financial health using accounting ratios.',
    keyTopics: ['Issue, Forfeiture & Reissue of Shares', 'Debentures & Redemption Basics', 'Company Balance Sheet (Schedule III)', 'Liquidity, Solvency & Profitability Ratios & Cash Flow'],
    terms: [
      { term: 'Current Ratio', definition: 'Current Assets / Current Liabilities; measures short-term bill-paying safety.' },
      { term: 'Cash Flow Statement', definition: 'Tracks actual cash inflows and outflows across Operating, Investing, and Financing activities.' }
    ],
    formula: 'Current Ratio = Current Assets / Current Liabilities (Ideal ~ 2 : 1)',
    example: 'A firm with ₹4,00,000 current assets and ₹2,00,000 current liabilities has a healthy Current Ratio of 2:1.',
    mistake: 'Confusing paper accounting profit with positive operating cash flow.',
    realLifeScenario: 'Stock market investors analyze Current Ratios, Debt-Equity Ratios, and Cash Flow Statements before buying shares.',
    whereUsed: 'Equity Research, Investment Banking, Corporate Finance',
    everydayExample: 'Checking whether a growing company actually collects cash from customers or only shows credit sales.',
    careers: 'Investment Analysts, Corporate Finance Managers, Company Secretaries',
    iconName: 'PieChart'
  }
];

const BUSINESS_STUDIES_SEEDS_11: ChapterSeed[] = [
  {
    num: 1,
    name: 'Nature of Business & Forms of Organization',
    unitLabel: 'Unit I: Foundations of Business',
    simpleMeaning: 'Compares business, profession, and employment, then explains Sole Proprietorship, Partnership, Cooperative Societies, and Companies.',
    keyTopics: ['Business Characteristics & Risk', 'Sole Proprietorship & Partnership', 'Cooperative Societies & Joint-Stock Company', 'Public, Private & Global Enterprises'],
    terms: [
      { term: 'Limited Liability', definition: 'Shareholders can lose only what they invested in shares, protecting personal assets.' },
      { term: 'Memorandum of Association', definition: 'Charter document defining a company’s official objectives and powers.' }
    ],
    example: 'A startup planning to raise venture capital incorporates as a Private Limited Company for limited liability.',
    mistake: 'Confusing unlimited personal liability of sole proprietors with a company’s separate legal entity.',
    realLifeScenario: 'Entrepreneurs choose the legal form of business based on capital needed, control, and liability risk.',
    whereUsed: 'Entrepreneurship, Corporate Law, Startup Registration',
    everydayExample: 'Choosing between registering a local shop as a sole proprietorship or a tech startup as a Pvt. Ltd. firm.',
    careers: 'Entrepreneurs, Company Secretaries, Management Consultants',
    iconName: 'Building2'
  },
  {
    num: 2,
    name: 'Business Services, E-Business, MSMEs & Trade',
    unitLabel: 'Unit II: Operations & Trade',
    simpleMeaning: 'Covers banking, insurance, logistics, digital commerce (B2B/B2C), MSME startup support, and domestic vs international trade.',
    keyTopics: ['Banking, UPI & Insurance Principles', 'E-Business Models (B2B, B2C, C2C)', 'Social Responsibility & Business Ethics', 'MSME Registration, Retail & Export-Import'],
    terms: [
      { term: 'Principle of Indemnity', definition: 'Insurance compensates actual financial loss only—never creates extra profit.' },
      { term: 'E-Commerce (B2C)', definition: 'Businesses selling goods or services directly to consumers online.' }
    ],
    example: 'Exporting textiles from India uses Letters of Credit from banks to guarantee safe international payment.',
    mistake: 'Thinking Life Insurance follows indemnity (life cannot be valued financially, unlike fire/marine property insurance).',
    realLifeScenario: 'Digital payments, MSME loans, warehouse insurance, and global exports connect everyday commerce.',
    whereUsed: 'E-Commerce Operations, Supply Chain, Banking & Insurance',
    everydayExample: 'Ordering books online involves e-payment gateways, courier logistics, and warehouse inventory tracking.',
    careers: 'E-Commerce Managers, Supply Chain Planners, Export Managers',
    iconName: 'Building2'
  }
];

const BUSINESS_STUDIES_SEEDS_12: ChapterSeed[] = [
  {
    num: 1,
    name: 'Principles & Functions of Management',
    unitLabel: 'Unit I: Management Process',
    simpleMeaning: 'Teaches Fayol’s & Taylor’s management principles and the five functions: Planning, Organizing, Staffing, Directing, and Controlling.',
    keyTopics: ['Fayol’s 14 Principles & Taylor’s Scientific Management', 'Business Environment (PESTLE)', 'Planning & Organizing Structure', 'Staffing, Motivation, Leadership & Controlling'],
    terms: [
      { term: 'Unity of Command', definition: 'Each employee should receive orders from one clear manager to avoid confusion.' },
      { term: 'Span of Management', definition: 'Number of subordinates a manager can supervise effectively.' }
    ],
    formula: 'Management Cycle: Plan → Organize → Staff → Direct → Control',
    example: 'Setting quarterly sales targets (Planning) and comparing actual sales weekly (Controlling) catches shortfalls early.',
    mistake: 'Confusing Unity of Command (one boss per employee) with Unity of Direction (one plan per shared objective).',
    realLifeScenario: 'Every hospital, factory, and software team uses clear delegation and control loops to deliver on time.',
    whereUsed: 'Corporate Management, HR Leadership, Project Management',
    everydayExample: 'Organizing a college tech fest assigns separate sub-teams for budget, stage, sponsors, and registration.',
    careers: 'Business Managers, HR Leaders, Operations Directors',
    iconName: 'Building2'
  },
  {
    num: 2,
    name: 'Financial Management, Financial Markets & Marketing',
    unitLabel: 'Unit II: Finance & Marketing',
    simpleMeaning: 'Explains how companies manage capital and cash, trade on Stock Exchanges (SEBI), and market products using the 4 Ps while protecting consumers.',
    keyTopics: ['Capital Structure & Working Capital', 'Money Market vs Capital Market & SEBI', 'Marketing Mix: Product, Price, Place, Promotion', 'Consumer Protection Act & Rights'],
    terms: [
      { term: 'Working Capital', definition: 'Current Assets minus Current Liabilities needed to run daily business operations.' },
      { term: '4 Ps of Marketing', definition: 'Product design, Pricing strategy, Place (distribution), and Promotion.' }
    ],
    formula: 'Net Working Capital = Current Assets − Current Liabilities',
    example: 'SEBI regulates NSE and BSE stock exchanges so retail investors are protected against insider fraud.',
    mistake: 'Treating Marketing as just advertising/selling (marketing starts with researching customer needs before designing the product).',
    realLifeScenario: 'Brand launches, stock IPOs, and filing consumer complaints under the Consumer Protection Act.',
    whereUsed: 'Brand Marketing, Investment Banking, Retail Strategy',
    everydayExample: 'A phone maker balancing product features, competitive pricing, online/store availability, and launch ads.',
    careers: 'Product Managers, Marketing Strategists, Investment Bankers',
    iconName: 'PieChart'
  }
];

const ECONOMICS_11_SEEDS: ChapterSeed[] = [
  {
    num: 1,
    name: 'Statistics for Economics: Data, Averages & Dispersion',
    unitLabel: 'Unit I: Economic Statistics',
    simpleMeaning: 'Shows how economists collect surveys, plot charts, calculate Mean/Median/Mode, and measure correlation and price Index Numbers.',
    keyTopics: ['Primary vs Secondary Data & Sampling', 'Bar Diagrams, Histograms & Ogives', 'Mean, Median, Mode & Standard Deviation', 'Correlation & Consumer Price Index (CPI)'],
    terms: [
      { term: 'Consumer Price Index (CPI)', definition: 'Tracks average price rise of an everyday household basket over time (inflation).' },
      { term: 'Correlation (r)', definition: 'Measures strength and direction of relationship between two variables (−1 to +1).' }
    ],
    formula: 'Laspeyres Price Index P₀₁ = (Σ p₁q₀ / Σ p₀q₀) × 100',
    example: 'If grocery basket cost rises from ₹1,000 in the base year to ₹1,120 this year, Price Index = 112 (12% inflation).',
    mistake: 'Using Arithmetic Mean on data with extreme billionaire outliers where Median gives a truer picture.',
    realLifeScenario: 'RBI uses CPI inflation statistics and unemployment surveys before adjusting home loan interest rates.',
    whereUsed: 'Economic Policy, Market Research, Data Journalism',
    everydayExample: 'Comparing median household income across districts rather than being skewed by one outlier.',
    careers: 'Economists, Policy Analysts, Market Researchers',
    iconName: 'PieChart'
  },
  {
    num: 2,
    name: 'Introductory Microeconomics: Demand, Supply & Markets',
    unitLabel: 'Unit II: Microeconomics',
    simpleMeaning: 'Explains how scarcity drives choices (PPF), why buyers buy more at lower prices (Demand), and how markets reach equilibrium price.',
    keyTopics: ['Scarcity & Production Possibility Curve (PPC)', 'Utility & Consumer Equilibrium', 'Law of Demand & Price Elasticity', 'Production Costs, Supply & Market Equilibrium'],
    terms: [
      { term: 'Opportunity Cost', definition: 'Value of the next best alternative given up when making any choice.' },
      { term: 'Market Equilibrium', definition: 'Price at which Quantity Demanded equals Quantity Supplied.' }
    ],
    formula: 'Elasticity Ed = (% Change in Quantity Demanded) / (% Change in Price)',
    example: 'During monsoon harvest gluts, higher tomato supply shifts supply right, lowering market prices cleanly.',
    mistake: 'Confusing a movement along the demand curve (price change) with a shift of the curve (income/taste change).',
    realLifeScenario: 'Ride-share surge pricing, telecom tariff plans, and farm mandi prices follow supply and demand.',
    whereUsed: 'Pricing Strategy, Agriculture Markets, Platform Economics',
    everydayExample: 'Choosing between spending 2 study hours on Maths or Physics illustrates opportunity cost directly.',
    careers: 'Pricing Analysts, Microeconomists, Business Strategists',
    iconName: 'IndianRupee'
  }
];

const ECONOMICS_12_SEEDS: ChapterSeed[] = [
  {
    num: 1,
    name: 'Macroeconomics: National Income, Money, Budget & BoP',
    unitLabel: 'Unit I: Macroeconomics',
    simpleMeaning: 'Studies the entire nation’s economy—GDP calculation, RBI monetary policy, Government Budget deficits, and foreign exchange rates.',
    keyTopics: ['Circular Flow of Income & GDP Methods', 'Commercial Banks, Credit Creation & RBI', 'Aggregate Demand & Multiplier', 'Government Budget (Fiscal Deficit) & Balance of Payments'],
    terms: [
      { term: 'GDP (Gross Domestic Product)', definition: 'Market value of all final goods and services produced inside a country in one year.' },
      { term: 'Fiscal Deficit', definition: 'Total Government Expenditure minus Total Non-Borrowing Receipts.' }
    ],
    formula: 'GDP(MP) = C + I + G + (X − M) ; Multiplier k = 1 / (1 − MPC)',
    example: 'If Marginal Propensity to Consume (MPC) = 0.8, Investment Multiplier k = 1 / (1 − 0.8) = 5.',
    mistake: 'Including intermediate raw goods (like flour sold to a baker) inside GDP alongside the final bread (double counting).',
    realLifeScenario: 'Union Budget announcements, RBI repo rate moves, and USD–INR exchange rates reflect macroeconomics.',
    whereUsed: 'Central Banking (RBI), Public Finance, Global Trade',
    everydayExample: 'When RBI raises the Repo Rate to cool inflation, banks gradually increase EMI interest rates.',
    careers: 'Macroeconomists, Bankers, Civil Servants (IAS/IES)',
    iconName: 'IndianRupee'
  },
  {
    num: 2,
    name: 'Indian Economic Development: Reforms, Jobs & Sustainability',
    unitLabel: 'Unit II: Indian Economy',
    simpleMeaning: 'Traces India’s economic journey from Five-Year Plans and 1991 LPG reforms to human capital, rural credit, jobs, and green growth.',
    keyTopics: ['Agriculture & Five-Year Plans (1950–1990)', '1991 Liberalization, Privatization & Globalization', 'Human Capital, Rural Banking & Employment', 'Environment & Sustainable Development'],
    terms: [
      { term: '1991 LPG Reforms', definition: 'Policy shift opening India’s economy via deregulation, private enterprise, and global trade.' },
      { term: 'Human Capital', definition: 'Economic productive capacity built through education, skills, and health.' }
    ],
    example: 'India’s IT and digital services exports boomed globally after 1991 telecom and trade liberalization.',
    mistake: 'Treating GDP growth alone as complete development without health, literacy, and environmental sustainability.',
    realLifeScenario: 'Digital Public Infrastructure (UPI), MSME credit schemes, and renewable solar goals drive modern India.',
    whereUsed: 'Development Policy, ESG Strategy, Banking & Inclusion',
    everydayExample: 'Low-cost rural solar grids boost farm productivity while cutting diesel emissions.',
    careers: 'Development Economists, ESG Consultants, Public Policy Analysts',
    iconName: 'Compass'
  }
];

const HISTORY_POLSCI_SEEDS_11: Record<'history' | 'polsci', ChapterSeed[]> = {
  history: [
    {
      num: 1,
      name: 'Early Civilizations, Empires & Cultural Transitions',
      unitLabel: 'Unit I: World & Regional History',
      simpleMeaning: 'Explores how early urban writing in Mesopotamia, empires across Asia and the Mediterranean, and feudal societies evolved.',
      keyTopics: ['Writing & Urban Life (Mesopotamia)', 'Empires Across Continents', 'Nomadic Empires & Trade Routes', 'Feudal Orders & Cultural Rebirth'],
      terms: [
        { term: 'Cuneiform', definition: 'Early wedge-shaped writing pressed onto clay tablets in ancient Mesopotamia.' },
        { term: 'Silk Route', definition: 'Ancient overland and sea trade network linking East Asia, India, Persia, and Rome.' }
      ],
      example: 'Trade along Silk Routes carried not just silk and spices, but astronomy, paper, and mathematical ideas.',
      mistake: 'Assuming ancient empires lived in total isolation (archaeological coins show lively long-distance trade).',
      realLifeScenario: 'Understanding trade routes and civic institutions clarifies how global cities grew and interacted.',
      whereUsed: 'Archaeology, Heritage Conservation, Civil Services, Diplomacy',
      everydayExample: 'Museum excavations of Roman gold coins in Indian ports prove ancient sea trade links.',
      careers: 'Historians, Museum Curators, Civil Servants (UPSC/State PSC)',
      iconName: 'BookOpen'
    },
    {
      num: 2,
      name: 'Industrial Revolution & Modernization Paths',
      unitLabel: 'Unit II: Modern Transformations',
      simpleMeaning: 'Examines how steam power, railways, and factories reshaped society and how different nations modernized in the 19th–20th centuries.',
      keyTopics: ['Industrialization & Urban Change', 'Working Conditions & Reform Movements', 'Colonization & Indigenous Responses', 'Paths to Modernization'],
      terms: [
        { term: 'Industrialization', definition: 'Shift from hand-crafted workshop goods to machine-powered factory production.' }
      ],
      example: 'Railways cut transport costs dramatically while transforming agriculture and city growth worldwide.',
      mistake: 'Viewing industrialization solely as machines without studying labor laws, urbanization, and environment.',
      realLifeScenario: 'Modern AI and clean-energy transitions mirror the labor and education shifts of earlier industrial eras.',
      whereUsed: 'Economic History, Urban Planning, Public Policy',
      everydayExample: 'Factory-safety laws and 8-hour workdays emerged directly from 19th-century labor reforms.',
      careers: 'Policy Researchers, Journalists, Educators',
      iconName: 'BookOpen'
    }
  ],
  polsci: [
    {
      num: 1,
      name: 'Indian Constitution: Rights, Elections & Governance',
      unitLabel: 'Unit I: Indian Constitution at Work',
      simpleMeaning: 'Explains why India adopted a written Constitution, Fundamental Rights, Parliament, Executive, Judiciary, and Local Self-Government.',
      keyTopics: ['Fundamental Rights & Directive Principles', 'Election System & Representation', 'Legislature, Executive & Independent Judiciary', 'Federalism & 73rd/74th Local Bodies'],
      terms: [
        { term: 'Fundamental Rights (Part III)', definition: 'Court-enforceable basic rights protecting equality, freedom, and dignity.' },
        { term: 'Judicial Review', definition: 'Power of High Courts & Supreme Court to strike down unconstitutional laws.' }
      ],
      example: 'Article 32 allows any citizen to approach the Supreme Court directly if their Fundamental Rights are violated.',
      mistake: 'Confusing non-justiciable Directive Principles (policy guidelines) with enforceable Fundamental Rights.',
      realLifeScenario: 'Voting, Panchayati Raj budgets, RTI requests, and Supreme Court PILs reflect constitutional democracy.',
      whereUsed: 'Law, Public Administration, Journalism, Civic Governance',
      everydayExample: 'Right to Information (RTI) helps citizens inspect local road-repair spending transparently.',
      careers: 'Lawyers, Civil Servants, Journalists, Policy Analysts',
      iconName: 'Shield'
    },
    {
      num: 2,
      name: 'Political Theory: Liberty, Equality, Justice & Rights',
      unitLabel: 'Unit II: Political Theory',
      simpleMeaning: 'Introduces core ideas behind democracy—how societies balance individual freedom, fair equality, social justice, and secularism.',
      keyTopics: ['Freedom & Harm Principle', 'Equality of Opportunity', 'Distributive Social Justice', 'Citizenship, Secularism & Peace'],
      terms: [
        { term: 'Social Justice', definition: 'Fair distribution of opportunities and protections so disadvantaged groups can thrive.' },
        { term: 'Secularism', definition: 'Equal state respect for all faiths without official religious discrimination.' }
      ],
      example: 'Scholarships and accessible public schools promote substantive equality of opportunity.',
      mistake: 'Equating Equality with treating different needs identically rather than ensuring fair opportunity.',
      realLifeScenario: 'Debates over free speech, privacy rights online, and welfare programs draw on political theory.',
      whereUsed: 'Constitutional Law, Human Rights, Public Policy',
      everydayExample: 'Digital privacy rules balance public security against citizens’ freedom of expression.',
      careers: 'Constitutional Lawyers, Policy Think-Tank Analysts, Diplomats',
      iconName: 'Shield'
    }
  ]
};

const HISTORY_POLSCI_SEEDS_12: Record<'history' | 'polsci', ChapterSeed[]> = {
  history: [
    {
      num: 1,
      name: 'Ancient & Medieval India: Harappa to Vijayanagara & Mughals',
      unitLabel: 'Unit I: Themes in Indian History',
      simpleMeaning: 'Analyzes urban planning of the Harappan cities, Ashokan inscriptions, Bhakti–Sufi traditions, Vijayanagara architecture, and Mughal agrarian records.',
      keyTopics: ['Harappan Urban Planning & Trade', 'Mauryan & Gupta Inscriptions', 'Bhakti & Sufi Traditions', 'Vijayanagara & Mughal Agrarian Chronicles'],
      terms: [
        { term: 'Epigraphy', definition: 'Study of ancient stone and copper-plate inscriptions like Ashoka’s edicts.' },
        { term: 'Bhakti Movement', definition: 'Devotional movement emphasizing personal faith and equality across communities.' }
      ],
      example: 'Mohenjo-daro’s covered brick drains and grid streets show remarkable civic sanitation 4,500 years ago.',
      mistake: 'Relying only on one court chronicle instead of cross-checking inscriptions, coins, and travel accounts.',
      realLifeScenario: 'Archaeology and heritage tourism protect India’s UNESCO sites using historical records.',
      whereUsed: 'Archaeological Survey, Heritage Management, UPSC Civil Services',
      everydayExample: 'Preserving Hampi’s stone temples and water channels teaches smart monsoon water harvesting.',
      careers: 'Archaeologists, Archivists, Heritage Consultants',
      iconName: 'BookOpen'
    },
    {
      num: 2,
      name: 'Freedom Struggle & Framing of the Indian Constitution',
      unitLabel: 'Unit II: Modern India',
      simpleMeaning: 'Follows colonial revenue policies, the 1857 Revolt, Mahatma Gandhi’s mass movements, Independence, and Constituent Assembly debates.',
      keyTopics: ['Colonialism & 1857 Uprising', 'Non-Cooperation, Civil Disobedience & Quit India', 'Independence & Partition', 'Making of the Constitution (1946–1949)'],
      terms: [
        { term: 'Satyagraha', definition: 'Non-violent mass resistance rooted in truth and moral courage.' },
        { term: 'Constituent Assembly', definition: 'Elected body chaired by Dr. Rajendra Prasad with Dr. B.R. Ambedkar heading Drafting.' }
      ],
      example: 'The 1930 Dandi Salt March united millions peacefully against an unjust colonial salt tax.',
      mistake: 'Treating historical movements as isolated dates rather than seeing economic and social causes.',
      realLifeScenario: 'Understanding Constituent Assembly debates helps interpret modern laws and federalism accurately.',
      whereUsed: 'Constitutional Scholarship, Governance, Journalism',
      everydayExample: 'Republic Day (January 26) celebrates the Constitution coming into full effect in 1950.',
      careers: 'Civil Servants, Legal Scholars, Historians',
      iconName: 'BookOpen'
    }
  ],
  polsci: [
    {
      num: 1,
      name: 'Politics in Independent India & Nation Building',
      unitLabel: 'Unit I: Indian Politics Since 1947',
      simpleMeaning: 'Examines linguistic state reorganization, green revolution, democratic elections, regional parties, and constitutional resilience.',
      keyTopics: ['Challenges of Nation Building & Integration', 'Planned Development & Green Revolution', 'Emergency & Democratic Restoration', 'Coalition Era & Regional Aspirations'],
      terms: [
        { term: 'Linguistic Reorganization', definition: 'Drawing state boundaries respecting regional languages while keeping national unity.' },
        { term: 'Coalition Government', definition: 'Multiple political parties partnering together to form a stable majority.' }
      ],
      example: 'Coalition politics since the 1990s gave state-level concerns a stronger voice in national policy.',
      mistake: 'Assuming India’s single-party dominance in the 1950s meant absence of democratic elections (free multi-party elections were held from 1951–52).',
      realLifeScenario: 'Understanding Centre–State relations clarifies GST Council decisions and federal funding.',
      whereUsed: 'Public Administration, Political Journalism, Legal Studies',
      everydayExample: 'The GST Council brings Union and State Finance Ministers together to agree on tax rates.',
      careers: 'Policy Researchers, Civil Servants, Journalists',
      iconName: 'Shield'
    },
    {
      num: 2,
      name: 'Contemporary World Politics, UN & Globalization',
      unitLabel: 'Unit II: International Relations',
      simpleMeaning: 'Analyzes post–Cold War multipolarity, ASEAN and EU regional blocs, India’s foreign policy, UN reform, climate accords, and globalization.',
      keyTopics: ['End of Cold War & Multipolar World', 'Regional Organizations (EU, ASEAN, SAARC)', 'United Nations & Security Council Reform', 'Environment, Security & Globalization'],
      terms: [
        { term: 'Multipolar World', definition: 'Global system with several major economic and diplomatic centers rather than one superpower.' },
        { term: 'Common but Differentiated Responsibilities', definition: 'Climate principle recognizing all nations share duty while developed emitters bear larger share.' }
      ],
      example: 'International Solar Alliance and G20 initiatives showcase India’s active multilateral diplomacy.',
      mistake: 'Viewing globalization as purely economic (it equally shapes technology, culture, and climate cooperation).',
      realLifeScenario: 'Trade agreements, visa policies, and global climate summits affect jobs and energy costs.',
      whereUsed: 'Foreign Service (IFS), International Trade, Climate Diplomacy',
      everydayExample: 'Global semiconductor supply chains show how nations depend on cooperative trade.',
      careers: 'Diplomats, International Trade Analysts, Policy Consultants',
      iconName: 'Globe'
    }
  ]
};

// State-specific distinctive electives (Kerala CS, WBCHSE Costing/Commercial Law, Gujarat Stats, Assam Finance, Odisha BSM, Bihar/JAC Entrepreneurship)
const DISTINCT_ELECTIVE_SUBJECTS = {
  cs11: (boardTag: string, boardDisplay: string): SubjectCurriculumData => ({
    subjectId: `${boardTag}_cs_11`,
    subjectTitle: 'Computer Science (Class 11)',
    shortLabel: 'CS • Architecture, Logic & Programming',
    description: `${boardDisplay} Class 11 Computer Science covering number systems, Boolean logic, problem-solving algorithms, and foundational structured programming.`,
    chapters: buildStateSubjectChapters(boardTag, boardDisplay, 'Computer Science (Class 11)', [
      {
        num: 1,
        name: 'Computer Organization, Number Systems & Boolean Logic',
        unitLabel: 'Unit I: Fundamentals',
        simpleMeaning: 'Shows how computers represent text and numbers in Binary/Hexadecimal and make decisions using AND, OR, NOT logic gates.',
        keyTopics: ['CPU, RAM, ROM & Cache Memory', 'Binary, Octal & Hexadecimal Conversion', 'UTF-8 / ASCII Encoding', 'Logic Gates & Truth Tables'],
        terms: [
          { term: 'Binary System', definition: 'Base-2 number system using only bits 0 and 1.' },
          { term: 'Logic Gate', definition: 'Electronic switch implementing AND, OR, or NOT Boolean rules.' }
        ],
        formula: '1 Byte = 8 Bits ; (1010)₂ = 1×8 + 0×4 + 1×2 + 0×1 = 10',
        example: 'Convert decimal 13 to binary: 8 + 4 + 0 + 1 = (1101)₂.',
        mistake: 'Forgetting to read remainders bottom-to-top during repeated division by 2.',
        realLifeScenario: 'Every smartphone processor, SSD, and keyboard relies on binary encoding and Boolean logic gates.',
        whereUsed: 'Embedded Systems, CPU Architecture, Software Engineering',
        everydayExample: 'A smart home alarm triggers (output 1) when Motion=1 AND Armed=1.',
        careers: 'Software Developers, Hardware Engineers, Embedded Architects',
        iconName: 'Monitor'
      },
      {
        num: 2,
        name: 'Algorithms, Flowcharts & Structured Programming (C++ / Python)',
        unitLabel: 'Unit II: Programming Foundations',
        simpleMeaning: 'Teaches step-by-step problem solving using flowcharts, variables, conditionals (if-else), loops, arrays, and functions.',
        keyTopics: ['Algorithm Design & Flowcharts', 'Variables, Data Types & Operators', 'If-Else Branching & Loops (for/while)', 'Arrays & Modular Functions'],
        terms: [
          { term: 'Algorithm', definition: 'Finite, unambiguous step-by-step recipe solving a computing problem.' },
          { term: 'Iteration (Loop)', definition: 'Repeating a block of instructions until a stop condition becomes true.' }
        ],
        formula: 'Input → Process (Condition / Loop) → Output',
        example: 'To find the largest number in a list, initialize max = list[0] and update max whenever an element exceeds it.',
        mistake: 'Creating infinite loops by forgetting to update the loop counter variable.',
        realLifeScenario: 'Billing machines, ATMs, and mobile apps execute conditional branches and loops constantly.',
        whereUsed: 'Web & App Development, Data Processing, Automation',
        everydayExample: 'An ATM checks "if entered_PIN == stored_PIN" before dispensing cash.',
        careers: 'Full-Stack Developers, Backend Engineers, Automation Testers',
        iconName: 'Code'
      }
    ])
  }),
  cs12: (boardTag: string, boardDisplay: string): SubjectCurriculumData => ({
    subjectId: `${boardTag}_cs_12`,
    subjectTitle: 'Computer Science (Class 12)',
    shortLabel: 'CS • Data Structures, DBMS, SQL & Networks',
    description: `${boardDisplay} Class 12 Computer Science covering OOP/Data Structures (Stacks & Queues), Relational Databases & SQL, and Computer Networks.`,
    chapters: buildStateSubjectChapters(boardTag, boardDisplay, 'Computer Science (Class 12)', [
      {
        num: 1,
        name: 'Data Structures: Stacks, Queues & OOP Concepts',
        unitLabel: 'Unit I: Data Structures',
        simpleMeaning: 'Organizes memory cleanly using Stacks (Last-In First-Out) and Queues (First-In First-Out) alongside Object-Oriented classes.',
        keyTopics: ['Classes, Objects & Encapsulation', 'Stack Operations: Push, Pop & Peek (LIFO)', 'Queue Operations: Enqueue & Dequeue (FIFO)', 'File Handling Basics'],
        terms: [
          { term: 'Stack (LIFO)', definition: 'Collection where the newest added item is removed first (like browser Back history).' },
          { term: 'Queue (FIFO)', definition: 'Collection where the earliest waiting item is served first (like print spoolers).' }
        ],
        formula: 'Stack: LIFO (Top) ; Queue: FIFO (Front → Rear)',
        example: 'Pressing Ctrl+Z in a document editor pops your most recent edit off an Undo Stack.',
        mistake: 'Checking Stack Overflow/Underflow conditions only after modifying the top pointer.',
        realLifeScenario: 'Web browser Back buttons, customer service queues, and compiler function calls run on stacks and queues.',
        whereUsed: 'Operating Systems, Backend APIs, Game Engines',
        everydayExample: 'A ticket-booking queue processes orders fairly in FIFO arrival order.',
        careers: 'Software Engineers, Systems Architects, App Developers',
        iconName: 'Code'
      },
      {
        num: 2,
        name: 'Database Management Systems, SQL & Computer Networks',
        unitLabel: 'Unit II: Databases & Networking',
        simpleMeaning: 'Stores structured tables safely using Primary/Foreign Keys and SQL queries, then connects systems via TCP/IP and HTTP.',
        keyTopics: ['Relational Tables, Primary & Foreign Keys', 'SQL SELECT, WHERE, ORDER BY & GROUP BY', 'LAN, MAN, WAN & Network Topologies', 'TCP/IP, HTTP/HTTPS & Cyber Safety'],
        terms: [
          { term: 'Primary Key', definition: 'Column uniquely identifying every row in a database table without duplicates or NULLs.' },
          { term: 'HTTPS', definition: 'Encrypted web protocol protecting passwords and payments in transit.' }
        ],
        formula: 'SELECT name, marks FROM students WHERE marks >= 75 ORDER BY marks DESC;',
        example: 'Running SELECT COUNT(*) FROM orders GROUP BY city counts orders per city in one query.',
        mistake: 'Putting aggregate conditions inside WHERE instead of HAVING.',
        realLifeScenario: 'School portals, railway reservations, and banking apps store records in SQL databases over HTTPS.',
        whereUsed: 'Cloud Engineering, Database Administration, Cybersecurity',
        everydayExample: 'Logging into a college result portal verifies your roll number (Primary Key) against an encrypted database.',
        careers: 'Database Administrators, Cloud Engineers, Cyber Analysts',
        iconName: 'Monitor'
      }
    ])
  }),
  wbCostingTax: (boardTag: string, boardDisplay: string, cls: BoardClassLevel): SubjectCurriculumData => ({
    subjectId: `${boardTag}_wb_costtax_${cls === 'Class 12' ? '12' : '11'}`,
    subjectTitle: `Costing and Taxation (${cls})`,
    shortLabel: 'WBCHSE • Costing & Direct/Indirect Tax',
    description: `${boardDisplay} ${cls} specialized Commerce paper covering Cost Elements, Material & Labour Costing, Income Tax Heads, and GST fundamentals.`,
    chapters: buildStateSubjectChapters(boardTag, boardDisplay, `Costing and Taxation (${cls})`, cls === 'Class 11' ? [
      {
        num: 1,
        name: 'Introduction to Cost Accounting & Material Costing',
        unitLabel: 'Unit I: Costing Foundations',
        simpleMeaning: 'Classifies factory Material, Labour, and Overhead costs into a Cost Sheet and tracks inventory values using FIFO and LIFO.',
        keyTopics: ['Direct vs Indirect Costs', 'Cost Sheet: Prime Cost & Factory Cost', 'EOQ & Stock Levels', 'Stores Ledger: FIFO & LIFO Methods'],
        terms: [
          { term: 'Prime Cost', definition: 'Direct Material + Direct Labour + Direct Expenses.' },
          { term: 'EOQ', definition: 'Economic Order Quantity minimizing both ordering and warehouse holding costs.' }
        ],
        formula: 'Total Cost = Prime Cost + Factory Overheads + Admin/Selling Overheads',
        example: 'If Direct Material = ₹50,000 and Direct Wages = ₹30,000, Prime Cost = ₹80,000.',
        mistake: 'Mixing indirect factory supervisor wages inside Direct Labour.',
        realLifeScenario: 'Manufacturing plants compute unit product cost before setting wholesale prices.',
        whereUsed: 'Cost & Management Accountancy (CMA), Manufacturing, Retail Inventory',
        everydayExample: 'A garment factory computes exact cloth, stitching, and electricity cost per shirt.',
        careers: 'Cost Accountants (CMA), Factory Controllers, Supply Analysts',
        iconName: 'IndianRupee'
      },
      {
        num: 2,
        name: 'Income Tax Concepts: Residential Status & Salary Basics',
        unitLabel: 'Unit II: Direct Taxation',
        simpleMeaning: 'Introduces Indian Income Tax Act terms—Previous Year, Assessment Year, Residential Status, and taxable Salary allowances.',
        keyTopics: ['Previous Year vs Assessment Year', 'Residential Status Rules', 'Tax-Exempt vs Taxable Allowances', 'Basic Deductions Under Salary'],
        terms: [
          { term: 'Assessment Year', definition: 'The 12-month year immediately following the Previous Year in which income is taxed.' }
        ],
        formula: 'Taxable Salary = Basic + Dearness Allowance + Taxable Perquisites − Standard Deduction',
        example: 'Income earned during FY 2025–26 (Previous Year) is assessed during AY 2026–27.',
        mistake: 'Confusing Financial/Previous Year with Assessment Year.',
        realLifeScenario: 'Salaried employees and small business owners calculate annual tax liabilities accurately.',
        whereUsed: 'Tax Consultancy, Payroll Accounting, Corporate Compliance',
        everydayExample: 'HR payroll software calculates monthly TDS from annual salary projections.',
        careers: 'Tax Consultants, Chartered Accountants, Payroll Specialists',
        iconName: 'FileSpreadsheet'
      }
    ] : [
      {
        num: 1,
        name: 'Labour Costing, Overheads & Cost Reconciliation',
        unitLabel: 'Unit I: Costing XII',
        simpleMeaning: 'Calculates time-rate vs piece-rate wages (Halsey & Rowan plans) and allocates factory overheads across departments.',
        keyTopics: ['Time Keeping vs Time Booking', 'Halsey & Rowan Incentive Plans', 'Overhead Absorption Rate', 'Reconciliation of Cost & Financial Profit'],
        terms: [
          { term: 'Halsey Bonus Plan', definition: 'Pays standard hourly wage plus 50% bonus of time saved.' }
        ],
        formula: 'Halsey Earnings = (Time Taken × Rate) + 50% × (Time Saved × Rate)',
        example: 'Finishing an 8-hour job in 6 hours at ₹100/hr earns 600 + 50%(2×100) = ₹700.',
        mistake: 'Using Time Allowed instead of Time Taken for base wage calculation.',
        realLifeScenario: 'Factories design fair productivity bonuses without sacrificing safety.',
        whereUsed: 'Industrial Accounting, Operations Management, Cost Auditing',
        everydayExample: 'Measuring machine-hour costs across shifts to quote fair customer prices.',
        careers: 'Cost & Management Accountants, Industrial Engineers, Financial Auditors',
        iconName: 'IndianRupee'
      },
      {
        num: 2,
        name: 'House Property, Capital Gains & GST Overview',
        unitLabel: 'Unit II: Taxation XII',
        simpleMeaning: 'Covers taxable income from House Property, Capital Gains on asset sales, and Input Tax Credit under GST.',
        keyTopics: ['Net Annual Value (NAV) of House Property', 'Short-Term vs Long-Term Capital Gains', 'CGST, SGST & IGST Structure', 'Input Tax Credit (ITC) Mechanism'],
        terms: [
          { term: 'Input Tax Credit (ITC)', definition: 'GST paid on business purchases subtracted from GST collected on sales.' }
        ],
        formula: 'Net GST Payable = Output GST Collected − Eligible Input Tax Credit',
        example: 'If a trader pays ₹1,800 GST on stock and collects ₹2,500 GST on sales, net GST payable is ₹700.',
        mistake: 'Treating intra-state CGST+SGST transactions as inter-state IGST.',
        realLifeScenario: 'Shopkeepers, builders, and manufacturers file monthly GST returns claiming Input Tax Credit.',
        whereUsed: 'GST Compliance, Chartered Accountancy, Corporate Taxation',
        everydayExample: 'Examining CGST and SGST splits at the bottom of a restaurant or electronics invoice.',
        careers: 'GST Practitioners, Tax Advocates, Chartered Accountants',
        iconName: 'FileSpreadsheet'
      }
    ])
  }),
  wbCommercialLaw: (boardTag: string, boardDisplay: string, cls: BoardClassLevel): SubjectCurriculumData => ({
    subjectId: `${boardTag}_wb_commlaw_${cls === 'Class 12' ? '12' : '11'}`,
    subjectTitle: `Commercial Law & Auditing (${cls})`,
    shortLabel: 'WBCHSE • Mercantile Law & Auditing',
    description: `${boardDisplay} ${cls} specialized paper covering Indian Contract Act, Sale of Goods, Partnership/Negotiable Instruments, and Auditing basics.`,
    chapters: buildStateSubjectChapters(boardTag, boardDisplay, `Commercial Law & Auditing (${cls})`, [
      {
        num: 1,
        name: cls === 'Class 11' ? 'Law of Contract & Sale of Goods Act' : 'Negotiable Instruments & Principles of Auditing',
        unitLabel: cls === 'Class 11' ? 'Unit I: Contract Law' : 'Unit I: Auditing & Instruments',
        simpleMeaning: cls === 'Class 11'
          ? 'Explains Offer, Acceptance, Consideration, Free Consent, and buyer-seller rights under the Indian Contract & Sale of Goods Acts.'
          : 'Covers Cheques, Promissory Notes, Bills of Exchange, and how independent Auditors verify company books via vouching and verification.',
        keyTopics: cls === 'Class 11'
          ? ['Offer, Acceptance & Legal Agreement', 'Consideration & Capacity to Contract', 'Void vs Voidable Agreements', 'Conditions & Warranties in Sale of Goods']
          : ['Promissory Note, Bill of Exchange & Cheque', 'Crossing & Endorsement of Cheques', 'Audit Objectives: Error vs Fraud Detection', 'Vouching & Asset Verification'],
        terms: cls === 'Class 11'
          ? [
              { term: 'Consideration', definition: 'Something of value exchanged between both parties making a contract binding.' },
              { term: 'Caveat Emptor', definition: 'Buyer beware principle balanced by implied product fitness conditions.' }
            ]
          : [
              { term: 'Vouching', definition: 'Inspecting original bills and receipts to verify accounting entries.' },
              { term: 'Account Payee Crossing', definition: 'Restricts cheque payment safely into the named payee’s bank account only.' }
            ],
        example: cls === 'Class 11'
          ? 'A signed agreement without free consent (made under coercion) is voidable at the option of the aggrieved party.'
          : 'An auditor checks original vendor invoices (vouching) before signing off on annual expense figures.',
        mistake: cls === 'Class 11'
          ? 'Confusing a social dinner invitation with a legally enforceable contract.'
          : 'Thinking auditing means guaranteeing zero future business failure rather than verifying fair financial reporting.',
        realLifeScenario: 'Every job offer letter, rental agreement, bank cheque, and annual company audit uses commercial law.',
        whereUsed: 'Corporate Law, Banking Compliance, Statutory Auditing',
        everydayExample: 'Writing "A/C Payee Only" with two parallel lines on a cheque protects against unauthorized cash encashment.',
        careers: 'Company Secretaries, Statutory Auditors, Corporate Lawyers',
        iconName: 'Shield'
      }
    ])
  }),
  gujaratStats: (boardTag: string, boardDisplay: string, cls: BoardClassLevel): SubjectCurriculumData => ({
    subjectId: `${boardTag}_gseb_stats_${cls === 'Class 12' ? '12' : '11'}`,
    subjectTitle: `Statistics (${cls})`,
    shortLabel: 'GSEB Commerce • Applied Statistics',
    description: `${boardDisplay} ${cls} Statistics covering data collection, dispersion, skewness, index numbers, correlation, regression, and probability distributions.`,
    chapters: buildStateSubjectChapters(boardTag, boardDisplay, `Statistics (${cls})`, [
      {
        num: 1,
        name: cls === 'Class 11' ? 'Measures of Central Tendency, Dispersion & Skewness' : 'Index Numbers, Correlation, Regression & Probability',
        unitLabel: cls === 'Class 11' ? 'Unit I: Descriptive Statistics' : 'Unit I: Predictive Statistics',
        simpleMeaning: cls === 'Class 11'
          ? 'Summarizes large datasets using Mean/Median/Mode, measures spread via Standard Deviation, and tests symmetry using Skewness.'
          : 'Builds price Index Numbers, measures linear relationships (Karl Pearson’s r), fits regression lines, and models Probability.',
        keyTopics: cls === 'Class 11'
          ? ['Primary & Secondary Data Tables', 'Mean, Median, Quartiles & Mode', 'Range, Quartile Deviation & Standard Deviation', 'Karl Pearson & Bowley Skewness']
          : ['Laspeyres, Paasche & Fisher Index Numbers', 'Karl Pearson Correlation (r)', 'Linear Regression Line y on x', 'Conditional Probability & Normal Distribution'],
        terms: cls === 'Class 11'
          ? [
              { term: 'Standard Deviation (σ)', definition: 'Square root of variance showing average spread around the mean.' }
            ]
          : [
              { term: 'Fisher’s Ideal Index', definition: 'Geometric mean of Laspeyres and Paasche index numbers: √(I_L × I_P).' }
            ],
        formula: cls === 'Class 11' ? 'CV = (σ / x̄) × 100' : 'I_F = √(I_L × I_P) ; bᵧₓ = r (σᵧ / σₓ)',
        example: cls === 'Class 11'
          ? 'Lower Coefficient of Variation (CV) indicates more consistent factory output or batsman scores.'
          : 'If Laspeyres = 121 and Paasche = 100, Fisher’s Ideal Index = √(121 × 100) = 110.',
        mistake: cls === 'Class 11'
          ? 'Comparing standard deviations directly across datasets with very different means instead of using CV.'
          : 'Assuming correlation (r = 0.85) automatically proves one factor causes the other.',
        realLifeScenario: 'Retail analytics, insurance risk pricing, and CPI inflation tracking use these statistical tools.',
        whereUsed: 'Data Analytics, Actuarial Science, Financial Risk Modeling',
        everydayExample: 'Using linear regression to forecast next quarter’s store sales from advertising spend.',
        careers: 'Statisticians, Data Analysts, Actuaries',
        iconName: 'PieChart'
      }
    ])
  }),
  assamFinance: (boardTag: string, boardDisplay: string, cls: BoardClassLevel): SubjectCurriculumData => ({
    subjectId: `${boardTag}_ahsec_fin_${cls === 'Class 12' ? '12' : '11'}`,
    subjectTitle: `Finance & Banking (${cls})`,
    shortLabel: 'AHSEC • Money, Banking & Markets',
    description: `${boardDisplay} ${cls} Commerce Finance paper covering Indian banking, RBI monetary tools, cooperative/rural finance, and capital markets.`,
    chapters: buildStateSubjectChapters(boardTag, boardDisplay, `Finance & Banking (${cls})`, [
      {
        num: 1,
        name: cls === 'Class 11' ? 'Indian Financial System & Commercial Banking' : 'Central Banking (RBI), Capital Markets & Financial Services',
        unitLabel: cls === 'Class 11' ? 'Unit I: Banking Institutions' : 'Unit I: Monetary & Market Systems',
        simpleMeaning: 'Explains how banks mobilize savings into loans, how RBI regulates credit, and how businesses raise funds through capital markets.',
        keyTopics: cls === 'Class 11'
          ? ['Commercial Banks, RRBs & Cooperative Banks', 'Deposits, Loans & Digital Payment Systems', 'Negotiable Instruments & KYC', 'Microfinance & Financial Inclusion']
          : ['Reserve Bank of India: Repo, CRR & SLR', 'Money Market vs Capital Market', 'Mutual Funds, Insurance & Merchant Banking', 'SEBI Investor Protection'],
        terms: [
          { term: 'Repo Rate', definition: 'Interest rate at which RBI lends short-term funds to commercial banks.' },
          { term: 'Financial Inclusion', definition: 'Making bank accounts, credit, and insurance affordable for every household.' }
        ],
        example: 'Cutting CRR leaves commercial banks with more funds to lend to MSMEs and farmers.',
        mistake: 'Confusing Money Market (short-term funds under 1 year) with Capital Market (long-term shares and bonds).',
        realLifeScenario: 'Opening a savings account, applying for an education loan, or investing in SIP mutual funds.',
        whereUsed: 'Retail & Corporate Banking, RBI Policy, Mutual Funds',
        everydayExample: 'UPI links bank accounts instantaneously under NPCI and RBI oversight.',
        careers: 'Bank Officers, Investment Advisors, Financial Planners',
        iconName: 'IndianRupee'
      }
    ])
  }),
  entrepreneurship: (boardTag: string, boardDisplay: string, cls: BoardClassLevel): SubjectCurriculumData => ({
    subjectId: `${boardTag}_eps_${cls === 'Class 12' ? '12' : '11'}`,
    subjectTitle: `Entrepreneurship (${cls})`,
    shortLabel: 'Commerce • Startups & Business Plans',
    description: `${boardDisplay} ${cls} Entrepreneurship covering startup ideation, market survey, project report & break-even analysis, and enterprise growth.`,
    chapters: buildStateSubjectChapters(boardTag, boardDisplay, `Entrepreneurship (${cls})`, [
      {
        num: 1,
        name: cls === 'Class 11' ? 'Entrepreneurial Mindset, Market Survey & Business Ethics' : 'Opportunity Sensing, Project Report & Break-Even Planning',
        unitLabel: cls === 'Class 11' ? 'Unit I: Startup Foundations' : 'Unit I: Venture Scaling',
        simpleMeaning: 'Teaches how founders spot real customer problems, test ideas via market surveys, and calculate break-even sales.',
        keyTopics: ['Qualities of an Entrepreneur', 'Market Research & Customer Discovery', 'Project Report & Fixed/Working Capital', 'Break-Even Analysis & Scaling'],
        terms: [
          { term: 'Break-Even Point', definition: 'Sales volume where total revenue equals total cost (zero profit, zero loss).' }
        ],
        formula: 'Break-Even Units = Fixed Cost / (Selling Price per Unit − Variable Cost per Unit)',
        example: 'If monthly shop rent (Fixed Cost) is ₹20,000 and margin per meal is ₹100, break-even = 200 meals/month.',
        mistake: 'Starting production before checking real customer willingness to pay.',
        realLifeScenario: 'Small cafes, agri-startups, and SaaS founders build lean project reports before raising loans.',
        whereUsed: 'Startups, MSME Incubation, Business Consulting',
        everydayExample: 'Calculating how many orders a cloud kitchen needs daily to cover rent and ingredients.',
        careers: 'Founders, Business Analysts, Incubator Mentors',
        iconName: 'Building2'
      }
    ])
  }),
  punjabHistory: (boardTag: string, boardDisplay: string, cls: BoardClassLevel): SubjectCurriculumData => ({
    subjectId: `${boardTag}_pseb_hist_${cls === 'Class 12' ? '12' : '11'}`,
    subjectTitle: `History (${cls})`,
    shortLabel: cls === 'Class 12' ? 'PSEB • History of Punjab & India' : 'PSEB • World & Early History',
    description: `${boardDisplay} ${cls} History curriculum covering ${cls === 'Class 12' ? 'Guru Period, Sikh Misls, Maharaja Ranjit Singh, and Modern India/Punjab' : 'Ancient Civilizations, Empires, Cultural Transitions, and Industrial Modernization'}.`,
    chapters: buildStateSubjectChapters(boardTag, boardDisplay, `History (${cls})`, cls === 'Class 12' ? [
      {
        num: 1,
        name: 'Physical Features of Punjab, Guru Nanak Dev Ji & Bhakti Heritage',
        unitLabel: 'Unit I: Punjab Heritage',
        simpleMeaning: 'Examines Punjab’s five-river geography, social conditions before the 15th century, and Guru Nanak Dev Ji’s teachings of equality and Sangat–Pangat.',
        keyTopics: ['Doabs of Punjab & Trade Routes', 'Teachings of Guru Nanak Dev Ji', 'Guru Angad Dev Ji to Guru Arjan Dev Ji', 'Adi Granth Compilation & Martyrdom'],
        terms: [
          { term: 'Sangat & Pangat', definition: 'Congregation and shared community meal (Langar) practicing equality without caste.' }
        ],
        example: 'Langar (community kitchen) started by Guru Nanak Dev Ji continues today as a global symbol of equality and service.',
        mistake: 'Confusing the names of the five Doabs (Bist, Bari, Rachna, Chaj, Sindh Sagar) between rivers.',
        realLifeScenario: 'Community service (Seva), heritage preservation, and linguistic history connect directly to this period.',
        whereUsed: 'Historical Research, Heritage Conservation, State Civil Services',
        everydayExample: 'Identifying why towns along the Grand Trunk Road flourished as trade hubs.',
        careers: 'Historians, Civil Servants (PCS/UPSC), Educators',
        iconName: 'BookOpen'
      },
      {
        num: 2,
        name: 'Khalsa Panth, Maharaja Ranjit Singh & Freedom Struggle',
        unitLabel: 'Unit II: Sovereignty & Freedom',
        simpleMeaning: 'Traces the creation of the Khalsa (1699), Sikh Misls, Maharaja Ranjit Singh’s administration, and Punjab’s role in India’s independence.',
        keyTopics: ['Guru Gobind Singh Ji & Creation of Khalsa', 'Banda Singh Bahadur & Sikh Misls', 'Maharaja Ranjit Singh’s Administration', 'Ghadar, Jallianwala Bagh & Independence'],
        terms: [
          { term: 'Misl', definition: 'Confederate administrative unit in 18th-century Punjab before unification.' }
        ],
        example: 'Jallianwala Bagh (1919) and Shaheed Bhagat Singh’s movement inspired nationwide anti-colonial unity.',
        mistake: 'Overlooking administrative reforms (civil, land revenue, and army modernization) under Maharaja Ranjit Singh.',
        realLifeScenario: 'Museum archives, constitutional history, and civic remembrance keep these lessons alive.',
        whereUsed: 'Civil Services, Legal & Historical Archives, Heritage Tourism',
        everydayExample: 'Visiting historic archives to compare original treaties and proclamations.',
        careers: 'Civil Servants, Archivists, Legal Scholars',
        iconName: 'BookOpen'
      }
    ] : HISTORY_POLSCI_SEEDS_11.history)
  })
};

function makeSubject(
  boardTag: string,
  boardDisplay: string,
  subjectIdSuffix: string,
  subjectTitle: string,
  shortLabel: string,
  description: string,
  seeds: ChapterSeed[]
): SubjectCurriculumData {
  return {
    subjectId: `${boardTag}_${subjectIdSuffix}`,
    subjectTitle,
    shortLabel,
    description,
    chapters: buildStateSubjectChapters(boardTag, boardDisplay, subjectTitle, seeds)
  };
}

function buildSubjectsForStateProfile(
  meta: RemainingStateMeta,
  cls: BoardClassLevel
): SubjectCurriculumData[] {
  const tag = meta.boardId.toLowerCase().replace(/[^a-z0-9]/g, '_');
  const display = `${meta.boardCode} ${cls}`;
  const is12 = cls === 'Class 12';

  const mathSubj = makeSubject(
    tag,
    display,
    is12 ? 'math_12' : 'math_11',
    'Mathematics',
    `${meta.boardCode} • Mathematics`,
    `${display} Mathematics covering ${is12 ? 'Matrices, Calculus, Vectors & Probability' : 'Sets, Trigonometry, Algebra, Coordinate Geometry & Derivatives'}.`,
    is12 ? MATH_12_SEEDS : MATH_11_SEEDS
  );
  const physSubj = makeSubject(
    tag,
    display,
    is12 ? 'phys_12' : 'phys_11',
    'Physics',
    `${meta.boardCode} • Physics`,
    `${display} Physics covering ${is12 ? 'Electrostatics, Circuits, Induction, Optics & Modern Physics' : 'Kinematics, Laws of Motion, Gravitation, Matter & Thermodynamics'}.`,
    is12 ? PHYSICS_12_SEEDS : PHYSICS_11_SEEDS
  );
  const chemSubj = makeSubject(
    tag,
    display,
    is12 ? 'chem_12' : 'chem_11',
    'Chemistry',
    `${meta.boardCode} • Chemistry`,
    `${display} Chemistry covering ${is12 ? 'Solutions, Electrochemistry, Kinetics, Inorganic & Organic Chemistry' : 'Mole Concept, Atomic Structure, Bonding, Equilibrium & Hydrocarbons'}.`,
    is12 ? CHEMISTRY_12_SEEDS : CHEMISTRY_11_SEEDS
  );
  const bioSubj = makeSubject(
    tag,
    display,
    is12 ? 'bio_12' : 'bio_11',
    meta.profileTrack === 'wbchse' ? 'Biological Sciences' : 'Biology',
    `${meta.boardCode} • Biology`,
    `${display} Biology covering ${is12 ? 'Genetics, Molecular DNA, Immunity, Biotechnology & Ecology' : 'Taxonomy, Cell Division, Plant & Human Physiology'}.`,
    is12 ? BIOLOGY_12_SEEDS : BIOLOGY_11_SEEDS
  );

  const accTitle =
    meta.profileTrack === 'gujarat_gseb'
      ? 'Elements of Accounts'
      : meta.profileTrack === 'hindi_heartland_ncert' && meta.boardCode === 'UPMSP'
      ? 'Accountancy (Lekhashastra)'
      : 'Accountancy';
  const accSubj = makeSubject(
    tag,
    display,
    is12 ? 'acc_12' : 'acc_11',
    accTitle,
    `${meta.boardCode} • ${accTitle}`,
    `${display} ${accTitle} covering ${is12 ? 'Partnership Firms, Shares, Debentures & Financial Ratios' : 'Accounting Rules, Journal, Ledger, Trial Balance, BRS & Final Accounts'}.`,
    is12 ? COMMERCE_ACCOUNTS_SEEDS_12 : COMMERCE_ACCOUNTS_SEEDS_11
  );

  const bstTitle =
    meta.profileTrack === 'gujarat_gseb'
      ? 'Organisation of Commerce & Management (OCM)'
      : meta.profileTrack === 'odisha_chse'
      ? 'Business Studies & Management (BSM)'
      : 'Business Studies';
  const bstSubj = makeSubject(
    tag,
    display,
    is12 ? 'bst_12' : 'bst_11',
    bstTitle,
    `${meta.boardCode} • ${bstTitle}`,
    `${display} ${bstTitle} covering ${is12 ? 'Management Principles, Financial Markets & Marketing' : 'Business Forms, E-Business, Banking, Insurance & Trade'}.`,
    is12 ? BUSINESS_STUDIES_SEEDS_12 : BUSINESS_STUDIES_SEEDS_11
  );

  const ecoSubj = makeSubject(
    tag,
    display,
    is12 ? 'eco_12' : 'eco_11',
    'Economics',
    `${meta.boardCode} • Economics`,
    `${display} Economics covering ${is12 ? 'Macroeconomics, RBI, Budget & Indian Economic Development' : 'Statistics for Economics & Microeconomics (Demand, Supply, Markets)'}.`,
    is12 ? ECONOMICS_12_SEEDS : ECONOMICS_11_SEEDS
  );

  const histSubj =
    meta.profileTrack === 'punjab_pseb'
      ? DISTINCT_ELECTIVE_SUBJECTS.punjabHistory(tag, display, cls)
      : makeSubject(
          tag,
          display,
          is12 ? 'hist_12' : 'hist_11',
          'History',
          `${meta.boardCode} • History`,
          `${display} History covering ${is12 ? 'Ancient, Medieval & Modern Indian History & Constitution' : 'Early Civilizations, Empires & Industrial Modernization'}.`,
          is12 ? HISTORY_POLSCI_SEEDS_12.history : HISTORY_POLSCI_SEEDS_11.history
        );

  const polSciTitle =
    meta.profileTrack === 'hindi_heartland_ncert' && meta.boardCode === 'UPMSP'
      ? 'Political Science (Civics)'
      : 'Political Science';
  const polSciSubj = makeSubject(
    tag,
    display,
    is12 ? 'polsci_12' : 'polsci_11',
    polSciTitle,
    `${meta.boardCode} • ${polSciTitle}`,
    `${display} ${polSciTitle} covering ${is12 ? 'Indian Politics Since Independence & World Politics' : 'Indian Constitution, Rights, Governance & Political Theory'}.`,
    is12 ? HISTORY_POLSCI_SEEDS_12.polsci : HISTORY_POLSCI_SEEDS_11.polsci
  );

  const csSubj = is12
    ? DISTINCT_ELECTIVE_SUBJECTS.cs12(tag, display)
    : DISTINCT_ELECTIVE_SUBJECTS.cs11(tag, display);

  const baseList: SubjectCurriculumData[] = [
    mathSubj,
    physSubj,
    chemSubj,
    bioSubj,
    accSubj,
    bstSubj,
    ecoSubj,
    histSubj,
    polSciSubj
  ];

  // Append each state board's authentic specialized subjects!
  if (meta.profileTrack === 'wbchse') {
    baseList.push(
      csSubj,
      DISTINCT_ELECTIVE_SUBJECTS.wbCostingTax(tag, display, cls),
      DISTINCT_ELECTIVE_SUBJECTS.wbCommercialLaw(tag, display, cls)
    );
  } else if (meta.profileTrack === 'kerala_dhse') {
    baseList.push(csSubj);
  } else if (meta.profileTrack === 'gujarat_gseb') {
    baseList.push(DISTINCT_ELECTIVE_SUBJECTS.gujaratStats(tag, display, cls));
  } else if (meta.profileTrack === 'assam_ahsec') {
    baseList.push(DISTINCT_ELECTIVE_SUBJECTS.assamFinance(tag, display, cls));
  } else if (meta.profileTrack === 'odisha_chse') {
    baseList.push(
      csSubj,
      DISTINCT_ELECTIVE_SUBJECTS.gujaratStats(tag, display, cls)
    );
  } else if (meta.profileTrack === 'bihar_jac_eps') {
    baseList.push(DISTINCT_ELECTIVE_SUBJECTS.entrepreneurship(tag, display, cls));
  } else if (meta.profileTrack === 'punjab_pseb' || meta.profileTrack === 'northern_himalayan_ncert') {
    baseList.push(csSubj);
  }

  return baseList;
}

export function buildRemainingBoardCurriculumMap(): Record<string, BoardCurriculumConfig> {
  const result: Record<string, BoardCurriculumConfig> = {};

  for (const meta of REMAINING_23_STATE_BOARDS) {
    const class11Subjects = buildSubjectsForStateProfile(meta, 'Class 11');
    const class12Subjects = buildSubjectsForStateProfile(meta, 'Class 12');
    const c11Count = class11Subjects.reduce((sum, s) => sum + s.chapters.length, 0);
    const c12Count = class12Subjects.reduce((sum, s) => sum + s.chapters.length, 0);

    const extraUrls = meta.secondaryPortal
      ? [
          { label: `${meta.boardCode} Main Portal`, url: meta.officialPortal },
          { label: `${meta.stateName} SCERT Portal`, url: meta.secondaryPortal }
        ]
      : undefined;

    result[meta.boardId] = {
      id: meta.boardId,
      label: meta.label,
      shortName: meta.shortName,
      classLabel: `${meta.class11Display} & ${meta.class12Display}`,
      badge: `${meta.boardCode} 2026–27`,
      academicYear: `2026–27 ${meta.boardCode} Curriculum`,
      officialDocumentTitle: `${meta.stateName} (${meta.boardCode}) Class 11 & Class 12 Curriculum`,
      sourceUrl: meta.officialPortal,
      additionalSourceUrls: extraUrls,
      hubTitle: `${meta.stateName} (${meta.boardCode}) Intermediate / +2 Learning Hub`,
      hubSubtitle: `State-specific Class 11 & Class 12 curriculum across Science, Commerce, and Humanities with easy-English Concept Notes, Connected Mind Maps, Concept Visualizations, Real-Life Usage, Chapter Quizzes, and Educational Videos.`,
      syllabusTabLabel: `${meta.boardCode} Complete Learning Hub`,
      definitionLabel: `Clear ${meta.boardCode} Concept Definition`,
      isAvailable: true,
      verificationNotes: meta.syllabusSourceNote,
      subjects: class11Subjects,
      classes: {
        'Class 11': {
          classLevel: 'Class 11',
          classDisplayName: meta.class11Display,
          academicYear: '2026–27',
          officialDocumentTitle: `${meta.stateName} ${meta.boardCode} — ${meta.class11Display}`,
          sourceUrl: meta.officialPortal,
          additionalSourceUrls: extraUrls,
          verificationStatus: 'verified',
          isAvailable: true,
          verificationNotes: meta.syllabusSourceNote,
          hubTitle: `${meta.stateName} (${meta.boardCode}) — ${meta.class11Display} Learning Hub`,
          hubSubtitle: `${class11Subjects.length} subjects (${c11Count} chapters) structured for ${meta.stateName} ${meta.class11Display} students.`,
          syllabusTabLabel: `${meta.boardCode} ${meta.class11Display} (${c11Count} Chapters)`,
          subjects: class11Subjects
        },
        'Class 12': {
          classLevel: 'Class 12',
          classDisplayName: meta.class12Display,
          academicYear: '2026–27',
          officialDocumentTitle: `${meta.stateName} ${meta.boardCode} — ${meta.class12Display}`,
          sourceUrl: meta.officialPortal,
          additionalSourceUrls: extraUrls,
          verificationStatus: 'verified',
          isAvailable: true,
          verificationNotes: meta.syllabusSourceNote,
          hubTitle: `${meta.stateName} (${meta.boardCode}) — ${meta.class12Display} Learning Hub`,
          hubSubtitle: `${class12Subjects.length} subjects (${c12Count} chapters) structured for ${meta.stateName} ${meta.class12Display} students.`,
          syllabusTabLabel: `${meta.boardCode} ${meta.class12Display} (${c12Count} Chapters)`,
          subjects: class12Subjects
        }
      }
    };
  }

  return result;
}
