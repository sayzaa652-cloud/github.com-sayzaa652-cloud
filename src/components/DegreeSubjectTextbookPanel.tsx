import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  BookOpen, Layers, PlayCircle, HelpCircle, CheckCircle2, Sparkles,
  Plus, Edit3, Trash2, Upload, FileText, Hash, Copy, Check, ArrowRight,
  RotateCcw, Lightbulb, AlertCircle, ExternalLink, Loader2, BookMarked, ListChecks
} from 'lucide-react';
import {
  UniversitySubjectEntry,
  UniversityTextbookEntry,
  TextbookCategory,
  buildSubjectScopeKey,
  normalizeSemesterKey
} from '../data/universitySyllabusCatalog';
import {
  inferDegreeDomainFromCourse,
  findMatchingCuratedTopicForSubject,
  buildDegreeYouTubeResources
} from '../data/degreeCurriculumData';
import { DegreeTopicInput, DegreeTopicRecord, hydrateDegreeTopics } from '../data/degreeTypes';
import { ConnectedMindMapViewer } from './ConnectedMindMapViewer';
import { extractAiErrorInfo, messageIndicatesApiSetup } from '../utils/byokUi';

export interface SessionBookFilePayload {
  fileName: string;
  mimeType: string;
  dataUrl: string;
}

interface StoredStudyKitRecord extends DegreeTopicRecord {
  chapterSummary: string;
  sourceBookId: string;
  sourceBookTitle: string;
  sourceChapterKey: string;
  sourceChapterTitle: string;
  generatedAt: string;
  isBaselineCurated?: boolean;
}

interface DegreeSubjectTextbookPanelProps {
  stateName: string;
  universityName: string;
  courseId: string;
  courseTitle: string;
  branchId: string;
  branchTitle: string;
  batchId: string;
  batchLabel: string;
  semesterLabel: string;
  regionalLanguage: string;
  subject: UniversitySubjectEntry;
  studentBooks: UniversityTextbookEntry[];
  studyKitsMap: Record<string, any>;
  sessionFilesRef: React.MutableRefObject<Map<string, SessionBookFilePayload>>;
  onSaveBook: (book: UniversityTextbookEntry) => void;
  onDeleteBook: (bookId: string) => void;
  onSaveStudyKit: (kitKey: string, kitData: StoredStudyKitRecord) => void;
  onOpenApiSettings?: () => void;
  isLongCoursesSection?: boolean;
}

type StudyTabId = 'notes' | 'summary_concepts' | 'mindmap' | 'quiz' | 'videos';

function getCategoryBadgeInfo(category: TextbookCategory, source: UniversityTextbookEntry['source']) {
  if (category === 'prescribed') {
    return {
      label: source === 'student' ? 'Officially Prescribed (Added by You)' : 'Officially Prescribed',
      badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-300'
    };
  }
  if (category === 'recommended_reference') {
    return {
      label: source === 'student' ? 'Recommended Reference (Added by You)' : 'Recommended Reference',
      badgeClass: 'bg-amber-100 text-amber-900 border-amber-300'
    };
  }
  return {
    label: 'Student-Added Textbook',
    badgeClass: 'bg-sky-100 text-sky-900 border-sky-300'
  };
}

export const DegreeSubjectTextbookPanel: React.FC<DegreeSubjectTextbookPanelProps> = ({
  stateName,
  universityName,
  courseId,
  courseTitle,
  branchId,
  branchTitle,
  batchId,
  batchLabel,
  semesterLabel,
  regionalLanguage,
  subject,
  studentBooks,
  studyKitsMap,
  sessionFilesRef,
  onSaveBook,
  onDeleteBook,
  onSaveStudyKit,
  onOpenApiSettings,
  isLongCoursesSection = false
}) => {
  const subjectScopeKey = useMemo(
    () =>
      buildSubjectScopeKey({
        state: stateName,
        university: universityName,
        courseId,
        branchId,
        batch: batchId,
        semester: semesterLabel,
        subjectId: subject.id
      }),
    [stateName, universityName, courseId, branchId, batchId, semesterLabel, subject.id]
  );

  // Strictly isolated textbooks belonging ONLY to this subject in this university/course/semester
  const scopedStudentBooks = useMemo(() => {
    const semNorm = normalizeSemesterKey(semesterLabel);
    const subjLower = subject.subjectName.trim().toLowerCase();
    return studentBooks.filter((b) => {
      if (b.scopeKey) {
        return b.scopeKey === subjectScopeKey;
      }
      // Legacy fallback only if same subject name + semester + university (if specified)
      const sameSubj =
        b.subjectId === subject.id ||
        (b.subjectName || '').trim().toLowerCase() === subjLower;
      const sameSem = !b.semester || normalizeSemesterKey(b.semester) === semNorm;
      const sameUni =
        !b.university ||
        b.university.trim().toLowerCase() === universityName.trim().toLowerCase();
      return sameSubj && sameSem && sameUni;
    });
  }, [studentBooks, subjectScopeKey, subject.id, subject.subjectName, semesterLabel, universityName]);

  const officialSubjectBooks = useMemo(() => subject.books || [], [subject.books]);
  const allSubjectBooks = useMemo(
    () => [...scopedStudentBooks, ...officialSubjectBooks],
    [scopedStudentBooks, officialSubjectBooks]
  );

  // Add / Edit Textbook Inline Form State (strictly scoped inside selected subject)
  const [isBookFormOpen, setIsBookFormOpen] = useState(false);
  const [editingBookId, setEditingBookId] = useState<string | null>(null);
  const [bookTitleInput, setBookTitleInput] = useState('');
  const [bookAuthorInput, setBookAuthorInput] = useState('');
  const [bookEditionInput, setBookEditionInput] = useState('');
  const [bookCategoryInput, setBookCategoryInput] = useState<TextbookCategory>('student_added');
  const [bookPdfFileName, setBookPdfFileName] = useState('');
  const [bookPdfDataUrl, setBookPdfDataUrl] = useState('');
  const [bookPdfMimeType, setBookPdfMimeType] = useState('');
  const [bookPastedContent, setBookPastedContent] = useState('');
  const [bookExtractedText, setBookExtractedText] = useState('');
  const [bookExtractedChapters, setBookExtractedChapters] = useState<
    Array<{ id: string; title: string; summaryHint?: string }>
  >([]);
  const [isExtractingFile, setIsExtractingFile] = useState(false);
  const [bookFormFeedback, setBookFormFeedback] = useState<{ type: 'error' | 'info' | 'success'; text: string } | null>(null);
  const [isGeneratingKit, setIsGeneratingKit] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [studyTab, setStudyTab] = useState<StudyTabId>('notes');
  const [languageFilter, setLanguageFilter] = useState<'all' | 'english' | 'hindi' | 'regional'>('all');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [copiedFormulaIdx, setCopiedFormulaIdx] = useState<number | null>(null);
  const studioRef = useRef<HTMLDivElement | null>(null);

  // Selected Book & Chapter for Study Studio
  const [selectedBookId, setSelectedBookId] = useState<string>(() => {
    if (scopedStudentBooks[0]) return scopedStudentBooks[0].id;
    if (officialSubjectBooks[0]) return officialSubjectBooks[0].id;
    return 'SYLLABUS_UNITS';
  });

  useEffect(() => {
    const exists =
      selectedBookId === 'SYLLABUS_UNITS' ||
      allSubjectBooks.some((b) => b.id === selectedBookId);
    if (!exists) {
      if (scopedStudentBooks[0]) setSelectedBookId(scopedStudentBooks[0].id);
      else if (officialSubjectBooks[0]) setSelectedBookId(officialSubjectBooks[0].id);
      else setSelectedBookId('SYLLABUS_UNITS');
    }
  }, [allSubjectBooks, scopedStudentBooks, officialSubjectBooks, selectedBookId]);

  const selectedBook = useMemo(
    () => allSubjectBooks.find((b) => b.id === selectedBookId) || null,
    [allSubjectBooks, selectedBookId]
  );

  // Build chapter/unit selector choices from syllabus units + selected textbook extracted chapters
  const chapterOptions = useMemo(() => {
    const opts: Array<{ key: string; label: string; hint: string; kind: 'unit' | 'book_chapter' | 'custom' }> = [];
    (subject.units || []).forEach((u) => {
      opts.push({
        key: `unit_${u.unitNumber}`,
        label: `Unit ${u.unitNumber}: ${u.title}`,
        hint: (u.topics || []).join('; '),
        kind: 'unit'
      });
    });
    if (selectedBook?.chapters && selectedBook.chapters.length > 0) {
      selectedBook.chapters.forEach((ch, idx) => {
        opts.push({
          key: `bookch_${ch.id || idx + 1}`,
          label: `${ch.title}`,
          hint: ch.summaryHint || '',
          kind: 'book_chapter'
        });
      });
    }
    opts.push({
      key: 'custom_chapter',
      label: 'Custom Chapter / Topic (from Pasted Textbook Content)',
      hint: '',
      kind: 'custom'
    });
    return opts;
  }, [subject.units, selectedBook]);

  const [selectedChapterKey, setSelectedChapterKey] = useState<string>(
    chapterOptions[0]?.key || 'custom_chapter'
  );
  const [customChapterTitle, setCustomChapterTitle] = useState('');
  const [inlineChapterNotesInput, setInlineChapterNotesInput] = useState('');

  useEffect(() => {
    if (!chapterOptions.some((o) => o.key === selectedChapterKey)) {
      setSelectedChapterKey(chapterOptions[0]?.key || 'custom_chapter');
    }
  }, [chapterOptions, selectedChapterKey]);

  const activeChapterOption = useMemo(
    () => chapterOptions.find((o) => o.key === selectedChapterKey) || chapterOptions[0],
    [chapterOptions, selectedChapterKey]
  );

  const activeChapterTitle = useMemo(() => {
    if (selectedChapterKey === 'custom_chapter') {
      return customChapterTitle.trim() || selectedBook?.title || subject.subjectName;
    }
    return activeChapterOption?.label || subject.subjectName;
  }, [selectedChapterKey, customChapterTitle, activeChapterOption, selectedBook?.title, subject.subjectName]);

  // Reset inline form & study inputs cleanly when switching subject
  useEffect(() => {
    setIsBookFormOpen(false);
    setEditingBookId(null);
    setBookFormFeedback(null);
    setGenerationError(null);
    setInlineChapterNotesInput('');
  }, [subject.id, subjectScopeKey]);

  // Pre-fill inline chapter notes when switching book
  useEffect(() => {
    if (selectedBook?.pastedContent) {
      setInlineChapterNotesInput(selectedBook.pastedContent);
    } else if (selectedBook?.extractedText) {
      setInlineChapterNotesInput(selectedBook.extractedText);
    } else {
      setInlineChapterNotesInput('');
    }
  }, [selectedBook?.id, selectedBook?.pastedContent, selectedBook?.extractedText]);

  const resetBookForm = () => {
    setEditingBookId(null);
    setBookTitleInput('');
    setBookAuthorInput('');
    setBookEditionInput('');
    setBookCategoryInput('student_added');
    setBookPdfFileName('');
    setBookPdfDataUrl('');
    setBookPdfMimeType('');
    setBookPastedContent('');
    setBookExtractedText('');
    setBookExtractedChapters([]);
    setBookFormFeedback(null);
  };

  const openAddBookForm = () => {
    resetBookForm();
    setIsBookFormOpen(true);
  };

  const openEditBookForm = (book: UniversityTextbookEntry) => {
    setEditingBookId(book.id);
    setBookTitleInput(book.title);
    setBookAuthorInput(book.author);
    setBookEditionInput(book.edition || '');
    setBookCategoryInput(book.category);
    setBookPdfFileName(book.pdfFileName || '');
    const memFile = sessionFilesRef.current.get(book.id);
    setBookPdfDataUrl(memFile?.dataUrl || book.pdfFileData || '');
    setBookPdfMimeType(memFile?.mimeType || '');
    setBookPastedContent(book.pastedContent || '');
    setBookExtractedText(book.extractedText || '');
    setBookExtractedChapters(book.chapters || []);
    setBookFormFeedback(null);
    setIsBookFormOpen(true);
  };

  const handleBookFileUpload = async (file: File | undefined) => {
    if (!file) return;
    setBookPdfFileName(file.name);
    setBookPdfMimeType(file.type || '');
    setBookFormFeedback(null);

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      setBookPdfDataUrl(dataUrl);

      if (!dataUrl) return;
      setIsExtractingFile(true);
      try {
        const res = await fetch('/api/degree/extract-document-text', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileName: file.name,
            mimeType: file.type,
            fileDataBase64: dataUrl
          })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && typeof data?.extractedText === 'string') {
          setBookExtractedText(data.extractedText);
          if (Array.isArray(data.chapters)) {
            setBookExtractedChapters(data.chapters);
          }
          setBookFormFeedback({
            type: 'success',
            text: `File "${file.name}" uploaded (${data.extractedText.length.toLocaleString()} characters & ${Array.isArray(data.chapters) ? data.chapters.length : 0} chapter headings extracted).`
          });
        } else {
          const parsed = extractAiErrorInfo(
            res.status,
            data,
            `File "${file.name}" attached. You can also paste chapter text below for offline reliability.`
          );
          setBookFormFeedback({
            type: parsed.needsApiSetup ? 'error' : 'info',
            text: parsed.message
          });
        }
      } catch {
        setBookFormFeedback({
          type: 'info',
          text: `File "${file.name}" attached for this session. You can also paste chapter text below.`
        });
      } finally {
        setIsExtractingFile(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookTitleInput.trim()) {
      setBookFormFeedback({ type: 'error', text: 'Please enter the Textbook Title.' });
      return;
    }
    if (!bookAuthorInput.trim()) {
      setBookFormFeedback({ type: 'error', text: 'Please enter the Author Name.' });
      return;
    }

    const existingBook = editingBookId ? scopedStudentBooks.find((b) => b.id === editingBookId) : null;
    const bookId = editingBookId || `book_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

    if (bookPdfDataUrl && bookPdfFileName) {
      sessionFilesRef.current.set(bookId, {
        fileName: bookPdfFileName,
        mimeType: bookPdfMimeType,
        dataUrl: bookPdfDataUrl
      });
    }

    const bookRecord: UniversityTextbookEntry = {
      id: bookId,
      subjectId: subject.id,
      subjectName: subject.subjectName,
      title: bookTitleInput.trim(),
      author: bookAuthorInput.trim(),
      edition: bookEditionInput.trim() || undefined,
      category: bookCategoryInput,
      source: 'student',
      pdfFileName: bookPdfFileName || undefined,
      pdfFileData: bookPdfDataUrl || undefined,
      pastedContent: bookPastedContent.trim() || undefined,
      extractedText: bookExtractedText.trim() || undefined,
      chapters: bookExtractedChapters.length > 0 ? bookExtractedChapters : undefined,
      scopeKey: subjectScopeKey,
      state: stateName,
      university: universityName,
      courseId,
      branchId,
      batch: batchId,
      semester: semesterLabel,
      createdAt: existingBook?.createdAt || Date.now(),
      updatedAt: Date.now()
    };

    onSaveBook(bookRecord);
    setSelectedBookId(bookId);
    setIsBookFormOpen(false);
    resetBookForm();
  };

  // Study Kit State & Generation
  const kitKey = `${subjectScopeKey}::${selectedBookId}::${selectedChapterKey}`;
  const savedStudyKit: StoredStudyKitRecord | null = studyKitsMap[kitKey] || null;

  const domain = useMemo(
    () => inferDegreeDomainFromCourse(courseId, branchTitle),
    [courseId, branchTitle]
  );

  // Strict baseline curated match ONLY if the exact subject matches (never leaks unrelated subject notes)
  const matchedBaselineTopic = useMemo(
    () => findMatchingCuratedTopicForSubject(subject.subjectName, courseId),
    [subject.subjectName, courseId]
  );

  const activeStudyRecord: StoredStudyKitRecord | null = useMemo(() => {
    if (savedStudyKit) return savedStudyKit;
    if (!matchedBaselineTopic) return null;
    return {
      ...matchedBaselineTopic,
      chapterSummary: `${matchedBaselineTopic.introduction} ${matchedBaselineTopic.beginnerExplanation}`,
      sourceBookId: selectedBookId,
      sourceBookTitle: selectedBook?.title || 'Verified Subject Overview',
      sourceChapterKey: selectedChapterKey,
      sourceChapterTitle: activeChapterTitle,
      generatedAt: '',
      isBaselineCurated: true
    };
  }, [savedStudyKit, matchedBaselineTopic, selectedBookId, selectedBook?.title, selectedChapterKey, activeChapterTitle]);

  useEffect(() => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  }, [kitKey, activeStudyRecord?.id]);

  const handleGenerateStudyKit = async () => {
    setGenerationError(null);
    setIsGeneratingKit(true);

    try {
      const unitTopicsText = activeChapterOption?.hint
        ? `Syllabus Topics for ${activeChapterTitle}: ${activeChapterOption.hint}`
        : (subject.units || [])
            .map((u) => `Unit ${u.unitNumber} (${u.title}): ${(u.topics || []).join(', ')}`)
            .join('\n');

      const combinedSource = [
        unitTopicsText,
        inlineChapterNotesInput.trim()
          ? `Textbook / Chapter Content:\n${inlineChapterNotesInput.trim()}`
          : '',
        selectedBook?.extractedText &&
        selectedBook.extractedText.trim() !== inlineChapterNotesInput.trim()
          ? `Extracted Textbook Text:\n${selectedBook.extractedText.trim()}`
          : ''
      ]
        .filter(Boolean)
        .join('\n\n')
        .slice(0, 24000);

      const sessionFile = selectedBook ? sessionFilesRef.current.get(selectedBook.id) : undefined;
      const shouldSendRawFile =
        Boolean(sessionFile?.dataUrl) && (!selectedBook?.extractedText || selectedBook.extractedText.length < 100);

      const res = await fetch('/api/degree/generate-study-kit', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          state: stateName,
          university: universityName,
          courseTitle,
          branchTitle,
          batch: batchLabel,
          semester: semesterLabel,
          subjectName: subject.subjectName,
          paperCode: subject.paperCode,
          bookTitle: selectedBook?.title || '',
          bookAuthor: selectedBook?.author || '',
          bookEdition: selectedBook?.edition || '',
          bookCategory: selectedBook ? getCategoryBadgeInfo(selectedBook.category, selectedBook.source).label : '',
          chapterOrUnitTitle: activeChapterTitle,
          sourceContent: combinedSource,
          fileDataBase64: shouldSendRawFile ? sessionFile?.dataUrl : undefined,
          fileMimeType: shouldSendRawFile ? sessionFile?.mimeType : undefined,
          fileName: shouldSendRawFile ? sessionFile?.fileName : selectedBook?.pdfFileName
        })
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.studyKit) {
        const parsed = extractAiErrorInfo(
          res.status,
          data,
          'Could not generate study kit for this chapter.'
        );
        throw new Error(parsed.message);
      }

      const sk = data.studyKit;
      const topicInput: DegreeTopicInput = {
        id: `kit_${Date.now()}`,
        title: activeChapterTitle,
        subjectName: subject.subjectName,
        semesterHint: `${universityName} • ${semesterLabel}`,
        domain,
        tags: [courseTitle, subject.subjectName, selectedBook?.title || 'Syllabus'].filter(Boolean),
        introduction: sk.introduction || sk.chapterSummary,
        beginnerExplanation: sk.beginnerExplanation || sk.chapterSummary,
        definitions: Array.isArray(sk.importantConcepts) ? sk.importantConcepts : [],
        mainConcepts: Array.isArray(sk.mainConcepts) ? sk.mainConcepts : [],
        stepByStep: Array.isArray(sk.stepByStep) ? sk.stepByStep : [],
        formulas: Array.isArray(sk.formulas) ? sk.formulas : [],
        solvedExamples: Array.isArray(sk.solvedExamples) ? sk.solvedExamples : [],
        realLifeApplications: Array.isArray(sk.realLifeApplications) ? sk.realLifeApplications : [],
        keyTakeaways: Array.isArray(sk.keyTakeaways) ? sk.keyTakeaways : [],
        quiz: Array.isArray(sk.quiz) ? sk.quiz : []
      };

      const hydrated = hydrateDegreeTopics([topicInput])[0];
      const fullKit: StoredStudyKitRecord = {
        ...hydrated,
        chapterSummary: sk.chapterSummary || sk.beginnerExplanation,
        sourceBookId: selectedBookId,
        sourceBookTitle: selectedBook?.title || 'University Syllabus Unit',
        sourceChapterKey: selectedChapterKey,
        sourceChapterTitle: activeChapterTitle,
        generatedAt: new Date().toISOString(),
        isBaselineCurated: false
      };

      onSaveStudyKit(kitKey, fullKit);
      setStudyTab('notes');
      setTimeout(() => {
        studioRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } catch (err: any) {
      setGenerationError(err?.message || 'Failed to generate study kit from textbook.');
    } finally {
      setIsGeneratingKit(false);
    }
  };

  // YouTube resources strictly scoped to THIS subject + selected book + selected chapter
  const youtubeResources = useMemo(
    () =>
      buildDegreeYouTubeResources({
        topicTitle: activeChapterTitle,
        subjectName: subject.subjectName,
        domain,
        regionalLanguage,
        chapterTitle: activeChapterTitle,
        bookTitle: selectedBook?.title
      }),
    [activeChapterTitle, subject.subjectName, domain, regionalLanguage, selectedBook?.title]
  );

  const filteredYouTubeResources = useMemo(() => {
    if (languageFilter === 'all') return youtubeResources;
    if (languageFilter === 'english') {
      const list = youtubeResources.filter((r) => r.language.toLowerCase().includes('english'));
      return list.length > 0 ? list : youtubeResources;
    }
    if (languageFilter === 'hindi') {
      const list = youtubeResources.filter((r) => r.language.toLowerCase().includes('hindi'));
      return list.length > 0 ? list : youtubeResources;
    }
    if (regionalLanguage) {
      const list = youtubeResources.filter(
        (r) => r.priorityTier === 1 || r.language.toLowerCase().includes(regionalLanguage.toLowerCase())
      );
      return list.length > 0 ? list : youtubeResources;
    }
    return youtubeResources;
  }, [youtubeResources, languageFilter, regionalLanguage]);

  const handleCopyFormula = (expression: string, idx: number) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(expression).catch(() => {});
    }
    setCopiedFormulaIdx(idx);
    setTimeout(() => setCopiedFormulaIdx(null), 1600);
  };

  const quizScore = useMemo(() => {
    if (!activeStudyRecord) return 0;
    return activeStudyRecord.quiz.reduce(
      (acc, q) => acc + (quizAnswers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
  }, [activeStudyRecord, quizAnswers]);

  // Strict guard: never render books outside the Long Courses section
  if (!isLongCoursesSection) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* 1. Selected Subject Header & Syllabus Units */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white border-2 border-[#D5A3AE]/80 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              {subject.paperCode && (
                <span className="px-2.5 py-0.5 rounded-md bg-[#722F45] text-white text-[10px] font-extrabold tracking-wider">
                  {subject.paperCode}
                </span>
              )}
              <span className="px-2.5 py-0.5 rounded-md bg-[#FAF4EE] border border-[#D5A3AE] text-[10px] font-bold text-[#722F45]">
                {subject.categoryLabel}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border ${
                  subject.isVerifiedOfficial
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : 'bg-sky-50 border-sky-300 text-sky-900'
                }`}
              >
                {subject.isVerifiedOfficial ? 'University Syllabus Subject' : 'Student-Added Subject'}
              </span>
              {subject.isRenamed && subject.originalUniversityName && (
                <span className="px-2.5 py-0.5 rounded-md bg-amber-50 border border-amber-300 text-[10px] font-bold text-amber-900">
                  Original Univ. Title: {subject.originalUniversityName}
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold font-serif-accent text-[#722F45]">
              {subject.subjectName}
            </h2>
            <p className="text-xs text-[#5A454C]">
              {universityName} ({stateName}) &bull; {courseTitle} &bull; {semesterLabel} &bull; {batchLabel}
            </p>
          </div>

          {subject.syllabusSourceUrl && (
            <a
              href={subject.syllabusSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF4EE] hover:bg-[#722F45] text-[#722F45] hover:text-white border border-[#D5A3AE] text-xs font-extrabold transition-colors shrink-0"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Official University Syllabus Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        {/* Units Outline */}
        {subject.units && subject.units.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#8C4057]">
              Official / Defined Syllabus Units ({subject.units.length} Units)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {subject.units.map((u) => {
                const uKey = `unit_${u.unitNumber}`;
                const isSelectedUnit = selectedChapterKey === uKey;
                return (
                  <button
                    key={uKey}
                    type="button"
                    onClick={() => setSelectedChapterKey(uKey)}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer space-y-1 ${
                      isSelectedUnit
                        ? 'bg-[#FAF4EE] border-[#722F45] ring-2 ring-[#722F45]/20'
                        : 'bg-[#FFFDF9] border-[#D5A3AE]/60 hover:bg-[#FAF4EE]/60'
                    }`}
                  >
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057] block">
                      Unit {u.unitNumber}
                    </span>
                    <p className="text-xs font-extrabold text-[#722F45]">{u.title}</p>
                    {u.topics && u.topics.length > 0 && (
                      <p className="text-[11px] text-[#5A454C] line-clamp-2">
                        {u.topics.join(' • ')}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 2. DEDICATED SUBJECT-WISE TEXTBOOK ADDITION & READING LIST SECTION */}
      <section
        aria-label={`Textbooks for ${subject.subjectName}`}
        className="p-5 sm:p-6 rounded-3xl bg-[#FAF4EE] border-2 border-[#D5A3AE] shadow-sm space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
              Subject-Isolated Book Shelf &bull; Connected Exclusively to {subject.subjectName}
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-[#722F45] flex items-center gap-2">
              <BookMarked className="w-5 h-5 text-[#722F45]" />
              <span>
                Textbooks for {subject.subjectName} ({allSubjectBooks.length})
              </span>
            </h3>
            <p className="text-xs text-[#5A454C]">
              Add one or multiple textbooks, upload textbook PDFs, or paste chapter text specifically for this subject. Changes here never affect other subjects.
            </p>
          </div>

          <button
            type="button"
            onClick={() => (isBookFormOpen ? setIsBookFormOpen(false) : openAddBookForm())}
            className="px-4 py-2.5 rounded-2xl bg-[#722F45] hover:bg-[#5A2235] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>{isBookFormOpen ? 'Close Textbook Form' : `Add Textbook to ${subject.subjectName}`}</span>
          </button>
        </div>

        {/* Inline Add / Edit Textbook Form (Inside THIS Subject) */}
        {isBookFormOpen && (
          <form
            onSubmit={handleSaveBookSubmit}
            className="p-4 sm:p-5 rounded-2xl bg-white border-2 border-[#722F45]/40 shadow-md space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#D5A3AE]/50 pb-2.5">
              <h4 className="text-sm font-extrabold text-[#722F45]">
                {editingBookId
                  ? `Edit Textbook in "${subject.subjectName}"`
                  : `Add New Textbook to "${subject.subjectName}" (${semesterLabel})`}
              </h4>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#FAF4EE] text-[#8C4057] border border-[#D5A3AE]">
                Isolated to This Subject
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-extrabold uppercase text-[#722F45] mb-1">
                  Textbook Title *
                </label>
                <input
                  type="text"
                  required
                  value={bookTitleInput}
                  onChange={(e) => setBookTitleInput(e.target.value)}
                  placeholder="e.g. Financial Accounting / Management Principles"
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF4EE]/60 border border-[#D5A3AE] text-xs font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-extrabold uppercase text-[#722F45] mb-1">
                  Author Name *
                </label>
                <input
                  type="text"
                  required
                  value={bookAuthorInput}
                  onChange={(e) => setBookAuthorInput(e.target.value)}
                  placeholder="e.g. S.N. Maheshwari & S.K. Maheshwari"
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF4EE]/60 border border-[#D5A3AE] text-xs font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-extrabold uppercase text-[#722F45] mb-1">
                  Edition / Year (Optional)
                </label>
                <input
                  type="text"
                  value={bookEditionInput}
                  onChange={(e) => setBookEditionInput(e.target.value)}
                  placeholder="e.g. 6th Edition / Revised 2024"
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF4EE]/60 border border-[#D5A3AE] text-xs text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-extrabold uppercase text-[#722F45] mb-1">
                  Book Type Label
                </label>
                <select
                  value={bookCategoryInput}
                  onChange={(e) => setBookCategoryInput(e.target.value as TextbookCategory)}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF4EE]/60 border border-[#D5A3AE] text-xs font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                >
                  <option value="student_added">Student-Added Textbook / Notes</option>
                  <option value="prescribed">Officially Prescribed Textbook</option>
                  <option value="recommended_reference">Recommended Reference Book</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-extrabold uppercase text-[#722F45] mb-1">
                  Upload Textbook / Chapter PDF (Optional)
                </label>
                <input
                  type="file"
                  accept=".pdf,.docx,.txt,.md,image/*"
                  onChange={(e) => handleBookFileUpload(e.target.files?.[0])}
                  className="w-full text-xs text-[#2D2226] file:mr-3 file:py-2 file:px-3.5 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#722F45] file:text-white hover:file:bg-[#5A2235] cursor-pointer"
                />
                {isExtractingFile && (
                  <p className="text-[11px] text-[#722F45] font-bold mt-1.5 flex items-center gap-1.5">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Reading uploaded file &amp; detecting chapters...</span>
                  </p>
                )}
                {bookPdfFileName && !isExtractingFile && (
                  <p className="text-[11px] text-emerald-800 font-semibold mt-1">
                    Attached: {bookPdfFileName}
                    {bookExtractedChapters.length > 0 ? ` (${bookExtractedChapters.length} chapters detected)` : ''}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-extrabold uppercase text-[#722F45] mb-1">
                  Paste Text or Chapter Content (Optional)
                </label>
                <textarea
                  rows={4}
                  value={bookPastedContent}
                  onChange={(e) => setBookPastedContent(e.target.value)}
                  placeholder="Paste textbook chapter paragraphs, definitions, theorems, or unit notes here..."
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF4EE]/60 border border-[#D5A3AE] text-xs text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                />
              </div>
            </div>

            {bookFormFeedback && (
              <div
                className={`p-2.5 rounded-xl text-xs font-bold border space-y-1.5 ${
                  bookFormFeedback.type === 'error'
                    ? 'bg-rose-50 border-rose-300 text-rose-800'
                    : bookFormFeedback.type === 'success'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : 'bg-amber-50 border-amber-300 text-amber-900'
                }`}
              >
                <p>{bookFormFeedback.text}</p>
                {onOpenApiSettings && messageIndicatesApiSetup(bookFormFeedback.text) && (
                  <button
                    type="button"
                    onClick={onOpenApiSettings}
                    className="px-2.5 py-1 rounded bg-[#722F45] text-white text-[10px] font-bold cursor-pointer"
                  >
                    Open Account Settings &rarr; API Configuration
                  </button>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-[#D5A3AE]/40">
              <button
                type="button"
                onClick={() => {
                  setIsBookFormOpen(false);
                  resetBookForm();
                }}
                className="px-4 py-2 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#722F45] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isExtractingFile}
                className="px-5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5A2235] disabled:opacity-60 text-white text-xs font-extrabold shadow-sm cursor-pointer"
              >
                {editingBookId ? 'Save Book Changes' : 'Add Book to This Subject'}
              </button>
            </div>
          </form>
        )}

        {/* Group A: Student-Added Books for THIS Subject */}
        <div className="space-y-2">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#722F45]">
            Your Added Textbooks for {subject.subjectName} ({scopedStudentBooks.length})
          </h4>
          {scopedStudentBooks.length === 0 ? (
            <p className="text-xs text-[#5A454C] bg-white/80 p-3 rounded-xl border border-[#D5A3AE]/50">
              No student-added textbooks in <strong>{subject.subjectName}</strong> yet. Click <strong>"Add Textbook to {subject.subjectName}"</strong> above to add one or more textbooks, PDFs, or pasted chapters.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {scopedStudentBooks.map((book) => {
                const badge = getCategoryBadgeInfo(book.category, book.source);
                const isSelected = selectedBookId === book.id;
                const textPreviewLen = (book.pastedContent || book.extractedText || '').length;
                return (
                  <div
                    key={book.id}
                    className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between gap-3 ${
                      isSelected
                        ? 'bg-white border-[#722F45] shadow-md'
                        : 'bg-white/90 border-[#D5A3AE]/60 hover:border-[#722F45]/60'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md border ${badge.badgeClass}`}>
                          {badge.label}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEditBookForm(book)}
                            className="p-1.5 rounded-lg bg-[#FAF4EE] hover:bg-[#E8D5C4] text-[#722F45] cursor-pointer"
                            title="Edit textbook"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              sessionFilesRef.current.delete(book.id);
                              onDeleteBook(book.id);
                            }}
                            className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                            title="Delete textbook"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <h5 className="text-sm font-extrabold text-[#722F45]">{book.title}</h5>
                      <p className="text-xs font-semibold text-[#4A383E]">
                        Author: {book.author}
                        {book.edition ? ` • ${book.edition}` : ''}
                      </p>
                      {(book.pdfFileName || textPreviewLen > 0) && (
                        <p className="text-[11px] text-emerald-800 font-semibold">
                          {book.pdfFileName ? `PDF/Doc: ${book.pdfFileName}` : ''}
                          {book.pdfFileName && textPreviewLen > 0 ? ' • ' : ''}
                          {textPreviewLen > 0 ? `${textPreviewLen.toLocaleString()} chars of content ready` : ''}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedBookId(book.id)}
                      className={`w-full py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#722F45] text-white'
                          : 'bg-[#FAF4EE] hover:bg-[#722F45] text-[#722F45] hover:text-white border border-[#D5A3AE]'
                      }`}
                    >
                      {isSelected ? 'Selected for Study Below' : 'Select Textbook for Study'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Group B: Verified Official Syllabus Reading List / Prescribed & Reference Books */}
        <div className="space-y-2 pt-1">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#8C4057]">
            Verified Syllabus Textbooks &amp; Suggested Readings ({officialSubjectBooks.length})
          </h4>
          {officialSubjectBooks.length === 0 ? (
            <p className="text-xs text-[#5A454C] bg-white/80 p-3 rounded-xl border border-[#D5A3AE]/50">
              No preloaded official reading list is bundled for this specific subject/university. Use <strong>"Add Textbook to {subject.subjectName}"</strong> above to enter your university&apos;s prescribed or reference textbooks.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {officialSubjectBooks.map((book) => {
                const badge = getCategoryBadgeInfo(book.category, book.source);
                const isSelected = selectedBookId === book.id;
                return (
                  <div
                    key={book.id}
                    className={`p-3.5 rounded-2xl border-2 transition-all flex flex-col justify-between gap-2.5 ${
                      isSelected
                        ? 'bg-white border-[#722F45] shadow-md'
                        : 'bg-white/90 border-[#D5A3AE]/60 hover:border-[#722F45]/60'
                    }`}
                  >
                    <div className="space-y-1">
                      <span className={`inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-md border ${badge.badgeClass}`}>
                        {badge.label}
                      </span>
                      <h5 className="text-xs sm:text-sm font-extrabold text-[#722F45] leading-snug">
                        {book.title}
                      </h5>
                      <p className="text-[11px] text-[#4A383E] font-medium">
                        {book.author}
                        {book.publisher ? ` • ${book.publisher}` : ''}
                        {book.edition ? ` • ${book.edition}` : ''}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedBookId(book.id)}
                      className={`w-full py-1.5 rounded-xl text-[11px] font-extrabold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#722F45] text-white'
                          : 'bg-[#FAF4EE] hover:bg-[#722F45] text-[#722F45] hover:text-white border border-[#D5A3AE]'
                      }`}
                    >
                      {isSelected ? 'Selected for Study Below' : 'Study with This Book'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. TEXTBOOK & CHAPTER STUDY GENERATOR BAR */}
      <div
        ref={studioRef}
        className="p-5 sm:p-6 rounded-3xl bg-white border-2 border-[#D5A3AE]/80 shadow-md space-y-5"
      >
        <div className="p-4 rounded-2xl bg-linear-to-r from-[#FAF4EE] to-[#FFFDF9] border border-[#D5A3AE] space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
                Textbook-Based Study Studio &bull; Strictly Scoped to {subject.subjectName}
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-[#722F45]">
                Generate Notes, Mind Map, Summary, Important Concepts &amp; Quiz
              </h3>
            </div>
            {selectedBook && (
              <span className="text-[11px] font-bold px-3 py-1 rounded-xl bg-white border border-[#D5A3AE] text-[#722F45]">
                Book: {selectedBook.title}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-extrabold uppercase text-[#722F45] mb-1">
                1. Selected Textbook Source
              </label>
              <select
                value={selectedBookId}
                onChange={(e) => setSelectedBookId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
              >
                {allSubjectBooks.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title} ({b.author}) — {b.category === 'prescribed' ? 'Prescribed' : b.category === 'recommended_reference' ? 'Reference' : 'Student Added'}
                  </option>
                ))}
                <option value="SYLLABUS_UNITS">Syllabus Unit Outline Only (No Specific Book)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-extrabold uppercase text-[#722F45] mb-1">
                2. Select Chapter / Syllabus Unit
              </label>
              <select
                value={selectedChapterKey}
                onChange={(e) => setSelectedChapterKey(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
              >
                {chapterOptions.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {selectedChapterKey === 'custom_chapter' && (
            <div>
              <label className="block text-[11px] font-extrabold uppercase text-[#722F45] mb-1">
                Chapter / Topic Title
              </label>
              <input
                type="text"
                value={customChapterTitle}
                onChange={(e) => setCustomChapterTitle(e.target.value)}
                placeholder={`e.g. Chapter 2: Trial Balance & Errors (${subject.subjectName})`}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#2D2226]"
              />
            </div>
          )}

          <div>
            <label className="block text-[11px] font-extrabold uppercase text-[#722F45] mb-1">
              Optional: Paste Chapter Paragraphs / Notes from This Book (Used Exclusively for Generation)
            </label>
            <textarea
              rows={3}
              value={inlineChapterNotesInput}
              onChange={(e) => setInlineChapterNotesInput(e.target.value)}
              placeholder="Paste any chapter text, formulas, or headings from your chosen textbook here (or leave empty to generate from the selected book + official unit topics)..."
              className="w-full px-3 py-2 rounded-xl bg-white border border-[#D5A3AE] text-xs text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
            />
          </div>

          {generationError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{generationError}</span>
              </div>
              {onOpenApiSettings && messageIndicatesApiSetup(generationError) && (
                <button
                  type="button"
                  onClick={onOpenApiSettings}
                  className="px-3 py-1.5 rounded-lg bg-[#722F45] hover:bg-[#5C2436] text-white text-[11px] font-bold shrink-0 cursor-pointer self-start sm:self-center"
                >
                  Open API Configuration
                </button>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-[11px] text-[#5A454C] font-medium">
              Generates Simple-English Notes, Chapter Summary, Important Concepts, Mind Map &amp; MCQ Quiz strictly from <strong>{subject.subjectName}</strong>.
            </span>
            <button
              type="button"
              onClick={handleGenerateStudyKit}
              disabled={isGeneratingKit}
              className="px-5 py-2.5 rounded-2xl bg-[#722F45] hover:bg-[#5A2235] disabled:opacity-60 text-white text-xs font-extrabold inline-flex items-center gap-2 shadow-md cursor-pointer transition-colors"
            >
              {isGeneratingKit ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating Chapter Study Kit...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>
                    {savedStudyKit ? 'Regenerate Study Kit for This Chapter' : 'Generate Notes, Mind Map, Summary & Quiz'}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Workspace Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 bg-[#FAF4EE] p-1.5 rounded-2xl border border-[#D5A3AE]/70">
          {(
            [
              { id: 'notes', label: 'Simple-English Concept Notes', Icon: BookOpen },
              { id: 'summary_concepts', label: 'Chapter Summary & Important Concepts', Icon: ListChecks },
              { id: 'mindmap', label: 'Mind Map', Icon: Layers },
              {
                id: 'quiz',
                label: `Chapter MCQ Quiz${activeStudyRecord ? ` (${activeStudyRecord.quiz.length})` : ''}`,
                Icon: HelpCircle
              },
              {
                id: 'videos',
                label: `YouTube Videos (${regionalLanguage ? `${regionalLanguage} / ` : ''}En / Hi)`,
                Icon: PlayCircle
              }
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setStudyTab(id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                studyTab === id
                  ? 'bg-[#722F45] text-white shadow-xs'
                  : 'text-[#5A454C] hover:bg-white hover:text-[#722F45]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* TAB CONTENT */}
        {studyTab === 'videos' ? (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
                  Subject &amp; Chapter Video Search &bull; {subject.subjectName}
                </span>
                <h4 className="text-sm font-extrabold text-[#722F45]">
                  Educational YouTube Lectures in English &amp; Hindi
                  {regionalLanguage && regionalLanguage !== 'Hindi' ? ` (+ ${regionalLanguage})` : ''}
                </h4>
                <p className="text-[11px] text-[#5A454C]">
                  Targeted for &ldquo;{activeChapterTitle}&rdquo;{selectedBook ? ` using ${selectedBook.title}` : ''}.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 shrink-0">
                {(
                  [
                    { id: 'all', label: 'All Languages' },
                    { id: 'english', label: 'English' },
                    { id: 'hindi', label: 'Hindi' },
                    ...(regionalLanguage && regionalLanguage !== 'Hindi'
                      ? [{ id: 'regional' as const, label: regionalLanguage }]
                      : [])
                  ] as Array<{ id: 'all' | 'english' | 'hindi' | 'regional'; label: string }>
                ).map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setLanguageFilter(btn.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      languageFilter === btn.id
                        ? 'bg-[#722F45] text-white'
                        : 'bg-white text-[#5A454C] border border-[#D5A3AE]/60 hover:text-[#722F45]'
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredYouTubeResources.map((res) => (
                <div
                  key={res.id}
                  className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/70 shadow-2xs flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span
                        className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                          res.priorityTier === 1
                            ? 'bg-emerald-100 text-emerald-900'
                            : res.priorityTier === 2
                            ? 'bg-sky-100 text-sky-900'
                            : 'bg-purple-100 text-purple-900'
                        }`}
                      >
                        {res.language}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                          res.resourceType === 'official_channel'
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                            : 'bg-amber-50 border-amber-300 text-amber-900'
                        }`}
                      >
                        {res.verificationLabel}
                      </span>
                    </div>
                    <h5 className="text-xs sm:text-sm font-extrabold text-[#722F45]">{res.title}</h5>
                    <p className="text-[11px] font-semibold text-[#8C4057]">{res.channelOrQuery}</p>
                    <p className="text-xs text-[#5A454C] leading-relaxed">{res.description}</p>
                  </div>

                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF4EE] hover:bg-[#722F45] text-[#722F45] hover:text-white border border-[#D5A3AE] text-xs font-extrabold transition-colors"
                  >
                    <PlayCircle className="w-4 h-4 shrink-0" />
                    <span>
                      {res.resourceType === 'official_channel'
                        ? 'Open Official YouTube Channel'
                        : 'Open YouTube Lecture Search'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        ) : !activeStudyRecord ? (
          <div className="p-6 rounded-2xl bg-[#FAF4EE] border-2 border-dashed border-[#D5A3AE] text-center space-y-3">
            <BookOpen className="w-8 h-8 text-[#722F45] mx-auto" />
            <h4 className="text-base font-extrabold text-[#722F45]">
              Ready to Build Study Material for &ldquo;{activeChapterTitle}&rdquo;
            </h4>
            <p className="text-xs text-[#5A454C] max-w-xl mx-auto leading-relaxed">
              PathFinder AI strictly isolates study notes per subject and textbook so nothing is ever mixed across subjects. Click the button below to generate Simple-English Concept Notes, Chapter Summary, Important Concepts, Mind Map, and MCQ Quiz directly from <strong>{subject.subjectName}</strong>
              {selectedBook ? ` and "${selectedBook.title}"` : ''}.
            </p>
            <button
              type="button"
              onClick={handleGenerateStudyKit}
              disabled={isGeneratingKit}
              className="px-5 py-2.5 rounded-2xl bg-[#722F45] hover:bg-[#5A2235] disabled:opacity-60 text-white text-xs font-extrabold inline-flex items-center gap-2 shadow-sm cursor-pointer"
            >
              {isGeneratingKit ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating Study Kit...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Generate Study Kit for {activeChapterTitle}</span>
                </>
              )}
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Source Provenance Banner */}
            <div className="px-3.5 py-2 rounded-xl bg-[#FFFDF9] border border-[#D5A3AE]/70 flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span className="font-bold text-[#722F45]">
                Source: {subject.subjectName} &bull; {activeStudyRecord.sourceBookTitle} &bull; {activeChapterTitle}
              </span>
              <span
                className={`px-2 py-0.5 rounded font-bold ${
                  activeStudyRecord.isBaselineCurated
                    ? 'bg-amber-100 text-amber-900'
                    : 'bg-emerald-100 text-emerald-900'
                }`}
              >
                {activeStudyRecord.isBaselineCurated
                  ? 'Verified Subject Baseline (Click Generate above to tailor to this exact book/chapter)'
                  : 'Generated Exclusively from Selected Subject & Textbook'}
              </span>
            </div>

            {studyTab === 'notes' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 space-y-1.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
                      1. Chapter Introduction
                    </span>
                    <p className="text-xs sm:text-sm text-[#2D2226] leading-relaxed font-medium">
                      {activeStudyRecord.introduction}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">
                      2. Simple-English Explanation
                    </span>
                    <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
                      {activeStudyRecord.beginnerExplanation}
                    </p>
                  </div>
                </div>

                {/* Main Concepts */}
                <div className="space-y-2.5">
                  <h4 className="text-sm font-extrabold text-[#722F45]">3. Core Concepts Explained</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {activeStudyRecord.mainConcepts.map((mc, i) => (
                      <div key={`${mc.title}_${i}`} className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-800 bg-sky-100 px-2 py-0.5 rounded">
                          Concept {i + 1}
                        </span>
                        <h5 className="text-xs sm:text-sm font-extrabold text-[#2D2226]">{mc.title}</h5>
                        <p className="text-xs text-[#5A454C]">{mc.summary}</p>
                        <ul className="space-y-1.5 pt-1">
                          {mc.keyPoints.map((pt) => (
                            <li key={pt} className="text-xs text-[#2D2226] flex items-start gap-1.5 leading-relaxed">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step-by-Step & Formulas */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-200 space-y-2.5">
                    <h4 className="text-sm font-extrabold text-indigo-950">4. Step-by-Step Guide</h4>
                    <ol className="space-y-2">
                      {activeStudyRecord.stepByStep.map((step, i) => (
                        <li key={`${step}_${i}`} className="text-xs text-indigo-950 flex items-start gap-2 leading-relaxed">
                          <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {activeStudyRecord.formulas.length > 0 && (
                    <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-300 space-y-2.5">
                      <h4 className="text-sm font-extrabold text-amber-950 flex items-center gap-1.5">
                        <Hash className="w-4 h-4 text-amber-700" />
                        <span>5. Key Formulas &amp; Rules</span>
                      </h4>
                      <div className="space-y-2.5">
                        {activeStudyRecord.formulas.map((fm, idx) => (
                          <div key={`${fm.label}_${idx}`} className="p-3 rounded-xl bg-white border border-amber-200 space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-extrabold text-[#722F45]">{fm.label}</span>
                              <button
                                type="button"
                                onClick={() => handleCopyFormula(fm.expression, idx)}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#FAF4EE] hover:bg-[#722F45] text-[#722F45] hover:text-white text-[10px] font-bold transition-colors cursor-pointer"
                              >
                                {copiedFormulaIdx === idx ? (
                                  <>
                                    <Check className="w-3 h-3 text-emerald-500" />
                                    <span>Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            </div>
                            <div className="font-mono text-xs font-bold text-slate-900 bg-slate-50 px-2.5 py-1.5 rounded border border-slate-200">
                              {fm.expression}
                            </div>
                            <p className="text-[11px] text-[#5A454C]">{fm.explanation}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Solved Examples */}
                {activeStudyRecord.solvedExamples.length > 0 && (
                  <div className="space-y-2.5">
                    <h4 className="text-sm font-extrabold text-[#722F45]">Solved Examples</h4>
                    <div className="space-y-3">
                      {activeStudyRecord.solvedExamples.map((ex, idx) => (
                        <div key={`${ex.title}_${idx}`} className="p-4 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 space-y-2.5">
                          <h5 className="text-xs sm:text-sm font-extrabold text-[#722F45]">{ex.title}</h5>
                          <p className="text-xs text-[#2D2226] font-semibold bg-white p-3 rounded-xl border border-[#D5A3AE]/50">
                            {ex.problemOrScenario}
                          </p>
                          <ul className="space-y-1.5 pl-1">
                            {ex.steps.map((st, sIdx) => (
                              <li key={`${st}_${sIdx}`} className="text-xs text-[#3D2C33] flex items-start gap-2">
                                <span className="font-extrabold text-[#8C4057]">Step {sIdx + 1}:</span>
                                <span>{st}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-950">
                            Solution: {ex.solution}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Real-life Applications */}
                {activeStudyRecord.realLifeApplications.length > 0 && (
                  <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200 space-y-2">
                    <h4 className="text-sm font-extrabold text-sky-950 flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4 text-sky-700" />
                      <span>Real-Life Applications</span>
                    </h4>
                    <ul className="space-y-1.5">
                      {activeStudyRecord.realLifeApplications.map((app) => (
                        <li key={app} className="text-xs text-sky-950 flex items-start gap-1.5">
                          <ArrowRight className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {studyTab === 'summary_concepts' && (
              <div className="space-y-5">
                {/* Chapter Summary */}
                <div className="p-5 rounded-2xl bg-[#FAF4EE] border-2 border-[#D5A3AE] space-y-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
                    Chapter Summary &bull; {activeChapterTitle}
                  </span>
                  <p className="text-xs sm:text-sm text-[#2D2226] leading-relaxed font-medium">
                    {activeStudyRecord.chapterSummary}
                  </p>
                </div>

                {/* Important Concepts & Definitions */}
                <div className="space-y-2.5">
                  <h4 className="text-sm font-extrabold text-[#722F45]">
                    Important Concepts &amp; Definitions ({activeStudyRecord.definitions.length})
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeStudyRecord.definitions.map((def, idx) => (
                      <div key={`${def.term}_${idx}`} className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#D5A3AE]/70 space-y-1">
                        <span className="text-xs font-extrabold text-[#722F45] block">{def.term}</span>
                        <p className="text-xs text-[#3D2C33] leading-relaxed">{def.meaning}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Takeaways */}
                <div className="p-4 rounded-2xl bg-amber-100/50 border border-amber-300 space-y-2">
                  <h4 className="text-sm font-extrabold text-amber-950 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-700" />
                    <span>Key Exam Takeaways</span>
                  </h4>
                  <ul className="space-y-1.5">
                    {activeStudyRecord.keyTakeaways.map((tk) => (
                      <li key={tk} className="text-xs text-amber-950 flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                        <span>{tk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {studyTab === 'mindmap' && (
              <ConnectedMindMapViewer
                mindMap={activeStudyRecord.mindMap}
                contextSubtitle={`${subject.subjectName} • ${selectedBook?.title || 'Syllabus'}`}
                onSelectBranchJumpToNote={() => setStudyTab('notes')}
              />
            )}

            {studyTab === 'quiz' && (
              <div className="space-y-5">
                <div className="p-4 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
                      Chapter MCQ Quiz &bull; {subject.subjectName}
                    </span>
                    <h4 className="text-sm sm:text-base font-extrabold text-[#722F45]">
                      {activeChapterTitle} ({activeStudyRecord.quiz.length} Questions)
                    </h4>
                  </div>

                  {quizSubmitted && (
                    <div className="px-4 py-2 rounded-2xl bg-white border-2 border-[#722F45] text-xs font-extrabold text-[#722F45] flex items-center gap-3">
                      <span>
                        Score: {quizScore} / {activeStudyRecord.quiz.length} (
                        {Math.round((quizScore / Math.max(1, activeStudyRecord.quiz.length)) * 100)}%)
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setQuizAnswers({});
                          setQuizSubmitted(false);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#722F45] text-white text-[11px] font-bold cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Retake</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  {activeStudyRecord.quiz.map((q, qIdx) => {
                    const chosen = quizAnswers[q.id];
                    const isCorrect = chosen === q.correctIndex;
                    return (
                      <div
                        key={q.id}
                        className={`p-4 rounded-2xl border-2 space-y-3 ${
                          quizSubmitted
                            ? isCorrect
                              ? 'bg-emerald-50/50 border-emerald-300'
                              : 'bg-rose-50/50 border-rose-300'
                            : 'bg-white border-[#D5A3AE]/60'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs sm:text-sm font-extrabold text-[#2D2226]">
                            Q{qIdx + 1}. {q.question}
                          </p>
                          {quizSubmitted && (
                            <span
                              className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded shrink-0 ${
                                isCorrect ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                              }`}
                            >
                              {isCorrect ? 'Correct' : 'Incorrect'}
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, oIdx) => {
                            const selected = chosen === oIdx;
                            const isRightOpt = oIdx === q.correctIndex;
                            let btnStyle = 'bg-[#FAF4EE]/60 border-[#D5A3AE]/60 text-[#2D2226] hover:bg-[#FAF4EE]';
                            if (quizSubmitted) {
                              if (isRightOpt) btnStyle = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-extrabold';
                              else if (selected && !isRightOpt) btnStyle = 'bg-rose-100 border-rose-500 text-rose-950';
                              else btnStyle = 'bg-white border-gray-200 text-gray-500';
                            } else if (selected) {
                              btnStyle = 'bg-[#722F45] border-[#722F45] text-white font-bold';
                            }

                            return (
                              <button
                                key={`${q.id}_${oIdx}`}
                                type="button"
                                disabled={quizSubmitted}
                                onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                                className={`p-3 rounded-xl border text-left text-xs transition-all ${
                                  quizSubmitted ? 'cursor-default' : 'cursor-pointer'
                                } ${btnStyle}`}
                              >
                                <span className="font-extrabold mr-1.5">{String.fromCharCode(65 + oIdx)}.</span>
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        {quizSubmitted && (
                          <div className="p-3 rounded-xl bg-white border border-black/10 text-xs text-[#2D2226]">
                            <strong className="text-[#722F45]">Explanation: </strong>
                            {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {!quizSubmitted && activeStudyRecord.quiz.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <span className="text-xs text-[#5A454C] font-semibold">
                      Answered {Object.keys(quizAnswers).length} of {activeStudyRecord.quiz.length} questions
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuizSubmitted(true)}
                      className="px-6 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5A2235] text-white font-extrabold text-xs sm:text-sm shadow-md cursor-pointer transition-colors"
                    >
                      Submit Quiz &amp; View Explanations
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
