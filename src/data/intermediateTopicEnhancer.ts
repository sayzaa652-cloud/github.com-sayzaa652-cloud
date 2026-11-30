import {
  ChapterLearningSuite,
  ConceptNoteItem,
  LearningResourceLink,
  QuizQuestion,
  RealLifeApplication,
  SubjectCurriculumData
} from './mpcLearningHubData';
import { ConceptMindMapData, MindMapBranch } from './mathMindMapData';
import { BoardClassLevel } from './boardChapterBuilder';

export type SubjectDomain =
  | 'math'
  | 'physics'
  | 'chemistry'
  | 'biology'
  | 'economics'
  | 'commerce'
  | 'civics'
  | 'history'
  | 'cs'
  | 'statistics';

export type RegionalLanguageOption = NonNullable<LearningResourceLink['language']>;

export interface IndianStateOption {
  id: string;
  label: string;
  defaultBoardId: string;
  regionalLanguage: RegionalLanguageOption;
}

export const INDIAN_STATES_FOR_INTERMEDIATE: IndianStateOption[] = [
  { id: 'All States / National', label: 'All India / National (CBSE / CISCE)', defaultBoardId: 'CBSE', regionalLanguage: 'Hindi' },
  { id: 'Andhra Pradesh', label: 'Andhra Pradesh', defaultBoardId: 'AP Board', regionalLanguage: 'Telugu' },
  { id: 'Arunachal Pradesh', label: 'Arunachal Pradesh', defaultBoardId: 'Arunachal Pradesh Board', regionalLanguage: 'Hindi' },
  { id: 'Assam', label: 'Assam', defaultBoardId: 'Assam Board', regionalLanguage: 'Assamese' },
  { id: 'Bihar', label: 'Bihar', defaultBoardId: 'Bihar Board', regionalLanguage: 'Hindi' },
  { id: 'Chhattisgarh', label: 'Chhattisgarh', defaultBoardId: 'Chhattisgarh Board', regionalLanguage: 'Hindi' },
  { id: 'Delhi / NCR', label: 'Delhi / NCR (CBSE)', defaultBoardId: 'CBSE', regionalLanguage: 'Hindi' },
  { id: 'Goa', label: 'Goa', defaultBoardId: 'Goa Board', regionalLanguage: 'Konkani' },
  { id: 'Gujarat', label: 'Gujarat', defaultBoardId: 'Gujarat Board', regionalLanguage: 'Gujarati' },
  { id: 'Haryana', label: 'Haryana', defaultBoardId: 'Haryana Board', regionalLanguage: 'Hindi' },
  { id: 'Himachal Pradesh', label: 'Himachal Pradesh', defaultBoardId: 'Himachal Pradesh Board', regionalLanguage: 'Hindi' },
  { id: 'Jharkhand', label: 'Jharkhand', defaultBoardId: 'Jharkhand Board', regionalLanguage: 'Hindi' },
  { id: 'Karnataka', label: 'Karnataka', defaultBoardId: 'Karnataka Board', regionalLanguage: 'Kannada' },
  { id: 'Kerala', label: 'Kerala', defaultBoardId: 'Kerala Board', regionalLanguage: 'Malayalam' },
  { id: 'Madhya Pradesh', label: 'Madhya Pradesh', defaultBoardId: 'Madhya Pradesh Board', regionalLanguage: 'Hindi' },
  { id: 'Maharashtra', label: 'Maharashtra', defaultBoardId: 'Maharashtra Board', regionalLanguage: 'Marathi' },
  { id: 'Manipur', label: 'Manipur', defaultBoardId: 'Manipur Board', regionalLanguage: 'Hindi' },
  { id: 'Meghalaya', label: 'Meghalaya', defaultBoardId: 'Meghalaya Board', regionalLanguage: 'Hindi' },
  { id: 'Mizoram', label: 'Mizoram', defaultBoardId: 'Mizoram Board', regionalLanguage: 'Hindi' },
  { id: 'Nagaland', label: 'Nagaland', defaultBoardId: 'Nagaland Board', regionalLanguage: 'Hindi' },
  { id: 'Odisha', label: 'Odisha', defaultBoardId: 'Odisha Board', regionalLanguage: 'Odia' },
  { id: 'Punjab', label: 'Punjab', defaultBoardId: 'Punjab Board', regionalLanguage: 'Punjabi' },
  { id: 'Rajasthan', label: 'Rajasthan', defaultBoardId: 'Rajasthan Board', regionalLanguage: 'Hindi' },
  { id: 'Sikkim', label: 'Sikkim', defaultBoardId: 'Sikkim Board', regionalLanguage: 'Hindi' },
  { id: 'Tamil Nadu', label: 'Tamil Nadu', defaultBoardId: 'Tamil Nadu Board', regionalLanguage: 'Tamil' },
  { id: 'Telangana', label: 'Telangana', defaultBoardId: 'Telangana Board', regionalLanguage: 'Telugu' },
  { id: 'Tripura', label: 'Tripura', defaultBoardId: 'Tripura Board', regionalLanguage: 'Bengali' },
  { id: 'Uttar Pradesh', label: 'Uttar Pradesh', defaultBoardId: 'Uttar Pradesh Board', regionalLanguage: 'Hindi' },
  { id: 'Uttarakhand', label: 'Uttarakhand', defaultBoardId: 'Uttarakhand Board', regionalLanguage: 'Hindi' },
  { id: 'West Bengal', label: 'West Bengal', defaultBoardId: 'West Bengal Board', regionalLanguage: 'Bengali' }
];

export function resolveStateFromProfileOrBoard(profileState?: string, boardId?: string): string {
  if (profileState) {
    const p = profileState.toLowerCase();
    const matched = INDIAN_STATES_FOR_INTERMEDIATE.find(
      (st) => st.id !== 'All States / National' && p.includes(st.id.toLowerCase())
    );
    if (matched) return matched.id;
    if (p.includes('delhi')) return 'Delhi / NCR';
  }
  if (boardId) {
    const byBoard = INDIAN_STATES_FOR_INTERMEDIATE.find(
      (st) => st.id !== 'All States / National' && st.defaultBoardId === boardId
    );
    if (byBoard) return byBoard.id;
  }
  return 'All States / National';
}

export function getRegionalLanguageForBoardOrState(stateId: string, boardId: string): RegionalLanguageOption {
  const byBoard = INDIAN_STATES_FOR_INTERMEDIATE.find(
    (st) => st.id !== 'All States / National' && st.defaultBoardId === boardId
  );
  if (byBoard) return byBoard.regionalLanguage;
  const byState = INDIAN_STATES_FOR_INTERMEDIATE.find((st) => st.id === stateId);
  if (byState) return byState.regionalLanguage;
  return 'Hindi';
}

export interface ChapterTopicItem {
  id: string;
  title: string;
  sourceNoteId: string;
  definition: string;
  simpleExplanation: string;
  importantConcepts: string[];
  formula?: string;
  hasFormula: boolean;
  workedExample: string;
  commonMistakes: string[];
  revisionTakeaway: string;
}

export interface EnhancedMindMapBranch extends MindMapBranch {
  subtopics: string[];
  connectionLabel: string;
}

export interface EnhancedMindMapData extends Omit<ConceptMindMapData, 'branches'> {
  selectedTopicTitle?: string;
  branches: EnhancedMindMapBranch[];
}

export function detectSubjectDomain(subjectTitle: string): SubjectDomain {
  const s = subjectTitle.toLowerCase();
  if (s.includes('stat')) return 'statistics';
  if (s.includes('computer') || s.includes('informatics')) return 'cs';
  if (s.includes('phys')) return 'physics';
  if (s.includes('chem')) return 'chemistry';
  if (s.includes('botany') || s.includes('zoology') || s.includes('bio')) return 'biology';
  if (s.includes('econ')) return 'economics';
  if (s.includes('account') || s.includes('book-keeping') || s.includes('commerce') || s.includes('business') || s.includes('ocm') || s.includes('secretarial')) return 'commerce';
  if (s.includes('civic') || s.includes('political')) return 'civics';
  if (s.includes('hist') || s.includes('sociol')) return 'history';
  return 'math';
}

function isSymbolicFormula(formulaText: string | undefined, domain: SubjectDomain): boolean {
  if (!formulaText) return false;
  const trimmed = formulaText.trim();
  if (!trimmed) return false;
  // Quantitative domains or strings containing mathematical operators/equations
  const hasMathSymbols = /[=∑∫√±×÷²³^]|lim\b|sin\b|cos\b|tan\b|log\b|nCr|nPr|→|Δ|λ|ε|μ|π|σ|Π/i.test(trimmed);
  if (hasMathSymbols) return true;
  if (domain === 'math' || domain === 'physics' || domain === 'chemistry' || domain === 'statistics' || domain === 'economics') {
    return trimmed.length <= 120;
  }
  return false;
}

function cleanBulletTopicTitle(raw: string): string {
  return raw
    .replace(/^Board Focus:\s*/i, '')
    .replace(/^Core Rule \/ Law:\s*/i, '')
    .replace(/\.$/, '')
    .trim();
}

function splitFormulaRule(rawFormula?: string): string {
  if (!rawFormula) return '';
  return rawFormula.split('|')[0]?.trim() || rawFormula.trim();
}

/**
 * Extracts 3-5 clean, curriculum-specific topics from any chapter across all boards.
 */
export function extractChapterTopics(
  chapter: ChapterLearningSuite,
  subjectTitle: string,
  boardLabel: string,
  classLevel: BoardClassLevel
): ChapterTopicItem[] {
  const domain = detectSubjectDomain(subjectTitle);
  const notes = chapter.conceptNotes || [];
  if (notes.length === 0) return [];

  const isRichTemplateWrapper =
    notes.length <= 2 &&
    notes.some((n) => /—\s*(Core Syllabus Topics|Key Principles & Exam Focus)/i.test(n.conceptHeading));

  const topics: ChapterTopicItem[] = [];
  const seenTitles = new Set<string>();

  if (!isRichTemplateWrapper && notes.length >= 2) {
    notes.forEach((n, idx) => {
      const title = n.conceptHeading.trim();
      const keyLower = title.toLowerCase();
      if (!seenTitles.has(keyLower)) {
        seenTitles.add(keyLower);
        const formulaValid = isSymbolicFormula(n.formula, domain);
        topics.push({
          id: `topic_${chapter.chapterNumber}_${idx + 1}`,
          title,
          sourceNoteId: n.id,
          definition: n.terminology?.[0]
            ? `${n.terminology[0].term}: ${n.terminology[0].definition}`
            : n.simpleMeaning,
          simpleExplanation: n.simpleMeaning,
          importantConcepts: n.keyPoints?.length ? n.keyPoints : [n.simpleMeaning],
          formula: n.formula,
          hasFormula: formulaValid,
          workedExample: n.easyExample || `Apply ${title} in a ${classLevel} ${boardLabel} solved problem.`,
          commonMistakes: n.commonMistakes?.length
            ? n.commonMistakes
            : [`Skipping standard ${subjectTitle} conventions while solving ${title} questions.`],
          revisionTakeaway: n.shortSummary || `${title} is a core topic of ${chapter.chapterName}.`
        });
      }
    });
  }

  // Expand subtopics cleanly from keyPoints for wrapper-built chapters (or single-note MPC chapters)
  if (topics.length < 3) {
    const primaryNote = notes[0];
    const secondaryNote = notes[1];
    const formulaParts = (primaryNote?.formula || '')
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);

    const candidateSubtopics: string[] = [];
    notes.forEach((n) => {
      (n.keyPoints || []).forEach((pt) => {
        const cleaned = cleanBulletTopicTitle(pt);
        if (
          cleaned.length > 5 &&
          !/^Board Focus:/i.test(pt) &&
          !/^Prescribed in /i.test(pt) &&
          !/^Covers official definitions/i.test(pt) &&
          !/^Core Rule \/ Law:/i.test(pt) &&
          !candidateSubtopics.some((c) => c.toLowerCase() === cleaned.toLowerCase())
        ) {
          candidateSubtopics.push(cleaned);
        }
      });
    });

    // If a single keyPoint contains multiple semicolon/comma clauses, keep it clean & concise
    candidateSubtopics.slice(0, 4).forEach((rawTopic, idx) => {
      const shortTitle =
        rawTopic.length > 78
          ? `${rawTopic.slice(0, 74).replace(/\s+\S*$/, '')}...`
          : rawTopic;
      const lower = shortTitle.toLowerCase();
      if (seenTitles.has(lower)) return;
      seenTitles.add(lower);

      const assignedFormula = formulaParts[idx] || primaryNote?.formula;
      const formulaValid = isSymbolicFormula(assignedFormula, domain);
      const primaryMistake =
        primaryNote?.commonMistakes?.[0] ||
        secondaryNote?.commonMistakes?.[0] ||
        `Confusing key definitions or conditions inside ${shortTitle}.`;

      topics.push({
        id: `topic_${chapter.chapterNumber}_sub_${idx + 1}`,
        title: shortTitle,
        sourceNoteId: primaryNote?.id || `note_${chapter.chapterNumber}`,
        definition: `${shortTitle} — Under ${boardLabel} ${classLevel} ${subjectTitle} (Chapter ${chapter.chapterNumber}: ${chapter.chapterName}), this topic explains: ${rawTopic}.`,
        simpleExplanation: `${chapter.introSimpleEnglish} Specifically focusing on "${rawTopic}", students examine how this subtopic fits into ${chapter.chapterName}${assignedFormula ? ` using ${assignedFormula}` : ''}.`,
        importantConcepts: [
          `Focus Topic: ${rawTopic}`,
          `Syllabus Context: ${boardLabel} • ${classLevel} • ${subjectTitle} (Ch. ${chapter.chapterNumber})`,
          ...(assignedFormula ? [`Core Principle / Expression: ${assignedFormula}`] : []),
          ...(candidateSubtopics.filter((t) => t !== rawTopic).slice(0, 2).map((t) => `Connected Concept: ${t}`))
        ],
        formula: assignedFormula,
        hasFormula: formulaValid,
        workedExample:
          idx === 0 && primaryNote?.easyExample
            ? primaryNote.easyExample
            : `Study a ${classLevel} ${boardLabel} board example on "${shortTitle}" within ${chapter.chapterName}: identify given conditions${formulaValid && assignedFormula ? `, apply ${splitFormulaRule(assignedFormula)},` : ','} and verify each step clearly.`,
        commonMistakes: [
          primaryMistake,
          `Treating ${shortTitle} without checking assumptions prescribed in ${chapter.chapterName}.`
        ],
        revisionTakeaway: `${shortTitle}: Master its definition, conditions${formulaValid ? ', key formula' : ''}, and typical ${classLevel} exam problems.`
      });
    });
  }

  // Ensure at least 2 topics exist even for sparse notes
  if (topics.length === 0 && notes[0]) {
    const n = notes[0];
    topics.push({
      id: `topic_${chapter.chapterNumber}_1`,
      title: n.conceptHeading,
      sourceNoteId: n.id,
      definition: n.simpleMeaning,
      simpleExplanation: n.simpleMeaning,
      importantConcepts: n.keyPoints,
      formula: n.formula,
      hasFormula: isSymbolicFormula(n.formula, domain),
      workedExample: n.easyExample,
      commonMistakes: n.commonMistakes,
      revisionTakeaway: n.shortSummary
    });
  }

  return topics;
}

/**
 * Generates an enriched, hierarchical + radial Mind Map dynamically linked to the selected board,
 * class, stream, subject, chapter, and selected topic.
 */
export function getTopicEnhancedMindMap(
  baseMindMap: ConceptMindMapData | null,
  subject: SubjectCurriculumData,
  chapter: ChapterLearningSuite,
  topics: ChapterTopicItem[],
  selectedTopic: ChapterTopicItem | null,
  boardLabel: string,
  classLevel: BoardClassLevel,
  stream: string
): EnhancedMindMapData {
  const colors: MindMapBranch['colorTheme'][] = ['amber', 'emerald', 'sky', 'purple', 'rose', 'indigo', 'teal', 'coral'];
  const icons = ['BookOpen', 'Layers', 'Sparkles', 'Zap', 'Compass', 'ShieldCheck', 'Grid', 'Combine'];

  const firstNote = chapter.conceptNotes?.[0];
  const chapterTerms = (chapter.conceptNotes || []).flatMap((n) => n.terminology || []);
  const chapterRealUses = getTopicRealLifeUses(subject.subjectTitle, chapter, selectedTopic, boardLabel, classLevel);

  if (selectedTopic) {
    // Topic-focused Mind Map showing Chapter -> Selected Topic -> 6 Rich Multi-Level Branches
    const topicBranches: EnhancedMindMapBranch[] = [
      {
        id: `${selectedTopic.id}_def`,
        title: 'Core Definition & Meaning',
        iconName: 'BookOpen',
        colorTheme: 'amber',
        connectionLabel: 'Defines Topic',
        whatDoesItMean: selectedTopic.simpleExplanation,
        exactDefinition: selectedTopic.definition,
        keyPoints: selectedTopic.importantConcepts.slice(0, 4),
        subtopics: [
          `Core Idea: ${selectedTopic.title}`,
          ...chapterTerms.slice(0, 2).map((t) => `${t.term}: ${t.definition.slice(0, 68)}`),
          `Unit: Ch. ${chapter.chapterNumber} (${chapter.chapterName})`
        ].slice(0, 4),
        commonMistakes: selectedTopic.commonMistakes,
        realLifeApp: `Foundational pillar in ${boardLabel} ${classLevel} ${subject.subjectTitle}.`
      },
      {
        id: `${selectedTopic.id}_concepts`,
        title: 'Important Sub-Concepts',
        iconName: 'Layers',
        colorTheme: 'emerald',
        connectionLabel: 'Breaks Down Into',
        whatDoesItMean: `Key syllabus ideas connected inside ${selectedTopic.title} for ${stream}.`,
        keyPoints: selectedTopic.importantConcepts,
        subtopics: (selectedTopic.importantConcepts.length >= 2
          ? selectedTopic.importantConcepts
          : topics.map((t) => t.title)
        ).slice(0, 4),
        realLifeApp: selectedTopic.revisionTakeaway
      },
      {
        id: `${selectedTopic.id}_formula`,
        title: selectedTopic.hasFormula ? 'Key Formula & Rule' : 'Governing Principle',
        iconName: 'Sparkles',
        colorTheme: 'sky',
        connectionLabel: selectedTopic.hasFormula ? 'Governs Calculation' : 'Establishes Framework',
        whatDoesItMean: selectedTopic.formula
          ? `Core relation used across ${selectedTopic.title}: ${selectedTopic.formula}`
          : `Core principle governing ${selectedTopic.title} inside ${chapter.chapterName}.`,
        formula: selectedTopic.formula,
        keyPoints: [
          selectedTopic.formula || selectedTopic.revisionTakeaway,
          `Verify standard ${subject.subjectTitle} terminology, assumptions, and units.`
        ],
        subtopics: [
          selectedTopic.formula ? splitFormulaRule(selectedTopic.formula) : selectedTopic.title,
          'Conditions & Constraints',
          'Standard Representation'
        ],
        commonMistakes: selectedTopic.commonMistakes
      },
      {
        id: `${selectedTopic.id}_example`,
        title: 'Worked Example & Method',
        iconName: 'Grid',
        colorTheme: 'purple',
        connectionLabel: 'Applies Step-by-Step',
        whatDoesItMean: selectedTopic.workedExample,
        keyPoints: [
          'Read given values or scenario conditions carefully.',
          `Connect inputs to ${selectedTopic.title} rules.`,
          'Verify units, signs, and logical justification.'
        ],
        example: selectedTopic.workedExample,
        subtopics: ['1. Identify Inputs', '2. Apply Core Principle', '3. Verify Final Output'],
        commonMistakes: selectedTopic.commonMistakes
      },
      {
        id: `${selectedTopic.id}_mistakes`,
        title: 'Exam Pitfalls & Checklist',
        iconName: 'ShieldCheck',
        colorTheme: 'rose',
        connectionLabel: 'Prevents Errors',
        whatDoesItMean: `Quick revision checklist and common student mistakes to avoid in ${selectedTopic.title}.`,
        keyPoints: [selectedTopic.revisionTakeaway, ...selectedTopic.commonMistakes],
        subtopics: [
          selectedTopic.commonMistakes[0] || 'Check Sign & Units',
          selectedTopic.commonMistakes[1] || 'Avoid Conceptual Mix-ups',
          'Final Board Revision Check'
        ].slice(0, 3),
        commonMistakes: selectedTopic.commonMistakes,
        realLifeApp: selectedTopic.revisionTakeaway
      },
      {
        id: `${selectedTopic.id}_reallife`,
        title: 'Real-Life Usage & Careers',
        iconName: 'Compass',
        colorTheme: 'teal',
        connectionLabel: 'Applies in Real World',
        whatDoesItMean: chapterRealUses[0]?.relatableExample || chapterRealUses[0]?.scenario || `Practical usage of ${selectedTopic.title}.`,
        keyPoints: [
          chapterRealUses[0]?.whereIsItUsed || `Real-world applications of ${subject.subjectTitle}`,
          chapterRealUses[0]?.industriesAndCareers || `Careers connected to ${stream}`
        ],
        subtopics: [
          chapterRealUses[0]?.whereIsItUsed?.split(',')[0]?.trim() || 'Everyday Practical Use',
          chapterRealUses[0]?.industriesAndCareers?.split(',')[0]?.trim() || 'Industry Applications',
          'Practical Skill Connection'
        ],
        realLifeApp: chapterRealUses[0]?.whatIsItUsedFor || chapterRealUses[0]?.scenario
      }
    ];

    return {
      id: `mm_${boardLabel}_${classLevel}_${subject.subjectId}_ch${chapter.chapterNumber}_${selectedTopic.id}`,
      chapterNumber: chapter.chapterNumber,
      chapterName: selectedTopic.title,
      subject: subject.subjectTitle,
      conceptHeading: `${selectedTopic.title} — Connected Mind Map`,
      tagline: `${boardLabel} • ${classLevel} (${stream}) • Chapter ${chapter.chapterNumber}: ${chapter.chapterName}`,
      centralIcon: 'Layers',
      summary: selectedTopic.simpleExplanation,
      selectedTopicTitle: selectedTopic.title,
      branches: topicBranches
    };
  }

  // Chapter-wide Mind Map: Guarantee 5 to 7 rich connected branches with Level-2 subtopics
  const baseBranches = baseMindMap?.branches || [];
  const expandedTopics = topics.length >= 2 ? topics : extractChapterTopics(chapter, subject.subjectTitle, boardLabel, classLevel);

  const enrichedBase: EnhancedMindMapBranch[] = baseBranches.map((b, idx) => ({
    ...b,
    subtopics: (
      b.keyPoints?.length
        ? b.keyPoints
        : expandedTopics[idx]?.importantConcepts || expandedTopics.map((t) => t.title)
    ).slice(0, 4),
    connectionLabel:
      idx === 0
        ? 'Core Foundation'
        : idx === 1
        ? 'Key Principles'
        : idx === 2
        ? 'Methods & Rules'
        : 'Applied Concept'
  }));

  if (enrichedBase.length >= 5) {
    return {
      ...(baseMindMap as ConceptMindMapData),
      tagline: `${boardLabel} • ${classLevel} (${stream}) • ${subject.subjectTitle}`,
      branches: enrichedBase.slice(0, 7)
    };
  }

  // Build 6 comprehensive, non-redundant branches (Major Syllabus Concepts + Supporting Pillars)
  const assembled: EnhancedMindMapBranch[] = [];
  const usedTitles = new Set<string>();
  const pushBranch = (br: EnhancedMindMapBranch) => {
    const key = br.title.toLowerCase().trim();
    if (usedTitles.has(key)) return;
    usedTitles.add(key);
    assembled.push(br);
  };

  // Branch 1: Clear Definition & Core Meaning
  pushBranch({
    id: `${subject.subjectId}_ch${chapter.chapterNumber}_def`,
    title: chapterTerms[0]?.term ? `Definition: ${chapterTerms[0].term}` : 'Core Definition & Foundation',
    iconName: 'BookOpen',
    colorTheme: 'amber',
    connectionLabel: 'Defines Chapter',
    whatDoesItMean: chapter.introSimpleEnglish,
    exactDefinition: chapterTerms[0]
      ? `${chapterTerms[0].term}: ${chapterTerms[0].definition}`
      : firstNote?.simpleMeaning || chapter.introSimpleEnglish,
    keyPoints: firstNote?.keyPoints?.slice(0, 4) || [chapter.introSimpleEnglish],
    subtopics: [
      ...(chapterTerms.slice(0, 2).map((t) => `${t.term}: ${t.definition.slice(0, 70)}`)),
      ...(firstNote?.keyPoints?.slice(0, 2).map(cleanBulletTopicTitle) || [])
    ].slice(0, 4),
    commonMistakes: firstNote?.commonMistakes,
    realLifeApp: firstNote?.shortSummary
  });

  // Branches 2..4: Distinct Syllabus Subtopics from Chapter Topics
  expandedTopics.slice(0, 3).forEach((tp, idx) => {
    pushBranch({
      id: `${subject.subjectId}_ch${chapter.chapterNumber}_topic_${idx + 1}`,
      title: tp.title,
      iconName: icons[(idx + 1) % icons.length],
      colorTheme: colors[(idx + 1) % colors.length],
      connectionLabel: `Subtopic ${idx + 1}`,
      whatDoesItMean: tp.simpleExplanation,
      exactDefinition: tp.definition,
      keyPoints: tp.importantConcepts,
      formula: tp.formula,
      example: tp.workedExample,
      commonMistakes: tp.commonMistakes,
      realLifeApp: tp.revisionTakeaway,
      subtopics: [
        ...(tp.importantConcepts.slice(0, 2).map(cleanBulletTopicTitle)),
        ...(tp.formula ? [`Rule: ${splitFormulaRule(tp.formula)}`] : [])
      ].slice(0, 3)
    });
  });

  // Branch 5: Key Formulas, Rules & Worked Example
  const primaryFormula = firstNote?.formula || chapter.conceptNotes?.[1]?.formula;
  const workedEx = firstNote?.easyExample || chapter.practiceProblems?.[0]?.problemText;
  pushBranch({
    id: `${subject.subjectId}_ch${chapter.chapterNumber}_formula_ex`,
    title: primaryFormula ? 'Formulas, Rules & Example' : 'Governing Principles & Example',
    iconName: 'Sparkles',
    colorTheme: 'sky',
    connectionLabel: 'Applies Formula & Steps',
    whatDoesItMean: workedEx || chapter.introSimpleEnglish,
    formula: primaryFormula,
    example: workedEx,
    keyPoints: [
      ...(primaryFormula ? [`Core Formula / Law: ${primaryFormula}`] : []),
      ...(workedEx ? [`Worked Example: ${workedEx}`] : []),
      ...(firstNote?.commonMistakes?.slice(0, 1).map((m) => `Avoid Mistake: ${m}`) || [])
    ],
    subtopics: [
      primaryFormula ? splitFormulaRule(primaryFormula) : 'Core Governing Method',
      workedEx ? `Example: ${workedEx.slice(0, 72)}${workedEx.length > 72 ? '...' : ''}` : 'Step-by-Step Solution',
      firstNote?.commonMistakes?.[0] ? `Watch Out: ${firstNote.commonMistakes[0].slice(0, 68)}` : 'Exam Precision Check'
    ],
    commonMistakes: firstNote?.commonMistakes
  });

  // Branch 6: Real-Life Applications & Career Uses
  const primaryReal = chapterRealUses[0];
  pushBranch({
    id: `${subject.subjectId}_ch${chapter.chapterNumber}_reallife`,
    title: 'Real-Life Uses & Careers',
    iconName: 'Compass',
    colorTheme: 'teal',
    connectionLabel: 'Connects to Real Life',
    whatDoesItMean: primaryReal?.relatableExample || primaryReal?.scenario || `Practical applications of ${chapter.chapterName}.`,
    keyPoints: [
      primaryReal?.whereIsItUsed || 'Used across everyday problem-solving and modern industries.',
      primaryReal?.industriesAndCareers || `Key skills for ${stream} degree & career pathways.`
    ],
    subtopics: [
      primaryReal?.whereIsItUsed ? `Used In: ${primaryReal.whereIsItUsed.slice(0, 64)}` : 'Industry Usage',
      primaryReal?.relatableExample ? `Daily Example: ${primaryReal.relatableExample.slice(0, 64)}` : 'Everyday Scenario',
      primaryReal?.industriesAndCareers ? `Careers: ${primaryReal.industriesAndCareers.slice(0, 64)}` : 'Career Pathways'
    ],
    realLifeApp: primaryReal?.whatIsItUsedFor || primaryReal?.scenario
  });

  // Ensure minimum 5 branches even if topic titles overlapped
  if (assembled.length < 5) {
    pushBranch({
      id: `${subject.subjectId}_ch${chapter.chapterNumber}_checklist`,
      title: 'Exam Pitfalls & Revision',
      iconName: 'ShieldCheck',
      colorTheme: 'rose',
      connectionLabel: 'Prevents Mistakes',
      whatDoesItMean: firstNote?.shortSummary || `Key revision checks for ${chapter.chapterName}.`,
      keyPoints: firstNote?.commonMistakes || [`Verify conditions in ${chapter.chapterName} before concluding.`],
      subtopics: [
        firstNote?.commonMistakes?.[0] || 'Check Formula & Units',
        firstNote?.shortSummary || 'Revise Core Definitions',
        'Attempt 10-MCQ Chapter Quiz'
      ],
      commonMistakes: firstNote?.commonMistakes
    });
  }

  return {
    id: `mm_ch_${subject.subjectId}_${chapter.chapterNumber}`,
    chapterNumber: chapter.chapterNumber,
    chapterName: chapter.chapterName,
    subject: subject.subjectTitle,
    conceptHeading: `${chapter.chapterName} — Connected Mind Map`,
    tagline: `${boardLabel} • ${classLevel} (${stream}) • ${assembled.length} Connected Branches`,
    centralIcon: 'Layers',
    summary: chapter.introSimpleEnglish,
    branches: assembled.slice(0, 7)
  };
}

/**
 * Generates domain-accurate, relatable Real-Life Usage cards for any selected chapter + topic.
 */
export function getTopicRealLifeUses(
  subjectTitle: string,
  chapter: ChapterLearningSuite,
  selectedTopic: ChapterTopicItem | null,
  boardLabel: string,
  classLevel: BoardClassLevel
): RealLifeApplication[] {
  const domain = detectSubjectDomain(subjectTitle);
  const focusName = selectedTopic ? selectedTopic.title : chapter.chapterName;
  const formulaNote = selectedTopic?.formula || chapter.conceptNotes?.[0]?.formula || focusName;

  const domainMeta: Record<
    SubjectDomain,
    { where: string; industries: string; everydaySample: string; icon: string; method: string }
  > = {
    math: {
      where: 'Data science, software engineering, architectural design, GPS navigation, financial modeling, and cryptography.',
      industries: 'Software & AI Engineers, Quantitative Analysts, Civil/Aerospace Engineers, Statisticians, Actuaries',
      everydaySample: `Checking optimal phone/internet routes, calculating loan EMIs, or scaling graphics in video games using principles from ${focusName}.`,
      icon: 'Grid',
      method: `Represent real quantities symbolically, apply ${splitFormulaRule(formulaNote)}, and verify boundary constraints.`
    },
    physics: {
      where: 'Electric vehicles, smartphones, fiber-optic internet, medical imaging (MRI/X-Ray), solar power grids, and bridges.',
      industries: 'Mechanical & Electrical Engineers, Aerospace Scientists, Renewable Energy Engineers, Medical Physicists',
      everydaySample: `Understanding why seatbelts lock on sudden braking, how smartphone chargers step down AC voltage, or how lenses focus camera light via ${focusName}.`,
      icon: 'Zap',
      method: `Measure physical quantities in SI units, model interactions using ${splitFormulaRule(formulaNote)}, and test predictions experimentally.`
    },
    chemistry: {
      where: 'Pharmaceutical drug synthesis, EV lithium batteries, water purification plants, fertilizers, polymers, and food preservation.',
      industries: 'Chemical Engineers, Pharmacists, Materials Scientists, Petrochemical Analysts, Environmental Chemists',
      everydaySample: `Seeing how antacids neutralize stomach acidity, why rust forms on iron gates, or how cold packs absorb heat through ${focusName}.`,
      icon: 'FlaskConical',
      method: `Balance reaction stoichiometry, track molecular/ionic behavior via ${splitFormulaRule(formulaNote)}, and control temperature/concentration.`
    },
    biology: {
      where: 'Clinical diagnostics, vaccine & insulin biotechnology, high-yield sustainable farming, soil ecology, and wildlife conservation.',
      industries: 'Doctors, Biotechnologists, Genetic Counselors, Agricultural Scientists, Pharmacologists, Ecologists',
      everydaySample: `Observing how yogurt ferments, why indoor plants bend toward sunlight, or how blood reports monitor physiological balance in ${focusName}.`,
      icon: 'Brain',
      method: `Observe cellular/physiological structures, trace biochemical pathways (${splitFormulaRule(formulaNote)}), and analyze living responses.`
    },
    economics: {
      where: 'RBI monetary policy, Union Budget planning, household inflation tracking, corporate pricing strategy, and global trade.',
      industries: 'Economists, Policy Analysts, Investment Bankers, RBI/Civil Service Officers, Business Strategists',
      everydaySample: `Why onion prices jump during poor monsoons, how UPI digital payments expand money circulation, or how families budget monthly expenses using ${focusName}.`,
      icon: 'IndianRupee',
      method: `Track supply-demand or macroeconomic indicators using ${splitFormulaRule(formulaNote)}, compare opportunity costs, and forecast outcomes.`
    },
    commerce: {
      where: 'Corporate balance sheets, GST compliance, startup fundraising, bank reconciliations, e-commerce logistics, and stock exchanges.',
      industries: 'Chartered Accountants (CA), Company Secretaries (CS), Financial Auditors, Corporate Managers, Entrepreneurs',
      everydaySample: `Reconciling monthly UPI/bank passbook entries against personal expense books, or reading an annual company Profit & Loss report through ${focusName}.`,
      icon: 'Building2',
      method: `Classify transactions accurately, maintain double-entry records (${splitFormulaRule(formulaNote)}), and audit statements for stakeholders.`
    },
    civics: {
      where: 'Indian Parliament lawmaking, Supreme Court constitutional review, municipal governance, Election Commission voting, and citizen rights.',
      industries: 'Civil Servants (IAS/IPS), Constitutional Lawyers, Public Policy Researchers, Journalists, Urban Planners',
      everydaySample: `Filing an RTI request, voting in local Panchayat/Municipal elections, or invoking Fundamental Rights protected under ${focusName}.`,
      icon: 'Shield',
      method: `Examine constitutional articles, institutional checks and balances (${splitFormulaRule(formulaNote)}), and civic participation mechanisms.`
    },
    history: {
      where: 'Museum heritage preservation, archaeological site conservation, constitutional policy context, tourism management, and cultural studies.',
      industries: 'Archaeologists, Historians, Museum Curators, Civil Service Aspirants, Heritage Architects, Educators',
      everydaySample: `Understanding the historical roots of local monuments, freedom struggle memorials, and democratic traditions explained in ${focusName}.`,
      icon: 'Globe',
      method: `Cross-verify primary inscriptions/records, trace cause-and-effect timelines (${splitFormulaRule(formulaNote)}), and evaluate socio-economic impact.`
    },
    cs: {
      where: 'Web applications, mobile apps, banking databases, cybersecurity encryption, automated sorting, and AI systems.',
      industries: 'Software Developers, Data Engineers, Cybersecurity Analysts, Database Administrators, Cloud Architects',
      everydaySample: `Searching contacts instantly on a phone or securing online payment OTPs through structured logic taught in ${focusName}.`,
      icon: 'Code',
      method: `Decompose tasks algorithmically, select clean data structures (${splitFormulaRule(formulaNote)}), and test edge cases.`
    },
    statistics: {
      where: 'Cricket analytics, weather forecasting, census surveys, clinical trials, quality control in factories, and financial risk scoring.',
      industries: 'Data Scientists, Business Analysts, Biostatisticians, Market Researchers, Actuaries',
      everydaySample: `Comparing class exam consistency using standard deviation or interpreting election exit polls using ${focusName}.`,
      icon: 'PieChart',
      method: `Collect unbiased samples, compute summary metrics via ${splitFormulaRule(formulaNote)}, and interpret variance/probability.`
    }
  };

  const meta = domainMeta[domain];
  const existing = (chapter.realLifeUses || []).map((item) => ({
    ...item,
    whatIsItUsedFor: item.whatIsItUsedFor || `${item.scenario} Core to ${boardLabel} ${classLevel} ${subjectTitle}.`,
    whereIsItUsed: item.whereIsItUsed || meta.where,
    relatableExample: item.relatableExample || item.scenario || meta.everydaySample,
    howIsItApplied: item.howIsItApplied || meta.method,
    industriesAndCareers: item.industriesAndCareers || meta.industries
  }));

  const topicSpotlight: RealLifeApplication = {
    title: selectedTopic
      ? `Practical Usage: ${selectedTopic.title}`
      : `Everyday & Industry Impact of ${chapter.chapterName}`,
    scenario: `How ${focusName} (${subjectTitle}) translates from ${classLevel} textbooks into practical work and everyday life.`,
    whatIsItUsedFor: selectedTopic
      ? `${selectedTopic.title} enables students and professionals to solve real problems in ${chapter.chapterName}: ${selectedTopic.revisionTakeaway}`
      : `${chapter.chapterName} equips learners to understand and solve practical ${subjectTitle} challenges.`,
    whereIsItUsed: meta.where,
    relatableExample: meta.everydaySample,
    howIsItApplied: meta.method,
    industriesAndCareers: meta.industries,
    iconName: existing[0]?.iconName || meta.icon
  };

  if (selectedTopic) {
    return [topicSpotlight, ...existing.slice(0, 1)];
  }
  if (existing.length >= 2) {
    return existing;
  }
  return [
    ...existing,
    {
      ...topicSpotlight,
      title: `Industry & Everyday Situations Using ${chapter.chapterName}`
    }
  ];
}

// Domain-specific clean distractor pools (strictly matched to same subject domain, zero cross-contamination)
const DOMAIN_CONCEPT_DISTRACTORS: Record<SubjectDomain, string[]> = {
  math: [
    'Cauchy-Schwarz Inequality: (a·b)² ≤ |a|²|b|²',
    'Euler Formula: e^(iθ) = cos θ + i sin θ',
    'Fundamental Theorem of Calculus: ∫ₐᵇ f′(x)dx = f(b) − f(a)',
    'De Morgan’s Set Law: (A ∪ B)′ = A′ ∩ B′',
    'Binomial General Term: T_(r+1) = nCr a^(n−r) b^r',
    'Determinant Transpose Property: det(Aᵀ) = det(A)'
  ],
  physics: [
    'Conservation of Linear Momentum: Σp_initial = Σp_final',
    'First Law of Thermodynamics: ΔQ = ΔU + ΔW',
    'Snell’s Law of Refraction: n₁ sin i = n₂ sin r',
    'Faraday’s Law of Induction: ε = −dΦ_B / dt',
    'Bernoulli’s Theorem: P + ½ρv² + ρgh = constant',
    'Coulomb’s Inverse Square Law: F = k q₁q₂ / r²'
  ],
  chemistry: [
    'Ideal Gas Equation: PV = nRT',
    'Henderson-Hasselbalch Equation: pH = pKₐ + log([A⁻]/[HA])',
    'Gibbs Free Energy Criterion: ΔG = ΔH − TΔS < 0',
    'Arrhenius Rate Equation: k = A e^(−Eₐ / RT)',
    'Nernst Cell Potential: E = E° − (0.0591/n) log Q',
    'Raoult’s Vapour Pressure Law: P_A = x_A P_A°'
  ],
  biology: [
    'Calvin Cycle Carbon Fixation (RuBisCO Enzyme)',
    'Mendel’s Law of Independent Assortment (9:3:3:1)',
    'Semi-Conservative DNA Replication (Meselson–Stahl)',
    'Sliding Filament Mechanism of Muscle Contraction',
    'Hardy-Weinberg Genetic Equilibrium: p² + 2pq + q² = 1',
    'Counter-Current Nephron Osmolarity Gradient'
  ],
  economics: [
    'Law of Diminishing Marginal Utility (Gossen’s First Law)',
    'Price Elasticity of Demand: E_d = (%ΔQ) / (%ΔP)',
    'Expenditure Method of National Income: GDP = C + I + G + (X − M)',
    'Credit Multiplier Ratio: 1 / Cash Reserve Ratio (CRR)',
    'Equilibrium Condition under Perfect Competition: P = MR = MC',
    'Fiscal Deficit Formula: Total Expenditure − Non-Debt Receipts'
  ],
  commerce: [
    'Dual Aspect Accounting Equation: Assets = Liabilities + Capital',
    'Bank Reconciliation Statement timing adjustment rule',
    'Memorandum of Association (MoA) & Capital Clause',
    'Realization Account closure on Partnership Dissolution',
    'Liquidity Quick Ratio: (Current Assets − Inventory) / Current Liabilities',
    'Cash Flow Classification under Accounting Standard 3 (AS-3)'
  ],
  civics: [
    'Montesquieu’s Doctrine of Separation of Powers',
    'Judicial Review Power under Articles 13, 32 & 226',
    '73rd Constitutional Amendment (Three-Tier Panchayati Raj)',
    'Directive Principles of State Policy (Part IV, Articles 36–51)',
    'Anti-Defection Provisions under the Tenth Schedule',
    'Non-Aligned Movement (NAM) & Panchsheel Principles'
  ],
  history: [
    'Harappan Urban Grid & Covered Drainage Architecture',
    'Ashoka’s Dhamma Edicts & Mauryan Provincial Administration',
    'Akbar’s Mansabdari Revenue & Administrative Hierarchy',
    'Bhakti-Sufi Vernacular Social Reform Traditions',
    'Non-Cooperation & Civil Disobedience Mass Mobilization',
    'States Reorganisation Act (1956) Linguistic Reorganization'
  ],
  cs: [
    'Binary Search Time Complexity O(log n) on Sorted Arrays',
    'Relational Primary Key & Foreign Key Referential Integrity',
    'LIFO Stack Push/Pop Execution Semantics',
    'TCP/IP Packet Switching & DNS Name Resolution',
    'Boolean De Morgan Logic Gate Equivalence',
    'SQL GROUP BY & HAVING Aggregate Filtering'
  ],
  statistics: [
    'Karl Pearson Correlation Coefficient r ∈ [−1, +1]',
    'Population Variance Formula: σ² = (1/N) Σ(xᵢ − μ)²',
    'Bayes’ Posterior Probability Conditioning Rule',
    'Laspeyres vs Paasche Price Index Weighting',
    'Cumulative Frequency Ogive Median Estimation',
    'Binomial Mean np and Variance npq Identity'
  ]
};

const LAZY_DIST_PATTERNS = [
  /medieval european guild history/i,
  /constitutional writ jurisdiction/i,
  /macroeconomic fiscal deficit accounting/i
];

function deterministicHash(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rotateOptionsDeterministically(
  correctOption: string,
  distractors: string[],
  seedStr: string
): { options: [string, string, string, string]; correctAnswerIndex: number } {
  const uniqueDistractors: string[] = [];
  const normCorrect = correctOption.trim().toLowerCase();

  for (const d of distractors) {
    const clean = d.trim();
    if (!clean) continue;
    if (clean.toLowerCase() === normCorrect) continue;
    if (!uniqueDistractors.some((u) => u.toLowerCase() === clean.toLowerCase())) {
      uniqueDistractors.push(clean);
    }
    if (uniqueDistractors.length === 3) break;
  }

  // Fallback unique padding if needed
  let padIdx = 1;
  while (uniqueDistractors.length < 3) {
    const candidate = `Alternative syllabus principle #${padIdx++} (not part of this topic)`;
    if (!uniqueDistractors.includes(candidate) && candidate.toLowerCase() !== normCorrect) {
      uniqueDistractors.push(candidate);
    }
  }

  const targetIndex = deterministicHash(seedStr) % 4;
  const options: string[] = [];
  let dPtr = 0;
  for (let i = 0; i < 4; i++) {
    if (i === targetIndex) {
      options.push(correctOption.trim());
    } else {
      options.push(uniqueDistractors[dPtr++]);
    }
  }

  return {
    options: options as [string, string, string, string],
    correctAnswerIndex: targetIndex
  };
}

/**
 * Generates strictly 10 unique, non-duplicate, 4-option MCQs relevant to the selected
 * State/Board, Class, Stream, Subject, Chapter, and Topic.
 */
export function generateTopicQuiz10MCQs(
  boardId: string,
  boardLabel: string,
  classLevel: BoardClassLevel,
  stream: string,
  subject: SubjectCurriculumData,
  chapter: ChapterLearningSuite,
  selectedTopic: ChapterTopicItem | null,
  allTopics: ChapterTopicItem[]
): QuizQuestion[] {
  const domain = detectSubjectDomain(subject.subjectTitle);
  const peerChapters = (subject.chapters || []).filter((c) => c.chapterNumber !== chapter.chapterNumber);
  const siblingChapterNames = peerChapters.map((c) => c.chapterName);
  const siblingFormulas = peerChapters
    .map((c) => c.conceptNotes?.[0]?.formula)
    .filter((f): f is string => Boolean(f && f.trim()));
  const siblingTopics = peerChapters
    .flatMap((c) => c.conceptNotes?.flatMap((n) => n.keyPoints || []) || [])
    .map(cleanBulletTopicTitle)
    .filter((t) => t.length > 6 && !/^Prescribed in /i.test(t) && !/^Covers official/i.test(t));

  const domainDistractors = DOMAIN_CONCEPT_DISTRACTORS[domain];
  const focusTopic = selectedTopic || allTopics[0];
  const focusName = focusTopic ? focusTopic.title : chapter.chapterName;
  const seedBase = `${boardId}_${classLevel}_${stream}_${subject.subjectId}_ch${chapter.chapterNumber}_${focusTopic?.id || 'all'}`;

  const questions: QuizQuestion[] = [];
  const usedQuestionStems = new Set<string>();

  const pushUniqueQuestion = (q: QuizQuestion) => {
    const stemKey = q.question.toLowerCase().replace(/\s+/g, ' ').trim();
    if (usedQuestionStems.has(stemKey)) return;
    if (!q.options || q.options.length !== 4) return;
    if (new Set(q.options.map((o) => o.trim().toLowerCase())).size < 4) return;
    usedQuestionStems.add(stemKey);
    questions.push(q);
  };

  // 1. Keep genuine hand-crafted chapter MCQs first (cleaning out cross-domain template distractors)
  for (let i = 0; i < (chapter.quizQuestions || []).length; i++) {
    const orig = chapter.quizQuestions[i];
    const hasLazyDistractor = orig.options.some((opt) => LAZY_DIST_PATTERNS.some((rx) => rx.test(opt)));
    if (hasLazyDistractor) {
      const correctStr = orig.options[orig.correctAnswerIndex];
      const replacementPool = [
        ...siblingTopics.filter((t) => t.toLowerCase() !== correctStr.toLowerCase()),
        ...siblingFormulas.filter((f) => f.toLowerCase() !== correctStr.toLowerCase()),
        ...domainDistractors
      ];
      const rotated = rotateOptionsDeterministically(correctStr, replacementPool, `${seedBase}_clean_${i}`);
      pushUniqueQuestion({
        ...orig,
        id: `${seedBase}_q_${questions.length + 1}`,
        options: rotated.options,
        correctAnswerIndex: rotated.correctAnswerIndex
      });
    } else {
      pushUniqueQuestion({
        ...orig,
        id: `${seedBase}_q_${questions.length + 1}`
      });
    }
    if (questions.length >= 10) break;
  }

  // Helper to build clean distractors excluding true match
  const pickFormulas = (exclude: string) =>
    [...siblingFormulas, ...domainDistractors].filter((x) => x.toLowerCase() !== exclude.toLowerCase());

  const pickTopics = (exclude: string) =>
    [...siblingTopics, ...siblingChapterNames, ...domainDistractors].filter(
      (x) => x.toLowerCase() !== exclude.toLowerCase()
    );

  // 2. Archetype A: Core Topic Definition / Meaning MCQ
  if (focusTopic && questions.length < 10) {
    const correctMeaning =
      focusTopic.revisionTakeaway.length > 120
        ? `${focusTopic.revisionTakeaway.slice(0, 116)}...`
        : focusTopic.revisionTakeaway;
    const wrongMeanings = [
      `It focuses exclusively on unrelated ${siblingChapterNames[0] || 'outside domain'} topics outside ${chapter.chapterName}.`,
      `It applies only to post-doctoral research rather than ${boardLabel} ${classLevel} ${subject.subjectTitle}.`,
      `It ignores fundamental ${subject.subjectTitle} rules and relies solely on arbitrary estimation.`
    ];
    const rotated = rotateOptionsDeterministically(correctMeaning, wrongMeanings, `${seedBase}_def`);
    pushUniqueQuestion({
      id: `${seedBase}_q_${questions.length + 1}`,
      question: `In ${boardLabel} ${classLevel} ${subject.subjectTitle} (Ch. ${chapter.chapterNumber}: ${chapter.chapterName}), which statement best summarizes "${focusName}"?`,
      options: rotated.options,
      correctAnswerIndex: rotated.correctAnswerIndex,
      explanation: `${focusTopic.revisionTakeaway} (${boardLabel} • ${classLevel}).`,
      difficulty: 'Easy'
    });
  }

  // 3. Archetype B: Core Formula / Law MCQ (for selected topic or chapter)
  const mainFormula = focusTopic?.formula || chapter.conceptNotes?.[0]?.formula;
  if (mainFormula && questions.length < 10) {
    const rotated = rotateOptionsDeterministically(mainFormula, pickFormulas(mainFormula), `${seedBase}_formula`);
    pushUniqueQuestion({
      id: `${seedBase}_q_${questions.length + 1}`,
      question: `Which core formula or governing principle is directly associated with "${focusName}" in ${subject.subjectTitle}?`,
      options: rotated.options,
      correctAnswerIndex: rotated.correctAnswerIndex,
      explanation: `"${mainFormula}" is the key principle prescribed under ${chapter.chapterName} (${focusName}).`,
      difficulty: 'Easy'
    });
  }

  // 4. Archetype C: Chapter Syllabus Membership MCQ per subtopic
  for (let tIdx = 0; tIdx < allTopics.length && questions.length < 10; tIdx++) {
    const tp = allTopics[tIdx];
    const correctChoice = tp.title;
    const rotated = rotateOptionsDeterministically(
      correctChoice,
      pickTopics(correctChoice),
      `${seedBase}_topic_${tIdx}`
    );
    pushUniqueQuestion({
      id: `${seedBase}_q_${questions.length + 1}`,
      question: `Which of the following is an official syllabus topic studied under ${chapter.chapterName} (${classLevel} ${subject.subjectTitle})?`,
      options: rotated.options,
      correctAnswerIndex: rotated.correctAnswerIndex,
      explanation: `"${tp.title}" is directly covered in ${boardLabel} ${classLevel} ${subject.subjectTitle} Chapter ${chapter.chapterNumber}: ${chapter.chapterName}.`,
      difficulty: tIdx % 2 === 0 ? 'Easy' : 'Medium'
    });
  }

  // 5. Archetype D: Common Mistake Identification MCQ
  const mistakeText =
    focusTopic?.commonMistakes?.[0] ||
    chapter.conceptNotes?.[0]?.commonMistakes?.[0] ||
    `Misapplying conditions or units inside ${focusName}.`;
  if (questions.length < 10) {
    const correctAns = mistakeText;
    const goodPractices = [
      `Clearly verifying every condition prescribed in ${boardLabel} ${chapter.chapterName}.`,
      `Writing step-by-step justification with proper ${subject.subjectTitle} terminology.`,
      `Checking consistency of the result against worked textbook examples.`
    ];
    const rotated = rotateOptionsDeterministically(correctAns, goodPractices, `${seedBase}_mistake`);
    pushUniqueQuestion({
      id: `${seedBase}_q_${questions.length + 1}`,
      question: `While solving board exam questions on "${focusName}" (${chapter.chapterName}), which common student mistake MUST be avoided?`,
      options: rotated.options,
      correctAnswerIndex: rotated.correctAnswerIndex,
      explanation: `Avoiding "${mistakeText}" helps prevent unnecessary mark deductions in ${boardLabel} exams.`,
      difficulty: 'Medium'
    });
  }

  // 6. Archetype E: Worked Example / Practice Problem Application MCQ
  const prac = chapter.practiceProblems?.[0];
  if (prac && questions.length < 10) {
    const correctFinal = prac.finalAnswer;
    const wrongFinals = [
      `No valid solution exists under ${classLevel} ${subject.subjectTitle} rules`,
      `Unrelated to ${chapter.chapterName} and derived solely from ${siblingChapterNames[0] || 'external data'}`,
      `Depends arbitrarily without following ${mainFormula ? splitFormulaRule(mainFormula) : 'chapter principles'}`
    ];
    const rotated = rotateOptionsDeterministically(correctFinal, wrongFinals, `${seedBase}_prac`);
    const pracExpl =
      prac.fullExplanation && prac.fullExplanation.trim().length >= 12
        ? prac.fullExplanation.trim()
        : prac.hintStepByStep?.length
        ? `${prac.hintStepByStep.slice(0, 3).join(' → ')} (Answer: ${prac.finalAnswer})`
        : `Applying ${chapter.chapterName} concepts cleanly yields ${prac.finalAnswer}.`;
    pushUniqueQuestion({
      id: `${seedBase}_q_${questions.length + 1}`,
      question: `Consider the textbook practice task "${prac.title}" (${chapter.chapterName}): ${prac.problemText.slice(0, 145)}${prac.problemText.length > 145 ? '...' : ''} Which outcome aligns with the worked solution?`,
      options: rotated.options,
      correctAnswerIndex: rotated.correctAnswerIndex,
      explanation: pracExpl,
      difficulty: 'Challenging'
    });
  }

  // 7. Archetype F: Real-Life Application MCQ
  const realUses = getTopicRealLifeUses(subject.subjectTitle, chapter, focusTopic, boardLabel, classLevel);
  if (realUses[0] && questions.length < 10) {
    const useItem = realUses[0];
    const correctUse = useItem.whereIsItUsed || useItem.scenario;
    const wrongUses = [
      'Exclusively ancient mythological folklore with zero modern scientific or industry relevance',
      'Only used in unrelated culinary recipes without quantitative or conceptual principles',
      'Purely fictional entertainment scenarios outside academic and professional domains'
    ];
    const rotated = rotateOptionsDeterministically(correctUse, wrongUses, `${seedBase}_reallife`);
    pushUniqueQuestion({
      id: `${seedBase}_q_${questions.length + 1}`,
      question: `Where is the concept of "${focusName}" (${subject.subjectTitle}) genuinely applied in real-world contexts?`,
      options: rotated.options,
      correctAnswerIndex: rotated.correctAnswerIndex,
      explanation: `${useItem.relatableExample || useItem.scenario}`,
      difficulty: 'Medium'
    });
  }

  // 8. Archetype G: Industry & Career Connection MCQ
  if (realUses[0]?.industriesAndCareers && questions.length < 10) {
    const careers = realUses[0].industriesAndCareers;
    const wrongCareers = [
      'Medieval Heraldic Armourers and Feudal Scribes',
      'Astrology Palm Readers and Unverified Fortune Tellers',
      'Unrelated Ancient Chariot Wheelwrights'
    ];
    const rotated = rotateOptionsDeterministically(careers, wrongCareers, `${seedBase}_careers`);
    pushUniqueQuestion({
      id: `${seedBase}_q_${questions.length + 1}`,
      question: `Which group of modern professionals directly applies concepts from "${chapter.chapterName}" (${stream} — ${subject.subjectTitle})?`,
      options: rotated.options,
      correctAnswerIndex: rotated.correctAnswerIndex,
      explanation: `Professions including ${careers} regularly rely on concepts from ${chapter.chapterName}.`,
      difficulty: 'Easy'
    });
  }

  // 9. Archetype H: Key Concept Verification MCQs (fill remaining slots cleanly up to 10)
  const importantPts = [
    ...(focusTopic?.importantConcepts || []),
    ...chapter.conceptNotes.flatMap((n) => n.keyPoints || [])
  ]
    .map(cleanBulletTopicTitle)
    .filter((p) => p.length > 10 && !/^Board Focus:/i.test(p) && !/^Prescribed in /i.test(p));

  let ptCounter = 0;
  while (questions.length < 10 && ptCounter < importantPts.length) {
    const pt = importantPts[ptCounter];
    const rotated = rotateOptionsDeterministically(
      pt,
      [
        ...siblingTopics.filter((s) => s.toLowerCase() !== pt.toLowerCase()),
        ...domainDistractors
      ],
      `${seedBase}_kp_${ptCounter}`
    );
    pushUniqueQuestion({
      id: `${seedBase}_q_${questions.length + 1}`,
      question: `Which key concept belongs directly to Chapter ${chapter.chapterNumber} (${chapter.chapterName}) in ${boardLabel} ${classLevel} ${subject.subjectTitle}?`,
      options: rotated.options,
      correctAnswerIndex: rotated.correctAnswerIndex,
      explanation: `"${pt}" is a verified concept inside ${chapter.chapterName} (${subject.subjectTitle}).`,
      difficulty: ptCounter % 3 === 2 ? 'Challenging' : 'Medium'
    });
    ptCounter++;
  }

  // 10. Archetype I: Final guaranteed chapter-topic alignment questions if still < 10
  const fallbackPrompts = [
    {
      q: `Which chapter sequence introduces "${focusName}" in ${boardLabel} ${classLevel} ${subject.subjectTitle}?`,
      ans: `Chapter ${chapter.chapterNumber}: ${chapter.chapterName}`,
      pool: siblingChapterNames.map((n, i) => `Chapter ${(i + 1 === chapter.chapterNumber ? i + 2 : i + 1)}: ${n}`),
      exp: `"${focusName}" is taught inside Chapter ${chapter.chapterNumber} (${chapter.chapterName}) for ${boardLabel} ${classLevel}.`,
      diff: 'Easy' as const
    },
    {
      q: `For ${stream} students studying ${subject.subjectTitle} (${classLevel}), what is the recommended exam approach for "${focusName}"?`,
      ans: `Master the core definition, verify conditions${focusTopic?.hasFormula ? ', apply the formula step-by-step' : ''}, and practice textbook examples.`,
      pool: [
        `Memorize answers blindly without checking ${subject.subjectTitle} rules or conditions.`,
        `Skip Chapter ${chapter.chapterNumber} completely because it has no connection to ${subject.subjectTitle}.`,
        `Replace textbook terminology with unrelated informal guesswork.`
      ],
      exp: `Structured conceptual clarity + step-by-step worked examples ensure high accuracy in ${boardLabel} exams.`,
      diff: 'Medium' as const
    },
    {
      q: `Which best describes how "${chapter.chapterName}" supports further study in ${stream} (${classLevel})?`,
      ans: `It builds essential ${subject.subjectTitle} foundations needed for board exams, entrance tests, and higher studies.`,
      pool: [
        `It is strictly a non-academic hobby topic omitted from ${classLevel} board examinations.`,
        `It contradicts all remaining chapters in ${subject.subjectTitle}.`,
        `It only applies to primary school arithmetic and not Intermediate education.`
      ],
      exp: `${chapter.chapterName} is a core ${boardLabel} ${classLevel} ${subject.subjectTitle} unit designed for board and competitive readiness.`,
      diff: 'Challenging' as const
    }
  ];

  let fbIdx = 0;
  while (questions.length < 10 && fbIdx < fallbackPrompts.length) {
    const fb = fallbackPrompts[fbIdx];
    const rotated = rotateOptionsDeterministically(
      fb.ans,
      [...fb.pool, ...domainDistractors],
      `${seedBase}_fb_${fbIdx}`
    );
    pushUniqueQuestion({
      id: `${seedBase}_q_${questions.length + 1}`,
      question: fb.q,
      options: rotated.options,
      correctAnswerIndex: rotated.correctAnswerIndex,
      explanation: fb.exp,
      difficulty: fb.diff
    });
    fbIdx++;
  }

  return questions.slice(0, 10);
}

/**
 * Provides strictly relevant, working educational YouTube video links for the active
 * State, Board, Class, Stream, Subject, Chapter, and Topic — avoiding dead video IDs and unrelated channels.
 */
export function getTopicYouTubeVideos(
  stateName: string,
  boardId: string,
  boardLabel: string,
  classLevel: BoardClassLevel,
  stream: string,
  subjectTitle: string,
  chapter: ChapterLearningSuite,
  selectedTopic: ChapterTopicItem | null
): LearningResourceLink[] {
  const domain = detectSubjectDomain(subjectTitle);
  const regionalLang = getRegionalLanguageForBoardOrState(stateName, boardId);
  const topicTitle = selectedTopic ? selectedTopic.title : chapter.chapterName;
  const cleanTopicQuery = topicTitle.length > 55 ? `${chapter.chapterName} ${topicTitle.slice(0, 45)}` : topicTitle;

  const channelGuide: Record<SubjectDomain, { en: string; hi: string; prac: string }> = {
    math: { en: 'Khan Academy India / Prof. Leonard', hi: 'Physics Wallah (PW) / Arvind Academy', prac: 'Neha Agrawal / JEE & Board Maths' },
    physics: { en: 'Khan Academy / Walter Lewin / Physics Galaxy', hi: 'Physics Wallah (Alakh Pandey / NCERT Wallah)', prac: 'Vedantu / LearnoHub Physics' },
    chemistry: { en: 'Khan Academy Chemistry / The Organic Chemistry Tutor', hi: 'Physics Wallah (NCERT Wallah) / Bharat Panchal', prac: 'LearnoHub / Unacademy Class 11 & 12' },
    biology: { en: 'Khan Academy Biology / Amoeba Sisters', hi: 'NCERT Wallah / Garima Goel Biology', prac: 'Vedantu Bio / LearnoHub Class 11 & 12' },
    economics: { en: 'Khan Academy Economics / Economics on Your Tips', hi: 'Rajat Arora / Sunil Panda Economics', prac: 'Magnet Brains / Gaurav Jain Economics' },
    commerce: { en: 'Accountancy & Commerce Tutorials', hi: 'CA Parag Gupta / Rajat Arora / Sunil Panda', prac: 'Commerce Baba / Magnet Brains Commerce' },
    civics: { en: 'NCERT Official / Civic Literacy Lectures', hi: 'Magnet Brains / Digraj Singh Rajput', prac: 'StudyIQ / Examrace Political Science' },
    history: { en: 'CrashCourse / NCERT Official History', hi: 'Magnet Brains / Digraj Singh Rajput History', prac: 'StudyIQ / Board Humanities Lectures' },
    cs: { en: 'freeCodeCamp / Khan Academy Computing', hi: 'CodeWithHarry / Apni Kaksha CS', prac: 'Gate Smashers / Magnet Brains CS' },
    statistics: { en: 'Khan Academy Statistics & Probability', hi: 'Gajendra Purohit / Sunil Panda Statistics', prac: 'Magnet Brains Statistics' }
  };

  const channels = channelGuide[domain];
  // sp=EgIQAQ%253D%253D filters YouTube search strictly to Video results (always working, never unavailable ID)
  const ytVideoSearchUrl = (query: string) =>
    `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}&sp=EgIQAQ%253D%253D`;

  const boardShortMap: Record<string, string> = {
    'Telangana Board': 'TS Inter',
    'AP Board': 'AP Inter',
    CBSE: 'CBSE NCERT',
    CISCE: 'ISC',
    'Maharashtra Board': 'Maharashtra HSC',
    'Tamil Nadu Board': 'TN Samacheer',
    'Karnataka Board': 'Karnataka PUC',
    'West Bengal Board': 'WBCHSE HS',
    'Kerala Board': 'Kerala DHSE Plus One Plus Two',
    'Gujarat Board': 'GSEB Gujarat Board',
    'Assam Board': 'AHSEC Assam HS',
    'Bihar Board': 'BSEB Bihar Inter',
    'Odisha Board': 'CHSE Odisha +2',
    'Punjab Board': 'PSEB Punjab',
    'Rajasthan Board': 'RBSE Rajasthan',
    'Uttar Pradesh Board': 'UPMSP UP Board',
    'Madhya Pradesh Board': 'MPBSE MP Board',
    'Chhattisgarh Board': 'CGBSE',
    'Haryana Board': 'HBSE BSEH Haryana',
    'Himachal Pradesh Board': 'HPBOSE',
    'Jharkhand Board': 'JAC Jharkhand Inter',
    'Uttarakhand Board': 'UBSE Uttarakhand',
    'Goa Board': 'GBSHSE Goa HSSC',
    'Arunachal Pradesh Board': 'SCERT Arunachal Pradesh',
    'Manipur Board': 'COHSEM Manipur',
    'Meghalaya Board': 'MBOSE Meghalaya',
    'Mizoram Board': 'MBSE Mizoram',
    'Nagaland Board': 'NBSE Nagaland',
    'Sikkim Board': 'Sikkim Class 11 12',
    'Tripura Board': 'TBSE Tripura HS'
  };
  const boardShort = boardShortMap[boardId] || boardLabel;

  return [
    {
      id: `yt_${boardId}_${classLevel}_${chapter.chapterNumber}_topic_en`,
      title: `${topicTitle} — Clear Concept Lecture (English)`,
      topicType: 'Concept Explanation',
      topicName: topicTitle,
      language: 'English',
      teacherName: `${subjectTitle} Subject Faculty`,
      channelName: channels.en,
      searchQueryUrl: ytVideoSearchUrl(`${cleanTopicQuery} ${chapter.chapterName} ${subjectTitle} ${classLevel} ${boardShort} English`),
      sourceName: `${boardShort} English Video`,
      description: `Targeted English video explanation focused on "${topicTitle}" in ${chapter.chapterName} for ${classLevel} (${stream}).`
    },
    {
      id: `yt_${boardId}_${classLevel}_${chapter.chapterNumber}_oneshot_hi`,
      title: `${chapter.chapterName} (${topicTitle}) — Board Exam Concept & Solved Examples`,
      topicType: 'Formula & Derivation',
      topicName: `${chapter.chapterName} • ${topicTitle}`,
      language: 'Hindi',
      teacherName: 'National Board Educators',
      channelName: channels.hi,
      searchQueryUrl: ytVideoSearchUrl(`${chapter.chapterName} ${cleanTopicQuery} ${subjectTitle} ${classLevel} one shot lecture`),
      sourceName: 'Hindi / Bilingual Board Lecture',
      description: `Complete bilingual explanation covering rules, formulas, and board-style solved examples for ${topicTitle}.`
    },
    {
      id: `yt_${boardId}_${classLevel}_${chapter.chapterNumber}_regional`,
      title: `${boardShort} ${classLevel} ${subjectTitle}: ${chapter.chapterName} (${regionalLang} Medium)`,
      topicType: 'Numerical Problem Solving',
      topicName: `${boardShort} Chapter ${chapter.chapterNumber} Walkthrough`,
      language: regionalLang,
      teacherName: `${boardShort} Regional Faculty`,
      channelName:
        regionalLang === 'Telugu'
          ? 'Vedantu Telugu / Mana TV / EAMCET & Inter Faculty'
          : `${boardShort} Official / Regional State Educators`,
      searchQueryUrl: ytVideoSearchUrl(`${chapter.chapterName} ${subjectTitle} ${boardShort} ${classLevel} ${regionalLang}`),
      sourceName: `${regionalLang} State Board Video`,
      description: `Regional ${regionalLang} syllabus walkthrough aligned with ${stateName !== 'All States / National' ? stateName : boardLabel} ${classLevel} board examinations.`
    },
    {
      id: `yt_${boardId}_${classLevel}_${chapter.chapterNumber}_pyq`,
      title: `${topicTitle} — Important Board Questions & PYQ Practice`,
      topicType: 'Numerical Problem Solving',
      topicName: `${chapter.chapterName} Exam Questions`,
      language: 'English',
      teacherName: 'Board Exam Mentor',
      channelName: channels.prac,
      searchQueryUrl: ytVideoSearchUrl(`${cleanTopicQuery} ${subjectTitle} ${classLevel} important questions answers ${boardShort}`),
      sourceName: 'Board Exam PYQs',
      description: `Step-by-step practice solving important ${boardShort} ${classLevel} board questions and common traps for ${topicTitle}.`
    },
    {
      id: `yt_${boardId}_${classLevel}_${chapter.chapterNumber}_visual`,
      title: `Visual & Real-Life Explanation: ${topicTitle}`,
      topicType: 'Concept Explanation',
      topicName: `${topicTitle} Visual Intuition`,
      language: 'English',
      teacherName: 'Visual STEM & Humanities Educators',
      channelName: channels.en,
      searchQueryUrl: ytVideoSearchUrl(`${cleanTopicQuery} ${subjectTitle} visual explanation real life application`),
      sourceName: 'Visual Understanding',
      description: `Intuitive visual breakdown and practical real-world demonstration connecting ${topicTitle} to everyday applications.`
    }
  ];
}
