import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Building2,
  Briefcase,
  GraduationCap,
  Upload,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Sparkles,
  Search,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Award,
  TrendingUp,
  TrendingDown,
  Minus,
  History,
  FileText,
  ShieldCheck,
  Loader2,
  Check,
  X,
  Plus,
  Target,
  BarChart3,
  BookOpen,
  Eye,
  Mic,
} from 'lucide-react';
import {
  AptitudeCategoryId,
  AptitudePracticeMode,
  AptitudeQuestion,
  AptitudeTestAttempt,
  AptitudeTimingMode,
  AptitudeTopicBreakdown,
  StudentProfile,
} from '../types';
import {
  APTITUDE_COMPANIES,
  APTITUDE_COMPANY_SECTORS,
  APTITUDE_CATEGORIES,
  APTITUDE_PRACTICE_MODES,
  APTITUDE_EDUCATION_LEVELS,
  APTITUDE_DEGREES,
  APTITUDE_SPECIALIZATIONS,
  AptitudeCompanyOption,
} from '../data/aptitudeData';
import { JOB_ROLE_OPTIONS } from '../data/voiceCoachTopics';
import { storageService } from '../services/storageService';
import { ByokSetupPrompt } from './ByokSetupPrompt';
import { extractAiErrorInfo, messageIndicatesApiSetup } from '../utils/byokUi';

interface AptitudePrepModuleProps {
  profile: StudentProfile | null;
  onPracticeInVoice?: (contextTopic: string) => void;
  onOpenApiSettings?: () => void;
}

type ModuleView = 'setup' | 'testing' | 'results' | 'history';
type AptitudeDifficultyLevel = 'easy' | 'medium' | 'hard' | 'mixed';

const CURATED_SKILL_KEYWORDS: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /\b(ms\s*excel|microsoft\s*excel|excel|vlookup|xlookup|pivot\s*tables?)\b/i, label: 'Microsoft Excel' },
  { pattern: /\bpower\s*bi\b/i, label: 'Power BI' },
  { pattern: /\btableau\b/i, label: 'Tableau' },
  { pattern: /\bsql\b|\bmysql\b|\bpostgresql\b/i, label: 'SQL' },
  { pattern: /\bpython\b/i, label: 'Python' },
  { pattern: /\btally\b/i, label: 'Tally' },
  { pattern: /\bgst\b|\bgoods\s+and\s+services\s+tax\b/i, label: 'GST' },
  { pattern: /\btds\b/i, label: 'TDS' },
  { pattern: /\baccounting\b|\bbookkeeping\b|\bledger\b|\bjournal\s+entr/i, label: 'Accounting' },
  { pattern: /\btaxation\b|\bincome\s+tax\b/i, label: 'Taxation' },
  { pattern: /\baudit(ing)?\b/i, label: 'Auditing' },
  { pattern: /\bpayroll\b/i, label: 'Payroll' },
  { pattern: /\baccounts\s+payable\b|\bap\b/i, label: 'Accounts Payable' },
  { pattern: /\baccounts\s+receivable\b|\bar\b/i, label: 'Accounts Receivable' },
  { pattern: /\bfinancial\s+modeling\b/i, label: 'Financial Modeling' },
  { pattern: /\bfinancial\s+analysis\b/i, label: 'Financial Analysis' },
  { pattern: /\bmis\s+report(ing)?\b|\bmis\b/i, label: 'MIS Reporting' },
  { pattern: /\bdata\s+entry\b/i, label: 'Data Entry & Accuracy' },
  { pattern: /\bdata\s+analysis\b|\bdata\s+analytics\b/i, label: 'Data Analysis' },
  { pattern: /\breconciliation\b|\bbank\s+reconciliation\b/i, label: 'Reconciliation' },
  { pattern: /\bsap\b/i, label: 'SAP' },
  { pattern: /\bcrm\b|\bsalesforce\b/i, label: 'CRM' },
  { pattern: /\bcustomer\s+(support|service)\b/i, label: 'Customer Support' },
  { pattern: /\brecruitment\b|\btalent\s+acquisition\b|\bhr\s+operations\b/i, label: 'HR Operations & Recruitment' },
  { pattern: /\bdigital\s+marketing\b|\bseo\b|\bsem\b/i, label: 'Digital Marketing' },
  { pattern: /\bsales\b|\bbusiness\s+development\b/i, label: 'Sales & Client Handling' },
  { pattern: /\bcommunication\b|\bverbal\b/i, label: 'Business Communication' },
  { pattern: /\bjava\b(?!script)/i, label: 'Java' },
  { pattern: /\bjavascript\b|\breact\b|\bnode\.?js\b/i, label: 'JavaScript / Web Development' },
  { pattern: /\bmachine\s+learning\b|\bai\b/i, label: 'AI & Machine Learning' },
];

function extractLocalJdSkills(text: string): string[] {
  if (!text || text.trim().length < 10) return [];
  const matches: string[] = [];
  for (const item of CURATED_SKILL_KEYWORDS) {
    if (item.pattern.test(text) && !matches.includes(item.label)) {
      matches.push(item.label);
    }
  }
  return matches.slice(0, 14);
}

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const AptitudePrepModule: React.FC<AptitudePrepModuleProps> = ({
  profile,
  onPracticeInVoice,
  onOpenApiSettings,
}) => {
  const studentId = useMemo(() => storageService.getOrCreateStudentId(profile), [profile]);

  // Top-level subview
  const [view, setView] = useState<ModuleView>('setup');

  // Persisted attempt history
  const [attempts, setAttempts] = useState<AptitudeTestAttempt[]>(() =>
    storageService.getAptitudeAttempts(studentId)
  );
  const [isLoadingHistory, setIsLoadingHistory] = useState<boolean>(false);
  const [activeReviewAttempt, setActiveReviewAttempt] = useState<AptitudeTestAttempt | null>(null);

  // Attempt comparison state
  const [compareFirstId, setCompareFirstId] = useState<string>('');
  const [compareSecondId, setCompareSecondId] = useState<string>('');

  // Step 1: Candidate Profile State (ALL start unselected so student chooses deliberately)
  const [education, setEducation] = useState<string>('');
  const [degree, setDegree] = useState<string>('');
  const [customDegree, setCustomDegree] = useState<string>('');
  const [specialization, setSpecialization] = useState<string>('');
  const [customSpecialization, setCustomSpecialization] = useState<string>('');
  const [experienceLevel, setExperienceLevel] = useState<'' | 'fresher' | 'experienced'>('');
  const [yearsOfExperience, setYearsOfExperience] = useState<string>('');

  // Step 2: Company Selection State (starts unselected)
  const [sectorFilter, setSectorFilter] = useState<string>('all');
  const [companySearch, setCompanySearch] = useState<string>('');
  const [selectedCompany, setSelectedCompany] = useState<AptitudeCompanyOption | 'other' | null>(null);
  const [customCompany, setCustomCompany] = useState<string>('');

  // Step 3: Job Role, Job Description & Optional CV Upload (ALL start unselected)
  const [roleSearch, setRoleSearch] = useState<string>('');
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [customRole, setCustomRole] = useState<string>('');
  const [jobDescription, setJobDescription] = useState<string>('');
  const [suggestedSkills, setSuggestedSkills] = useState<string[]>(() => {
    return storageService.getCvProfileData(studentId).cvSkills;
  });
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [cvSuggestedRoles, setCvSuggestedRoles] = useState<string[]>([]);
  const [customSkillInput, setCustomSkillInput] = useState<string>('');
  const [cvFileName, setCvFileName] = useState<string>(() => {
    return storageService.getCvProfileData(studentId).cvFileName;
  });
  const [isExtractingCv, setIsExtractingCv] = useState<boolean>(false);
  const [isSuggestingJd, setIsSuggestingJd] = useState<boolean>(false);
  const [cvExtractStatus, setCvExtractStatus] = useState<string | null>(null);
  const [cvExtractError, setCvExtractError] = useState<string | null>(null);
  const cvInputRef = useRef<HTMLInputElement | null>(null);

  // Step 4: Practice Mode, Categories & Test Format (ALL start unselected)
  const [practiceMode, setPracticeMode] = useState<AptitudePracticeMode | ''>('');
  const [timingMode, setTimingMode] = useState<AptitudeTimingMode | ''>('');
  const [selectedCategories, setSelectedCategories] = useState<AptitudeCategoryId[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<string>('');
  const [questionCount, setQuestionCount] = useState<number>(0);
  const [aptitudeLevel, setAptitudeLevel] = useState<AptitudeDifficultyLevel | ''>('');

  // Active Test Runner State
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generateError, setGenerateError] = useState<string | null>(null);
  const [questions, setQuestions] = useState<AptitudeQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [avoidedRepeatsCount, setAvoidedRepeatsCount] = useState<number>(0);
  const [activeCompanyLabel, setActiveCompanyLabel] = useState<string>('');
  const [activeRoleLabel, setActiveRoleLabel] = useState<string>('');
  const [activePracticeModeUsed, setActivePracticeModeUsed] = useState<AptitudePracticeMode>('company_based');
  const [activeTimingModeUsed, setActiveTimingModeUsed] = useState<AptitudeTimingMode>('untimed');
  const [activeDifficultyUsed, setActiveDifficultyUsed] = useState<AptitudeDifficultyLevel>('mixed');

  // Load persisted history from server on mount & sync
  useEffect(() => {
    let isMounted = true;
    const fetchAttempts = async () => {
      setIsLoadingHistory(true);
      try {
        const res = await fetch(`/api/aptitude/attempts?studentId=${encodeURIComponent(studentId)}`, {
          credentials: 'same-origin'
        });
        if (!res.ok) return;
        const data = await res.json();
        if (isMounted && Array.isArray(data.attempts)) {
          const merged = storageService.mergeAptitudeAttempts(data.attempts, studentId);
          setAttempts(merged);
        }
      } catch {
        // Offline / fallback uses localStorage mirror cleanly
      } finally {
        if (isMounted) setIsLoadingHistory(false);
      }
    };
    fetchAttempts();
    return () => {
      isMounted = false;
    };
  }, [studentId]);

  // Keep compare IDs initialized cleanly when attempts update
  useEffect(() => {
    if (attempts.length >= 2) {
      if (!compareSecondId || !attempts.some((a) => a.id === compareSecondId)) {
        setCompareSecondId(attempts[0].id);
      }
      if (!compareFirstId || !attempts.some((a) => a.id === compareFirstId)) {
        setCompareFirstId(attempts[1].id);
      }
    }
  }, [attempts, compareFirstId, compareSecondId]);

  // Countdown & Elapsed Timer during active test
  useEffect(() => {
    if (view !== 'testing' || questions.length === 0) return;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (timingMode === 'timed') {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [view, timingMode, questions.length]);

  const handleFinishTestRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (
      view === 'testing' &&
      timingMode === 'timed' &&
      questions.length > 0 &&
      elapsedSeconds > 0 &&
      secondsLeft === 0
    ) {
      handleFinishTestRef.current();
    }
  }, [view, timingMode, questions.length, elapsedSeconds, secondsLeft]);

  const effectiveCompanyName =
    selectedCompany === null
      ? ''
      : selectedCompany === 'other'
      ? customCompany.trim()
      : selectedCompany.name;
  const effectiveCompanyPattern =
    selectedCompany && selectedCompany !== 'other' ? selectedCompany.patternSummary : '';
  const effectiveDegree = degree === 'Other' ? customDegree.trim() : degree;
  const effectiveSpecialization =
    specialization === 'Other' ? customSpecialization.trim() : specialization;
  const effectiveRole = customRole.trim() || selectedRole;

  const filteredCompanies = useMemo(() => {
    const q = companySearch.trim().toLowerCase();
    return APTITUDE_COMPANIES.filter((c) => {
      const matchesSector = sectorFilter === 'all' || c.sector === sectorFilter;
      const matchesSearch =
        !q || c.name.toLowerCase().includes(q) || c.sectorLabel.toLowerCase().includes(q);
      return matchesSector && matchesSearch;
    });
  }, [sectorFilter, companySearch]);

  const filteredRoles = useMemo(() => {
    const q = roleSearch.trim().toLowerCase();
    return JOB_ROLE_OPTIONS.filter(
      (r) =>
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.categoryLabel.toLowerCase().includes(q)
    );
  }, [roleSearch]);

  const availableTopicsForSelectedCategories = useMemo(() => {
    return APTITUDE_CATEGORIES.filter((c) => selectedCategories.includes(c.id)).flatMap((c) =>
      c.topics.map((t) => ({ categoryId: c.id, categoryName: c.name, topic: t }))
    );
  }, [selectedCategories]);

  // Cumulative weak topics from recent saved attempts
  const recentWeakTopics = useMemo(() => {
    const freq = new Map<string, number>();
    for (const att of attempts.slice(0, 6)) {
      for (const wt of att.weakTopics || []) {
        freq.set(wt, (freq.get(wt) || 0) + 1);
      }
    }
    return Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1])
      .map((e) => e[0])
      .slice(0, 6);
  }, [attempts]);

  // Progress Analytics across saved attempts
  const progressStats = useMemo(() => {
    if (attempts.length === 0) return null;
    const latest = attempts[0];
    const previous = attempts.length > 1 ? attempts[1] : null;
    const delta = previous ? latest.percentage - previous.percentage : 0;
    const bestPercentage = Math.max(...attempts.map((a) => a.percentage));
    const averagePercentage = Math.round(
      attempts.reduce((sum, a) => sum + a.percentage, 0) / attempts.length
    );

    const topicTotals = new Map<string, { correct: number; total: number }>();
    for (const att of attempts) {
      for (const tp of att.topicPerformance || []) {
        const cur = topicTotals.get(tp.topic) || { correct: 0, total: 0 };
        topicTotals.set(tp.topic, {
          correct: cur.correct + tp.correct,
          total: cur.total + tp.total,
        });
      }
    }

    const cumulativeTopics = Array.from(topicTotals.entries()).map(([topic, data]) => ({
      topic,
      correct: data.correct,
      total: data.total,
      percentage: data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0,
    }));

    const strengths = cumulativeTopics
      .filter((t) => t.percentage >= 70)
      .sort((a, b) => b.percentage - a.percentage)
      .slice(0, 6);
    const weaknesses = cumulativeTopics
      .filter((t) => t.percentage < 70)
      .sort((a, b) => a.percentage - b.percentage)
      .slice(0, 6);

    return {
      latest,
      previous,
      delta,
      trend:
        !previous
          ? 'baseline'
          : delta >= 5
          ? 'improved'
          : delta <= -5
          ? 'declined'
          : 'similar',
      bestPercentage,
      averagePercentage,
      strengths,
      weaknesses,
    };
  }, [attempts]);

  const toggleCategory = (catId: AptitudeCategoryId) => {
    setSelectedCategories((prev) =>
      prev.includes(catId) ? prev.filter((c) => c !== catId) : [...prev, catId]
    );
  };

  const toggleSkillSelection = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill].slice(0, 20)
    );
  };

  // Automatically extract matching keyword skills from pasted job description as UNSELECTED suggestions
  useEffect(() => {
    const detected = extractLocalJdSkills(jobDescription);
    if (detected.length > 0) {
      setSuggestedSkills((prev) => Array.from(new Set([...prev, ...detected])).slice(0, 24));
    }
  }, [jobDescription]);

  const handleSuggestSkillsFromJd = async () => {
    if (jobDescription.trim().length < 15) {
      setCvExtractError('Please paste a job description (at least 15 characters) to get AI skill suggestions.');
      return;
    }
    setIsSuggestingJd(true);
    setCvExtractError(null);
    setCvExtractStatus(null);
    try {
      const res = await fetch('/api/aptitude/suggest-jd-skills', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobDescription, jobRole: effectiveRole }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const parsed = extractAiErrorInfo(
          res.status,
          data,
          'Could not extract skills from job description.'
        );
        throw new Error(parsed.message);
      }
      const skills: string[] = Array.isArray(data.skills) ? data.skills : [];
      if (skills.length > 0) {
        setSuggestedSkills((prev) => Array.from(new Set([...prev, ...skills])).slice(0, 24));
        setCvExtractStatus(
          `Suggested ${skills.length} skill(s) from the job description below. Click any skill chip to select or deselect it.`
        );
      } else {
        setCvExtractStatus('No extra skill keywords were found in the job description.');
      }
    } catch (err: any) {
      setCvExtractError(err?.message || 'Unable to analyze job description right now.');
    } finally {
      setIsSuggestingJd(false);
    }
  };

  const handleApplyProfileDefaults = () => {
    if (!profile) return;
    if (profile.educationLevel?.includes('MBA') || profile.educationLevel?.includes('Post')) {
      setEducation("Master's Degree");
    } else if (profile.educationLevel?.includes('Diploma')) {
      setEducation('Diploma');
    } else if (profile.educationLevel?.includes('Inter')) {
      setEducation('Intermediate');
    } else if (profile.educationLevel) {
      setEducation("Bachelor's Degree");
    }

    const d = profile.classOrDegree || '';
    if (d.includes('B.Com')) setDegree('B.Com');
    else if (d.includes('BBA')) setDegree('BBA');
    else if (d.includes('B.Tech')) setDegree('B.Tech');
    else if (d.includes('BCA')) setDegree('BCA');
    else if (d.includes('MCA')) setDegree('MCA');
    else if (d.includes('MBA')) setDegree('MBA');
    else if (d.includes('B.Sc')) setDegree('B.Sc');
    else if (d.includes('M.Com')) setDegree('M.Com');
    else if (d) {
      setDegree('Other');
      setCustomDegree(d);
    }

    const spec = profile.specialization || '';
    if (APTITUDE_SPECIALIZATIONS.includes(spec)) {
      setSpecialization(spec);
    } else if (spec) {
      setSpecialization('Other');
      setCustomSpecialization(spec);
    }
  };

  const handleCvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCvFileName(file.name);
    setIsExtractingCv(true);
    setCvExtractStatus(null);
    setCvExtractError(null);

    try {
      if (file.size === 0) {
        throw new Error('The selected file is empty. Please choose a valid resume file.');
      }
      if (file.size > 10 * 1024 * 1024) {
        throw new Error('Resume file is larger than 10 MB. Please upload a smaller PDF, DOCX, or TXT file.');
      }

      const lowerName = file.name.toLowerCase();
      const isText =
        file.type.startsWith('text/') ||
        lowerName.endsWith('.txt') ||
        lowerName.endsWith('.md') ||
        lowerName.endsWith('.csv');

      let payload: Record<string, string> = { fileName: file.name };
      if (isText) {
        const rawText = await file.text();
        if (!rawText.trim()) {
          throw new Error('The uploaded text resume is empty.');
        }
        payload = { rawText, fileName: file.name };
      } else {
        const base64Data = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result || ''));
          reader.onerror = () => reject(new Error('Could not read the uploaded file.'));
          reader.readAsDataURL(file);
        });
        payload = {
          base64Data,
          mimeType: file.type || (lowerName.endsWith('.docx')
            ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
            : lowerName.endsWith('.doc')
            ? 'application/msword'
            : 'application/pdf'),
          fileName: file.name,
        };
      }

      const res = await fetch('/api/aptitude/extract-cv', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const parsed = extractAiErrorInfo(
          res.status,
          data,
          'Could not extract skills from the uploaded CV.'
        );
        throw new Error(parsed.message);
      }

      const newSkills: string[] = Array.isArray(data.skills) ? data.skills : [];
      if (newSkills.length > 0) {
        setSuggestedSkills((prev) => Array.from(new Set([...prev, ...newSkills])).slice(0, 24));
      }
      storageService.saveCvProfileData(file.name, newSkills, studentId);
      if (Array.isArray(data.targetRoles) && data.targetRoles.length > 0) {
        setCvSuggestedRoles(data.targetRoles.slice(0, 4));
      }

      if (newSkills.length === 0) {
        setCvExtractError(
          'No clear job skills were detected in that file. Try uploading a text-based PDF/DOCX/TXT or add your skills manually below.'
        );
      } else {
        setCvExtractStatus(
          `Extracted ${newSkills.length} non-personal skill suggestion(s) from ${file.name}. Click any suggestion below to select it for your test. Personal details were not saved.`
        );
      }
    } catch (err: any) {
      setCvExtractError(
        err?.message || 'Unable to parse CV. Please try a PDF, DOCX, TXT, or Image file, or add skills manually.'
      );
    } finally {
      setIsExtractingCv(false);
      if (cvInputRef.current) {
        cvInputRef.current.value = '';
      }
    }
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = customSkillInput.trim();
    if (!clean) return;
    if (!selectedSkills.includes(clean)) {
      setSelectedSkills((prev) => [...prev, clean].slice(0, 20));
    }
    setCustomSkillInput('');
  };

  const handleStartTest = async (overrideParams?: {
    company?: string;
    companyPattern?: string;
    jobRole?: string;
    education?: string;
    degree?: string;
    specialization?: string;
    experienceLevel?: 'fresher' | 'experienced';
    yearsOfExperience?: number;
    practiceMode?: AptitudePracticeMode;
    timingMode?: AptitudeTimingMode;
    selectedCategories?: AptitudeCategoryId[];
    questionCount?: number;
    difficultyLevel?: AptitudeDifficultyLevel;
    selectedSkills?: string[];
    focusWeakTopics?: string[];
  }) => {
    setGenerateError(null);

    const targetCompany =
      overrideParams?.company !== undefined ? overrideParams.company : effectiveCompanyName;
    const targetCompanyPattern =
      overrideParams?.companyPattern !== undefined
        ? overrideParams.companyPattern
        : effectiveCompanyPattern;
    const targetRole =
      overrideParams?.jobRole !== undefined ? overrideParams.jobRole : effectiveRole;
    const targetEducation =
      overrideParams?.education !== undefined ? overrideParams.education : education;
    const targetDegree =
      overrideParams?.degree !== undefined ? overrideParams.degree : effectiveDegree;
    const targetSpecialization =
      overrideParams?.specialization !== undefined
        ? overrideParams.specialization
        : effectiveSpecialization;
    const targetExperience =
      overrideParams?.experienceLevel !== undefined
        ? overrideParams.experienceLevel
        : experienceLevel;
    const targetYears =
      overrideParams?.yearsOfExperience !== undefined
        ? overrideParams.yearsOfExperience
        : Number(yearsOfExperience) || 0;
    const targetMode = overrideParams?.practiceMode || practiceMode;
    const targetTiming = overrideParams?.timingMode || timingMode;
    const targetCategories =
      overrideParams?.selectedCategories && overrideParams.selectedCategories.length > 0
        ? overrideParams.selectedCategories
        : selectedCategories;
    const targetCount = overrideParams?.questionCount || questionCount;
    const targetDifficulty = overrideParams?.difficultyLevel || aptitudeLevel;
    const targetSkills =
      overrideParams?.selectedSkills !== undefined ? overrideParams.selectedSkills : selectedSkills;
    const weakFocus = overrideParams?.focusWeakTopics || recentWeakTopics;

    // Validate required selections cleanly before calling backend
    const missing: string[] = [];
    if (!targetMode) missing.push('Practice Mode');
    if (targetMode === 'company_based' && !targetCompany) {
      missing.push('Target Company (required for Company-Based Practice)');
    }
    if (targetMode === 'job_role_based' && !targetRole && !jobDescription.trim()) {
      missing.push('Target Job Role or Job Description (required for Job-Role-Based Practice)');
    }
    if (targetCategories.length === 0) missing.push('At least 1 Aptitude Category');
    if (!targetDifficulty) missing.push('Aptitude Difficulty Level');
    if (!targetTiming) missing.push('Test Timing Format (Timed or Untimed)');
    if (!targetCount || targetCount < 1) missing.push('Number of Questions');
    if (targetExperience === 'experienced' && targetYears < 1) {
      missing.push('Years of Experience (for experienced candidate)');
    }

    if (missing.length > 0) {
      setGenerateError(`Please select the following before starting your test: ${missing.join(', ')}.`);
      return;
    }

    setIsGenerating(true);

    try {
      const res = await fetch('/api/aptitude/generate', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId,
          company: targetCompany,
          companyPattern: targetCompanyPattern,
          education: targetEducation,
          degree: targetDegree,
          specialization: targetSpecialization,
          experienceLevel: targetExperience,
          yearsOfExperience: targetExperience === 'experienced' ? targetYears : 0,
          jobRole: targetRole,
          jobDescription,
          extractedSkills: targetSkills,
          practiceMode: targetMode,
          selectedCategories: targetCategories,
          selectedTopic: targetMode === 'topic_wise' ? selectedTopic : '',
          questionCount: targetCount,
          difficultyLevel: targetDifficulty,
          previousWeakTopics: weakFocus,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const parsed = extractAiErrorInfo(
          res.status,
          data,
          'Could not generate aptitude questions.'
        );
        throw new Error(parsed.message);
      }

      const generatedQuestions: AptitudeQuestion[] = data.questions || [];
      if (generatedQuestions.length === 0) {
        throw new Error('No questions were returned. Please try again.');
      }

      setQuestions(generatedQuestions);
      setCurrentIdx(0);
      setUserAnswers({});
      setCheckedQuestions({});
      setElapsedSeconds(0);
      setSecondsLeft(targetTiming === 'timed' ? generatedQuestions.length * 90 : 0);
      setAvoidedRepeatsCount(Number(data.avoidedRepeatsCount) || 0);
      setActiveCompanyLabel(targetCompany || 'General Practice');
      setActiveRoleLabel(targetRole || 'General Aptitude');
      setActivePracticeModeUsed(targetMode as AptitudePracticeMode);
      setActiveTimingModeUsed(targetTiming as AptitudeTimingMode);
      setActiveDifficultyUsed(targetDifficulty as AptitudeDifficultyLevel);
      setActiveReviewAttempt(null);
      setView('testing');
    } catch (err: any) {
      setGenerateError(err?.message || 'Failed to start aptitude test.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectOption = (questionId: string, optionId: 'A' | 'B' | 'C' | 'D') => {
    // In untimed mode, lock after checking answer so explanations stay honest
    if (timingMode === 'untimed' && checkedQuestions[questionId]) return;
    setUserAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleCheckCurrentQuestion = (questionId: string) => {
    if (!userAnswers[questionId]) return;
    setCheckedQuestions((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleFinishTest = async () => {
    if (questions.length === 0) return;

    let correctCount = 0;
    const topicMap = new Map<string, { category: string; correct: number; total: number }>();

    for (const q of questions) {
      const userAns = userAnswers[q.id];
      const isCorrect = userAns === q.correctAnswer;
      if (isCorrect) correctCount++;

      const topicKey = q.topic || q.category;
      const cur = topicMap.get(topicKey) || { category: q.category, correct: 0, total: 0 };
      topicMap.set(topicKey, {
        category: q.category,
        correct: cur.correct + (isCorrect ? 1 : 0),
        total: cur.total + 1,
      });
    }

    const topicPerformance: AptitudeTopicBreakdown[] = Array.from(topicMap.entries()).map(
      ([topic, stats]) => ({
        topic,
        category: stats.category,
        correct: stats.correct,
        total: stats.total,
        percentage: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
      })
    );

    const weakTopics = topicPerformance.filter((t) => t.percentage < 70).map((t) => t.topic);
    const strengthTopics = topicPerformance.filter((t) => t.percentage >= 70).map((t) => t.topic);
    const recommendedTopics =
      weakTopics.length > 0
        ? weakTopics
        : topicPerformance.slice(0, 2).map((t) => `Advanced ${t.topic}`);

    const totalQuestions = questions.length;
    const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const modeObj = APTITUDE_PRACTICE_MODES.find((m) => m.id === activePracticeModeUsed);
    const testTypeLabel = `${modeObj?.title || 'Aptitude Practice'} (${
      activeTimingModeUsed === 'timed' ? 'Timed Mock' : 'Untimed'
    })`;

    const newAttempt: AptitudeTestAttempt = {
      id: `apt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      studentId,
      completedAt: new Date().toISOString(),
      company: activeCompanyLabel || 'General Practice',
      jobRole: activeRoleLabel || 'General Aptitude',
      education: education || 'Not Specified',
      degree: effectiveDegree || 'Not Specified',
      specialization: effectiveSpecialization || 'General',
      experienceLevel: experienceLevel === 'experienced' ? 'experienced' : 'fresher',
      yearsOfExperience:
        experienceLevel === 'experienced' ? Math.max(1, Number(yearsOfExperience) || 1) : undefined,
      practiceMode: activePracticeModeUsed,
      timingMode: activeTimingModeUsed,
      testTypeLabel,
      score: correctCount,
      correctCount,
      totalQuestions,
      percentage,
      timeSpentSeconds: elapsedSeconds,
      topicPerformance,
      weakTopics,
      strengthTopics,
      recommendedTopics,
      extractedSkillsUsed: selectedSkills,
      hasJobDescription: Boolean(jobDescription.trim()),
      difficultyLevel: activeDifficultyUsed,
      userAnswers,
      questions,
    };

    // Save locally immediately and persist to backend
    storageService.saveAptitudeAttempt(newAttempt);
    setAttempts((prev) => [newAttempt, ...prev.filter((a) => a.id !== newAttempt.id)]);
    setActiveReviewAttempt(newAttempt);
    setView('results');

    try {
      await fetch('/api/aptitude/attempts', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ attempt: newAttempt }),
      });
    } catch {
      // Already saved locally
    }
  };

  handleFinishTestRef.current = handleFinishTest;

  const handleLaunchFromHistoryAttempt = (att: AptitudeTestAttempt) => {
    const matchedComp = APTITUDE_COMPANIES.find(
      (c) => c.name.toLowerCase() === att.company.toLowerCase()
    );
    const isGeneral = att.company === 'General Practice' || att.company === 'Practice Company';
    if (isGeneral) {
      setSelectedCompany(null);
      setCustomCompany('');
    } else if (matchedComp) {
      setSelectedCompany(matchedComp);
      setCustomCompany('');
    } else {
      setSelectedCompany('other');
      setCustomCompany(att.company);
    }

    const derivedCategories = Array.from(
      new Set((att.questions || []).map((q) => q.category).filter(Boolean))
    ) as AptitudeCategoryId[];
    const fallbackCategories: AptitudeCategoryId[] =
      derivedCategories.length > 0 ? derivedCategories : ['quantitative', 'logical'];
    const diffLevel = (att.difficultyLevel as AptitudeDifficultyLevel) || 'mixed';
    const qCount = att.totalQuestions > 0 ? Math.min(15, Math.max(5, att.totalQuestions)) : 5;

    if (att.education && att.education !== 'Not Specified') setEducation(att.education);
    if (att.degree && att.degree !== 'Not Specified') {
      if (APTITUDE_DEGREES.includes(att.degree)) setDegree(att.degree);
      else {
        setDegree('Other');
        setCustomDegree(att.degree);
      }
    }
    if (att.specialization) {
      if (APTITUDE_SPECIALIZATIONS.includes(att.specialization)) {
        setSpecialization(att.specialization);
      } else {
        setSpecialization('Other');
        setCustomSpecialization(att.specialization);
      }
    }
    setExperienceLevel(att.experienceLevel || 'fresher');
    if (att.yearsOfExperience) setYearsOfExperience(String(att.yearsOfExperience));
    if (att.jobRole && att.jobRole !== 'General Aptitude') setCustomRole(att.jobRole);
    setSelectedCategories(fallbackCategories);
    setPracticeMode(att.practiceMode);
    setTimingMode(att.timingMode);
    setQuestionCount(qCount);
    setAptitudeLevel(diffLevel);
    if (att.extractedSkillsUsed && att.extractedSkillsUsed.length > 0) {
      setSelectedSkills(att.extractedSkillsUsed);
    }

    handleStartTest({
      company: isGeneral ? '' : att.company,
      companyPattern: matchedComp?.patternSummary || '',
      jobRole: att.jobRole === 'General Aptitude' ? '' : att.jobRole,
      education: att.education !== 'Not Specified' ? att.education : "Bachelor's Degree",
      degree: att.degree !== 'Not Specified' ? att.degree : 'Graduate',
      specialization: att.specialization || 'General',
      experienceLevel: att.experienceLevel || 'fresher',
      yearsOfExperience: att.yearsOfExperience || 0,
      practiceMode: att.practiceMode,
      timingMode: att.timingMode,
      selectedCategories: fallbackCategories,
      questionCount: qCount,
      difficultyLevel: diffLevel,
      selectedSkills: att.extractedSkillsUsed || [],
      focusWeakTopics: att.weakTopics,
    });
  };

  const currentQuestion = questions[currentIdx];

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-white border border-[#D5A3AE] space-y-5 shadow-xs">
      {/* Top Header & Sub-Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E8D5C4]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] bg-[#FAF4EE] px-2.5 py-0.5 rounded-full border border-[#D5A3AE]">
              Simulated Company-Style Practice
            </span>
            {attempts.length > 0 && (
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                {attempts.length} Saved {attempts.length === 1 ? 'Attempt' : 'Attempts'}
              </span>
            )}
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-[#722F45] font-serif-accent">
            Company-Based Aptitude Preparation &amp; Mock Tests
          </h2>
          <p className="text-xs text-[#6C555C]">
            Tailored Quantitative, Logical, Verbal, Data Interpretation &amp; Role-Specific tests across 85+ companies, degrees, job descriptions, and experience levels.
          </p>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/60 shrink-0">
          <button
            type="button"
            onClick={() => setView('setup')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              view === 'setup' || view === 'testing'
                ? 'bg-[#722F45] text-white shadow-2xs'
                : 'text-[#4A383E] hover:text-[#722F45]'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>Aptitude Practice</span>
          </button>
          <button
            type="button"
            onClick={() => setView('history')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              view === 'history' || view === 'results'
                ? 'bg-[#722F45] text-white shadow-2xs'
                : 'text-[#4A383E] hover:text-[#722F45]'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>My Aptitude History ({attempts.length})</span>
          </button>
        </div>
      </div>

      {/* Error Notice */}
      {generateError && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">
                {generateError.startsWith('Please select')
                  ? 'Complete Your Test Selections'
                  : 'Could Not Generate Questions'}
              </p>
              <p className="mt-0.5">{generateError}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {onOpenApiSettings && messageIndicatesApiSetup(generateError) && (
              <button
                type="button"
                onClick={onOpenApiSettings}
                className="px-3 py-1.5 rounded-lg bg-[#722F45] hover:bg-[#5C2436] text-white text-[11px] font-bold cursor-pointer"
              >
                Open API Configuration
              </button>
            )}
            <button
              type="button"
              onClick={() => setGenerateError(null)}
              className="font-bold text-amber-800 hover:underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* VIEW 1: SETUP & CONFIGURATION                                     */}
      {/* ================================================================= */}
      {view === 'setup' && (
        <div className="space-y-6">
          <ByokSetupPrompt onOpenApiSettings={onOpenApiSettings} />
          {/* Quick Progress Snapshot if returning student */}
          {progressStats && (
            <div className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5C4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#722F45] text-white flex items-center justify-center font-extrabold text-sm shrink-0">
                  {progressStats.latest.percentage}%
                </div>
                <div className="text-xs">
                  <p className="font-bold text-[#722F45]">
                    Latest Attempt: {progressStats.latest.company} ({progressStats.latest.jobRole})
                  </p>
                  <p className="text-[#6C555C]">
                    Score: {progressStats.latest.score}/{progressStats.latest.totalQuestions} &bull;{' '}
                    {progressStats.trend === 'improved' && (
                      <span className="text-emerald-700 font-bold">
                        Improved (+{progressStats.delta}% vs previous)
                      </span>
                    )}
                    {progressStats.trend === 'declined' && (
                      <span className="text-rose-700 font-bold">
                        {progressStats.delta}% vs previous
                      </span>
                    )}
                    {progressStats.trend === 'similar' && (
                      <span className="text-[#722F45] font-semibold">Consistent with previous</span>
                    )}
                    {progressStats.trend === 'baseline' && <span>First saved attempt</span>}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setView('history')}
                className="px-3 py-1.5 rounded-lg bg-white border border-[#D5A3AE] text-xs font-bold text-[#722F45] hover:bg-[#FAF4EE] cursor-pointer shrink-0"
              >
                Compare &amp; Review History &rarr;
              </button>
            </div>
          )}

          {/* STEP 1: CANDIDATE PROFILE */}
          <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E8D5C4] space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#722F45]">
                <GraduationCap className="w-4 h-4 shrink-0" />
                <h3 className="text-xs sm:text-sm font-extrabold">
                  Step 1: Your Education, Degree &amp; Experience Profile
                </h3>
              </div>
              {profile && (
                <button
                  type="button"
                  onClick={handleApplyProfileDefaults}
                  className="px-2.5 py-1 rounded-lg bg-white hover:bg-[#FAF4EE] border border-[#D5A3AE] text-[11px] font-bold text-[#722F45] cursor-pointer"
                >
                  Use My Saved Student Profile
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Education */}
              <div>
                <label className="text-[11px] font-bold text-[#4A383E] block mb-1">
                  Education Level
                </label>
                <select
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs font-semibold text-[#2D2226] focus:outline-none focus:border-[#722F45]"
                >
                  <option value="">-- Select Education --</option>
                  {APTITUDE_EDUCATION_LEVELS.map((ed) => (
                    <option key={ed} value={ed}>
                      {ed}
                    </option>
                  ))}
                </select>
              </div>

              {/* Degree */}
              <div>
                <label className="text-[11px] font-bold text-[#4A383E] block mb-1">
                  Degree / Course
                </label>
                <select
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs font-semibold text-[#2D2226] focus:outline-none focus:border-[#722F45]"
                >
                  <option value="">-- Select Degree / Course --</option>
                  {APTITUDE_DEGREES.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                {degree === 'Other' && (
                  <input
                    type="text"
                    value={customDegree}
                    onChange={(e) => setCustomDegree(e.target.value)}
                    placeholder="Enter course/degree..."
                    className="mt-1.5 w-full px-2.5 py-1.5 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs"
                  />
                )}
              </div>

              {/* Specialization */}
              <div>
                <label className="text-[11px] font-bold text-[#4A383E] block mb-1">
                  Specialization (Optional)
                </label>
                <select
                  value={specialization}
                  onChange={(e) => setSpecialization(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs font-semibold text-[#2D2226] focus:outline-none focus:border-[#722F45]"
                >
                  <option value="">-- Select Specialization --</option>
                  {APTITUDE_SPECIALIZATIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                {specialization === 'Other' && (
                  <input
                    type="text"
                    value={customSpecialization}
                    onChange={(e) => setCustomSpecialization(e.target.value)}
                    placeholder="Enter specialization..."
                    className="mt-1.5 w-full px-2.5 py-1.5 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs"
                  />
                )}
              </div>

              {/* Experience */}
              <div>
                <label className="text-[11px] font-bold text-[#4A383E] block mb-1">
                  Candidate Type
                </label>
                <div className="grid grid-cols-2 gap-1 bg-white p-1 rounded-xl border border-[#D5A3AE]/70">
                  <button
                    type="button"
                    onClick={() => setExperienceLevel('fresher')}
                    className={`py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${
                      experienceLevel === 'fresher'
                        ? 'bg-[#722F45] text-white'
                        : 'text-[#4A383E] hover:text-[#722F45]'
                    }`}
                  >
                    Fresher
                  </button>
                  <button
                    type="button"
                    onClick={() => setExperienceLevel('experienced')}
                    className={`py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${
                      experienceLevel === 'experienced'
                        ? 'bg-[#722F45] text-white'
                        : 'text-[#4A383E] hover:text-[#722F45]'
                    }`}
                  >
                    Experienced
                  </button>
                </div>
                {experienceLevel === 'experienced' && (
                  <div className="mt-1.5 flex items-center gap-2">
                    <label className="text-[10px] font-bold text-[#4A383E] whitespace-nowrap">
                      Years:
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={35}
                      value={yearsOfExperience}
                      onChange={(e) => setYearsOfExperience(e.target.value)}
                      placeholder="e.g. 2"
                      className="w-full px-2.5 py-1 rounded-lg bg-white border border-[#D5A3AE]/70 text-xs font-bold text-[#2D2226]"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* STEP 2: SEARCHABLE COMPANY SELECTION */}
          <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E8D5C4] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#722F45]">
                <Building2 className="w-4 h-4 shrink-0" />
                <h3 className="text-xs sm:text-sm font-extrabold">
                  Step 2: Select Target Company (Optional / Searchable)
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {effectiveCompanyName ? (
                  <>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-lg bg-[#722F45] text-white">
                      {effectiveCompanyName}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCompany(null);
                        setCustomCompany('');
                      }}
                      className="text-[11px] font-bold text-[#722F45] hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  </>
                ) : selectedCompany === 'other' ? (
                  <>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-lg bg-[#FAF4EE] text-[#722F45] border border-[#D5A3AE]">
                      Custom Company Selected
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCompany(null);
                        setCustomCompany('');
                      }}
                      className="text-[11px] font-bold text-[#722F45] hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  </>
                ) : (
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-lg bg-white text-[#6C555C] border border-[#E8D5C4]">
                    No Company Selected (Optional)
                  </span>
                )}
              </div>
            </div>

            {/* Sector Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              {APTITUDE_COMPANY_SECTORS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setSectorFilter(sec.id)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-colors ${
                    sectorFilter === sec.id
                      ? 'bg-[#722F45] text-white'
                      : 'bg-white text-[#4A383E] border border-[#D5A3AE]/50 hover:bg-[#E8D5C4]/60'
                  }`}
                >
                  {sec.label}
                </button>
              ))}
            </div>

            {/* Company Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#8C7078]" />
              <input
                type="text"
                value={companySearch}
                onChange={(e) => setCompanySearch(e.target.value)}
                placeholder="Search 85+ companies (e.g. TCS, Infosys, Accenture, Deloitte, SBI, HDFC, Flipkart, Apollo, Zerodha)..."
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs text-[#2D2226] placeholder-[#8C7078] focus:outline-none focus:border-[#722F45]"
              />
            </div>

            {/* Scrollable Company Grid */}
            <div className="max-h-48 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 p-1.5 rounded-xl bg-white border border-[#E8D5C4]">
              {filteredCompanies.map((comp) => {
                const isSelected =
                  selectedCompany !== null && selectedCompany !== 'other' && selectedCompany.id === comp.id;
                return (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => {
                      if (isSelected) {
                        setSelectedCompany(null);
                      } else {
                        setSelectedCompany(comp);
                        setCustomCompany('');
                      }
                    }}
                    className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer flex items-start justify-between gap-2 ${
                      isSelected
                        ? 'bg-[#722F45] text-white border-[#722F45] shadow-2xs'
                        : 'bg-[#FAF6F0]/60 text-[#2D2226] border-[#D5A3AE]/40 hover:bg-[#E8D5C4]/50'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold leading-tight truncate">{comp.name}</p>
                      <p
                        className={`text-[10px] mt-0.5 truncate ${
                          isSelected ? 'text-white/80' : 'text-[#6C555C]'
                        }`}
                      >
                        {comp.sectorLabel}
                      </p>
                    </div>
                    {isSelected && <Check className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />}
                  </button>
                );
              })}

              {/* Other Company Option */}
              <button
                type="button"
                onClick={() =>
                  setSelectedCompany((prev) => (prev === 'other' ? null : 'other'))
                }
                className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  selectedCompany === 'other'
                    ? 'bg-[#722F45] text-white border-[#722F45] shadow-2xs'
                    : 'bg-[#FAF4EE] text-[#722F45] border-dashed border-[#722F45]/60 hover:bg-[#E8D5C4]/50'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold">Other / Custom Company</p>
                  <p
                    className={`text-[10px] mt-0.5 ${
                      selectedCompany === 'other' ? 'text-white/80' : 'text-[#6C555C]'
                    }`}
                  >
                    Type any organization name
                  </p>
                </div>
                <Plus className="w-4 h-4 shrink-0" />
              </button>
            </div>

            {selectedCompany === 'other' && (
              <input
                type="text"
                value={customCompany}
                onChange={(e) => setCustomCompany(e.target.value)}
                placeholder="Type your target company name (e.g. CA Firm, Regional Bank, Local Enterprise)..."
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#722F45] text-xs text-[#2D2226] focus:outline-none"
              />
            )}

            {selectedCompany !== null && selectedCompany !== 'other' && (
              <div className="p-2.5 rounded-xl bg-white border border-[#D5A3AE]/50 text-[11px] text-[#4A383E] flex items-start gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#722F45] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#722F45]">
                    {selectedCompany.isPublicPatternKnown
                      ? 'Public Assessment Pattern Guide: '
                      : 'Industry Pattern Guide: '}
                  </span>
                  <span>{selectedCompany.patternSummary}</span>
                  <span className="block text-[10px] text-[#6C555C] italic mt-0.5">
                    Questions are simulated company-style practice problems, not actual official exam papers.
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* STEP 3: JOB ROLE, JOB DESCRIPTION & OPTIONAL CV UPLOAD */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Job Role & JD */}
            <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E8D5C4] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[#722F45]">
                  <Briefcase className="w-4 h-4 shrink-0" />
                  <h3 className="text-xs sm:text-sm font-extrabold">
                    Step 3: Job Role &amp; Job Description
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-[#722F45] truncate max-w-[140px]">
                    {effectiveRole || 'No Role Selected'}
                  </span>
                  {effectiveRole && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRole('');
                        setCustomRole('');
                      }}
                      className="text-[10px] font-bold text-[#722F45] hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#8C7078]" />
                <input
                  type="text"
                  value={roleSearch}
                  onChange={(e) => setRoleSearch(e.target.value)}
                  placeholder="Search role (e.g. Tax Associate, Data Analyst, Process Executive, HR)..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs text-[#2D2226]"
                />
              </div>

              <div className="max-h-32 overflow-y-auto flex flex-wrap gap-1.5 p-2 rounded-xl bg-white border border-[#E8D5C4]">
                {filteredRoles.map((r) => {
                  const active = selectedRole === r.title && !customRole.trim();
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => {
                        if (active) {
                          setSelectedRole('');
                        } else {
                          setSelectedRole(r.title);
                          setCustomRole('');
                        }
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#722F45] text-white border-[#722F45]'
                          : 'bg-[#FAF6F0] text-[#2D2226] border-[#D5A3AE]/50 hover:bg-[#E8D5C4]/60'
                      }`}
                    >
                      {r.title}
                    </button>
                  );
                })}
              </div>

              <input
                type="text"
                value={customRole}
                onChange={(e) => setCustomRole(e.target.value)}
                placeholder="Or enter a custom job role..."
                className="w-full px-3 py-1.5 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs text-[#2D2226]"
              />

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-[11px] font-bold text-[#4A383E]">
                    Paste Job Description / Vacancy Requirements (Optional)
                  </label>
                  {jobDescription.trim().length >= 15 && (
                    <button
                      type="button"
                      disabled={isSuggestingJd}
                      onClick={handleSuggestSkillsFromJd}
                      className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-white hover:bg-[#FAF4EE] border border-[#D5A3AE] text-[#722F45] flex items-center gap-1 cursor-pointer disabled:opacity-60"
                    >
                      {isSuggestingJd ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Sparkles className="w-3 h-3" />
                      )}
                      <span>Suggest Skills from JD</span>
                    </button>
                  )}
                </div>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  rows={3}
                  placeholder="Paste the job description, key responsibilities, or required skills to tailor aptitude questions..."
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs text-[#2D2226] placeholder-[#8C7078] focus:outline-none focus:border-[#722F45]"
                />
              </div>
            </div>

            {/* Optional CV / Resume Upload & Job-Relevant Skills */}
            <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E8D5C4] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[#722F45]">
                  <FileText className="w-4 h-4 shrink-0" />
                  <h3 className="text-xs sm:text-sm font-extrabold">
                    Optional CV / Resume Skill Suggestions
                  </h3>
                </div>
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Privacy Protected</span>
                </span>
              </div>

              <p className="text-[11px] text-[#6C555C] leading-snug">
                Upload a resume (PDF, DOCX, TXT, MD, or Image) to extract job-relevant skill suggestions without personal data. Extracted skills appear unselected so you choose which ones to practice.
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={cvInputRef}
                  type="file"
                  accept=".pdf,.docx,.doc,.txt,.md,.csv,image/*"
                  onChange={handleCvUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={isExtractingCv}
                  onClick={() => cvInputRef.current?.click()}
                  className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#FAF4EE] border border-[#722F45]/60 text-xs font-bold text-[#722F45] flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {isExtractingCv ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  <span>{isExtractingCv ? 'Reading Resume...' : cvFileName ? `Uploaded: ${cvFileName}` : 'Upload CV / Resume'}</span>
                </button>
                {cvFileName && !isExtractingCv && (
                  <button
                    type="button"
                    onClick={() => {
                      setCvFileName('');
                      setCvExtractStatus(null);
                      setCvExtractError(null);
                      setCvSuggestedRoles([]);
                      storageService.clearCvProfileData(studentId);
                    }}
                    className="text-[11px] font-bold text-[#6C555C] hover:text-[#722F45] cursor-pointer"
                  >
                    Clear File
                  </button>
                )}
              </div>

              {cvExtractStatus && (
                <p className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1.5">
                  {cvExtractStatus}
                </p>
              )}
              {cvExtractError && (
                <div className="text-[11px] font-semibold text-rose-800 bg-rose-50 border border-rose-200 rounded-lg px-2.5 py-2 space-y-1.5">
                  <p>{cvExtractError}</p>
                  {onOpenApiSettings && messageIndicatesApiSetup(cvExtractError) && (
                    <button
                      type="button"
                      onClick={onOpenApiSettings}
                      className="px-2.5 py-1 rounded bg-[#722F45] text-white text-[10px] font-bold cursor-pointer"
                    >
                      Open API Configuration
                    </button>
                  )}
                </div>
              )}

              {cvSuggestedRoles.length > 0 && (
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-[#6C555C]">
                    Suggested Roles from CV (click to apply):
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {cvSuggestedRoles.map((roleOpt) => {
                      const active = effectiveRole.toLowerCase() === roleOpt.toLowerCase();
                      return (
                        <button
                          key={roleOpt}
                          type="button"
                          onClick={() => {
                            if (active) {
                              setCustomRole('');
                              setSelectedRole('');
                            } else {
                              setCustomRole(roleOpt);
                              setSelectedRole('');
                            }
                          }}
                          className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border cursor-pointer ${
                            active
                              ? 'bg-[#722F45] text-white border-[#722F45]'
                              : 'bg-white text-[#722F45] border-[#D5A3AE]'
                          }`}
                        >
                          {roleOpt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Unselected Suggestions from CV / JD */}
              {suggestedSkills.length > 0 && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-bold text-[#4A383E]">
                      Suggested Skills (Click to Select / Deselect):
                    </label>
                    <button
                      type="button"
                      onClick={() => setSuggestedSkills([])}
                      className="text-[10px] font-bold text-[#6C555C] hover:text-[#722F45] cursor-pointer"
                    >
                      Clear Suggestions
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5 p-2 rounded-xl bg-white border border-[#E8D5C4]">
                    {suggestedSkills.map((sk) => {
                      const isPicked = selectedSkills.includes(sk);
                      return (
                        <button
                          key={sk}
                          type="button"
                          onClick={() => toggleSkillSelection(sk)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition-all ${
                            isPicked
                              ? 'bg-[#722F45] text-white border-[#722F45]'
                              : 'bg-[#FAF6F0] text-[#2D2226] border-[#D5A3AE]/70 hover:border-[#722F45]'
                          }`}
                        >
                          {isPicked ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3 text-[#722F45]" />}
                          <span>{sk}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Selected Skills Chips */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold text-[#4A383E]">
                    Selected Skills for Aptitude Test ({selectedSkills.length}):
                  </label>
                  {selectedSkills.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedSkills([])}
                      className="text-[10px] font-bold text-[#722F45] hover:underline cursor-pointer"
                    >
                      Clear Selected
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5 min-h-[36px] p-2 rounded-xl bg-white border border-[#E8D5C4] items-center">
                  {selectedSkills.length === 0 ? (
                    <span className="text-[11px] text-[#8C7078] italic">
                      No skills selected yet. Add skills manually or select from CV/JD suggestions above.
                    </span>
                  ) : (
                    selectedSkills.map((sk) => (
                      <span
                        key={sk}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold bg-[#722F45] text-white"
                      >
                        <span>{sk}</span>
                        <button
                          type="button"
                          onClick={() => setSelectedSkills((prev) => prev.filter((s) => s !== sk))}
                          className="hover:bg-white/20 rounded p-0.5 cursor-pointer"
                          aria-label={`Remove ${sk}`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))
                  )}
                </div>
                <form onSubmit={handleAddSkill} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={customSkillInput}
                    onChange={(e) => setCustomSkillInput(e.target.value)}
                    placeholder="Add skill manually (e.g. Tally, GST, SQL, Power BI, Financial Modeling)..."
                    className="flex-1 px-3 py-1.5 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs"
                  />
                  <button
                    type="submit"
                    disabled={!customSkillInput.trim()}
                    className="px-3 py-1.5 rounded-xl bg-[#722F45] text-white text-xs font-bold disabled:opacity-40 cursor-pointer flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* STEP 4: PRACTICE MODE, CATEGORIES & TEST SETTINGS */}
          <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E8D5C4] space-y-4">
            <div className="flex items-center gap-2 text-[#722F45]">
              <BarChart3 className="w-4 h-4 shrink-0" />
              <h3 className="text-xs sm:text-sm font-extrabold">
                Step 4: Choose Practice Mode, Aptitude Categories &amp; Test Settings
              </h3>
            </div>

            {/* Practice Modes Grid */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#4A383E] block">
                Practice Mode:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {APTITUDE_PRACTICE_MODES.map((m) => {
                  const active = practiceMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setPracticeMode((prev) => (prev === m.id ? '' : m.id));
                      }}
                      className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#722F45] text-white border-[#722F45] shadow-xs'
                          : 'bg-white text-[#2D2226] border-[#D5A3AE]/60 hover:bg-[#E8D5C4]/50'
                      }`}
                    >
                      <p className="text-xs font-bold leading-tight">{m.title}</p>
                      <p className={`text-[10px] mt-1 leading-snug ${active ? 'text-white/85' : 'text-[#6C555C]'}`}>
                        {m.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5 Aptitude Categories Multi-Select */}
            <div className="space-y-2 pt-2 border-t border-[#E8D5C4]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-bold text-[#4A383E]">
                  Aptitude Categories to Include ({selectedCategories.length} selected):
                </label>
                <div className="flex items-center gap-2 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setSelectedCategories(APTITUDE_CATEGORIES.map((c) => c.id))}
                    className="text-[#722F45] hover:underline cursor-pointer"
                  >
                    Select All
                  </button>
                  {selectedCategories.length > 0 && (
                    <>
                      <span className="text-[#D5A3AE]">|</span>
                      <button
                        type="button"
                        onClick={() => setSelectedCategories([])}
                        className="text-[#6C555C] hover:text-[#722F45] hover:underline cursor-pointer"
                      >
                        Clear
                      </button>
                    </>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                {APTITUDE_CATEGORIES.map((cat) => {
                  const active = selectedCategories.includes(cat.id);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleCategory(cat.id)}
                      className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#722F45] text-white border-[#722F45]'
                          : 'bg-white text-[#2D2226] border-[#D5A3AE]/60 hover:bg-[#E8D5C4]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold">{cat.name}</span>
                        {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </div>
                      <p className={`text-[10px] mt-1 line-clamp-2 ${active ? 'text-white/80' : 'text-[#6C555C]'}`}>
                        {cat.topics.slice(0, 4).join(', ')}...
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Specific Topic Selector when Topic-Wise Practice or optional focus */}
            {practiceMode === 'topic_wise' && (
              <div className="p-3 rounded-xl bg-white border border-[#D5A3AE] space-y-1.5">
                <label className="text-xs font-bold text-[#722F45] block">
                  Select Specific Aptitude Topic to Drill:
                </label>
                <select
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#D5A3AE] text-xs font-semibold text-[#2D2226]"
                >
                  <option value="">Mix across selected categories</option>
                  {availableTopicsForSelectedCategories.map((item, idx) => (
                    <option key={`${item.categoryId}_${idx}`} value={item.topic}>
                      {item.categoryName} &mdash; {item.topic}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Difficulty Level, Timing, Question Count & Launch CTA */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pt-3 border-t border-[#E8D5C4]">
              <div className="flex flex-wrap items-end gap-3.5">
                <div>
                  <label className="text-[11px] font-bold text-[#4A383E] block mb-1">
                    Aptitude Difficulty Level
                  </label>
                  <select
                    value={aptitudeLevel}
                    onChange={(e) => setAptitudeLevel(e.target.value as AptitudeDifficultyLevel | '')}
                    className="px-3 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs font-bold text-[#2D2226]"
                  >
                    <option value="">-- Select Difficulty Level --</option>
                    <option value="easy">Easy (Foundational)</option>
                    <option value="medium">Medium (Placement Standard)</option>
                    <option value="hard">Hard (Advanced Analytical)</option>
                    <option value="mixed">Mixed (Easy, Medium &amp; Hard)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-[#4A383E] block mb-1">
                    Test Timing Format
                  </label>
                  <div className="inline-flex p-1 rounded-xl bg-white border border-[#D5A3AE]/70">
                    <button
                      type="button"
                      onClick={() => setTimingMode('untimed')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                        timingMode === 'untimed'
                          ? 'bg-[#722F45] text-white'
                          : 'text-[#4A383E] hover:text-[#722F45]'
                      }`}
                    >
                      Untimed Practice
                    </button>
                    <button
                      type="button"
                      onClick={() => setTimingMode('timed')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all flex items-center gap-1 ${
                        timingMode === 'timed'
                          ? 'bg-[#722F45] text-white'
                          : 'text-[#4A383E] hover:text-[#722F45]'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>Timed Mock Test</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-[#4A383E] block mb-1">
                    Questions
                  </label>
                  <select
                    value={questionCount}
                    onChange={(e) => setQuestionCount(Number(e.target.value))}
                    className="px-3 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs font-bold text-[#2D2226]"
                  >
                    <option value={0}>-- Select Questions --</option>
                    <option value={5}>5 Questions (Quick Practice)</option>
                    <option value={10}>10 Questions (Standard Mock)</option>
                    <option value={15}>15 Questions (Full Simulation)</option>
                    <option value={20}>20 Questions (Extended Assessment)</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                disabled={isGenerating}
                onClick={() => handleStartTest()}
                className="px-6 py-3 rounded-2xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold shadow-md flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Generating Fresh Questions...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>
                      {timingMode === 'timed'
                        ? 'Start Timed Mock Test'
                        : timingMode === 'untimed'
                        ? 'Start Untimed Practice'
                        : 'Generate & Start Aptitude Test'}
                    </span>
                  </>
                )}
              </button>
            </div>

            {generateError && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">
                      {generateError.startsWith('Please select')
                        ? 'Complete Your Test Selections'
                        : 'Could Not Generate Questions'}
                    </p>
                    <p className="mt-0.5">{generateError}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {onOpenApiSettings && messageIndicatesApiSetup(generateError) && (
                    <button
                      type="button"
                      onClick={onOpenApiSettings}
                      className="px-3 py-1.5 rounded-lg bg-[#722F45] hover:bg-[#5C2436] text-white text-[11px] font-bold cursor-pointer"
                    >
                      Open API Configuration
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setGenerateError(null)}
                    className="font-bold text-amber-800 hover:underline cursor-pointer shrink-0"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            {recentWeakTopics.length > 0 && (
              <p className="text-[11px] text-[#722F45] font-semibold">
                Adaptive Engine Active: New questions will avoid repeating your {attempts.length} previous attempt(s) and focus extra practice on your weak topics ({recentWeakTopics.join(', ')}).
              </p>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* VIEW 2: ACTIVE TEST RUNNER (ONE QUESTION AT A TIME)               */}
      {/* ================================================================= */}
      {view === 'testing' && currentQuestion && (
        <div className="space-y-4">
          {/* Runner Status Bar */}
          <div className="p-3.5 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE] flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-extrabold text-[#722F45]">
                  Question {currentIdx + 1} of {questions.length}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-[#D5A3AE] text-[#722F45]">
                  {currentQuestion.topic}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-900">
                  {currentQuestion.difficulty}
                </span>
                <span className="text-[10px] font-semibold text-[#6C555C]">
                  Simulated Practice ({activeCompanyLabel || 'General Practice'})
                </span>
              </div>
              {avoidedRepeatsCount > 0 && (
                <p className="text-[10px] text-emerald-800 font-semibold">
                  Generated fresh set (excluded {avoidedRepeatsCount} previously seen question stems).
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 border ${
                  timingMode === 'timed' && secondsLeft <= 60
                    ? 'bg-rose-100 border-rose-300 text-rose-800 animate-pulse'
                    : 'bg-white border-[#D5A3AE] text-[#722F45]'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>
                  {timingMode === 'timed'
                    ? `Time Left: ${formatTimer(secondsLeft)}`
                    : `Elapsed: ${formatTimer(elapsedSeconds)}`}
                </span>
              </span>
              <button
                type="button"
                onClick={handleFinishTest}
                className="px-3 py-1.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold cursor-pointer"
              >
                Finish Test
              </button>
            </div>
          </div>

          {/* Progress Dots */}
          <div className="flex flex-wrap gap-1.5">
            {questions.map((q, idx) => {
              const answered = Boolean(userAnswers[q.id]);
              const isChecked = Boolean(checkedQuestions[q.id]);
              const isRight = isChecked && userAnswers[q.id] === q.correctAnswer;
              const isWrong = isChecked && userAnswers[q.id] !== q.correctAnswer;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold border cursor-pointer transition-all ${
                    idx === currentIdx
                      ? 'ring-2 ring-[#722F45] ring-offset-1 bg-[#722F45] text-white border-[#722F45]'
                      : isRight
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      : isWrong
                      ? 'bg-rose-100 text-rose-800 border-rose-300'
                      : answered
                      ? 'bg-[#E8D5C4] text-[#722F45] border-[#D5A3AE]'
                      : 'bg-[#FAF6F0] text-[#6C555C] border-[#E8D5C4]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Question Card */}
          <div className="p-5 rounded-2xl bg-[#FAF6F0] border border-[#E8D5C4] space-y-4">
            {currentQuestion.dataContext && (
              <div className="p-3.5 rounded-xl bg-white border border-[#D5A3AE] text-xs font-mono text-[#2D2226] whitespace-pre-wrap overflow-x-auto leading-relaxed">
                {currentQuestion.dataContext}
              </div>
            )}

            <p className="text-sm sm:text-base font-bold text-[#2D2226] leading-relaxed">
              {currentQuestion.question}
            </p>

            {/* Options */}
            <div className="space-y-2.5">
              {currentQuestion.options.map((opt) => {
                const isSelected = userAnswers[currentQuestion.id] === opt.id;
                const isChecked = Boolean(checkedQuestions[currentQuestion.id]);
                const isCorrectOption = opt.id === currentQuestion.correctAnswer;

                let optionClasses =
                  'bg-white border-[#D5A3AE]/70 text-[#2D2226] hover:border-[#722F45]';
                if (isChecked) {
                  if (isCorrectOption) {
                    optionClasses = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                  } else if (isSelected) {
                    optionClasses = 'bg-rose-50 border-rose-400 text-rose-900';
                  }
                } else if (isSelected) {
                  optionClasses = 'bg-[#722F45] border-[#722F45] text-white shadow-xs';
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectOption(currentQuestion.id, opt.id)}
                    className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-all cursor-pointer flex items-start gap-3 ${optionClasses}`}
                  >
                    <span
                      className={`w-6 h-6 rounded-lg flex items-center justify-center font-extrabold text-xs shrink-0 ${
                        isSelected && !isChecked
                          ? 'bg-white text-[#722F45]'
                          : 'bg-[#FAF4EE] text-[#722F45] border border-[#D5A3AE]'
                      }`}
                    >
                      {opt.id}
                    </span>
                    <span className="flex-1 leading-snug">{opt.text}</span>
                    {isChecked && isCorrectOption && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    )}
                    {isChecked && isSelected && !isCorrectOption && (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Explanation in Untimed Mode */}
            {timingMode === 'untimed' && checkedQuestions[currentQuestion.id] && (
              <div className="p-4 rounded-xl bg-white border border-[#722F45]/40 space-y-1.5 text-xs animate-fade-in">
                <p className="font-extrabold text-[#722F45]">
                  {userAnswers[currentQuestion.id] === currentQuestion.correctAnswer
                    ? 'Correct Answer!'
                    : `Correct Answer: Option ${currentQuestion.correctAnswer}`}
                </p>
                <p className="text-[#2D2226] leading-relaxed">{currentQuestion.explanation}</p>
              </div>
            )}

            {/* Navigation & Submit Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E8D5C4]">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="px-3.5 py-2 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#722F45] disabled:opacity-40 cursor-pointer flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                {timingMode === 'untimed' &&
                  userAnswers[currentQuestion.id] &&
                  !checkedQuestions[currentQuestion.id] && (
                    <button
                      type="button"
                      onClick={() => handleCheckCurrentQuestion(currentQuestion.id)}
                      className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer"
                    >
                      Submit &amp; Check Answer
                    </button>
                  )}

                {currentIdx < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                    className="px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold cursor-pointer flex items-center gap-1"
                  >
                    <span>Next Question</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinishTest}
                    className="px-5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-extrabold cursor-pointer shadow-sm"
                  >
                    Submit &amp; View Results
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* VIEW 3: RESULTS & FULL EXPLANATION REVIEW                         */}
      {/* ================================================================= */}
      {view === 'results' && activeReviewAttempt && (
        <div className="space-y-5">
          {/* Summary Banner */}
          <div className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#722F45] text-white">
                  {activeReviewAttempt.testTypeLabel}
                </span>
                <span className="text-xs font-semibold text-[#6C555C]">
                  {new Date(activeReviewAttempt.completedAt).toLocaleString()}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#722F45]">
                {activeReviewAttempt.company} &mdash; {activeReviewAttempt.jobRole}
              </h3>
              <p className="text-xs text-[#4A383E]">
                {activeReviewAttempt.degree} ({activeReviewAttempt.specialization}) &bull;{' '}
                {activeReviewAttempt.experienceLevel === 'experienced'
                  ? `Experienced (${activeReviewAttempt.yearsOfExperience || 1}+ yrs)`
                  : 'Fresher'}
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-center px-4 py-2 rounded-xl bg-white border border-[#D5A3AE]">
                <span className="block text-[10px] font-bold uppercase text-[#6C555C]">Score</span>
                <span className="text-2xl font-extrabold text-[#722F45]">
                  {activeReviewAttempt.correctCount}/{activeReviewAttempt.totalQuestions}
                </span>
              </div>
              <div className="text-center px-4 py-2 rounded-xl bg-white border border-[#D5A3AE]">
                <span className="block text-[10px] font-bold uppercase text-[#6C555C]">Accuracy</span>
                <span className="text-2xl font-extrabold text-[#722F45]">
                  {activeReviewAttempt.percentage}%
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={isGenerating}
              onClick={() => handleLaunchFromHistoryAttempt(activeReviewAttempt)}
              className="px-4 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              {isGenerating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <RotateCcw className="w-3.5 h-3.5" />
              )}
              <span>Take New Non-Repeating Attempt (Focus Weak Areas)</span>
            </button>
            <button
              type="button"
              onClick={() => setView('history')}
              className="px-4 py-2.5 rounded-xl bg-[#FAF4EE] hover:bg-[#E8D5C4]/60 border border-[#D5A3AE] text-[#722F45] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <History className="w-3.5 h-3.5" />
              <span>View All Saved Attempts</span>
            </button>
            {onPracticeInVoice && (
              <button
                type="button"
                onClick={() =>
                  onPracticeInVoice(
                    `${activeReviewAttempt.company} ${activeReviewAttempt.jobRole} aptitude and reasoning (${activeReviewAttempt.weakTopics.join(', ') || 'problem solving'})`
                  )
                }
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#FAF6F0] border border-[#D5A3AE] text-[#722F45] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Mic className="w-3.5 h-3.5" />
                <span>Discuss Weak Topics in Voice Coach</span>
              </button>
            )}
          </div>

          {/* Topic Breakdown, Weak Areas & Recommendations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E8D5C4] space-y-2.5">
              <h4 className="text-xs font-extrabold text-[#722F45] uppercase tracking-wider">
                Topic-Wise Performance
              </h4>
              <div className="space-y-2">
                {activeReviewAttempt.topicPerformance.map((tp) => (
                  <div key={tp.topic} className="space-y-1 text-xs">
                    <div className="flex justify-between font-bold">
                      <span className="text-[#2D2226]">{tp.topic}</span>
                      <span className="text-[#722F45]">
                        {tp.correct}/{tp.total} ({tp.percentage}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white border border-[#E8D5C4] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          tp.percentage >= 70 ? 'bg-emerald-600' : 'bg-[#722F45]'
                        }`}
                        style={{ width: `${tp.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E8D5C4] space-y-3 text-xs">
              <div>
                <h4 className="font-extrabold text-[#722F45] uppercase tracking-wider mb-1">
                  Weak Areas Identified
                </h4>
                {activeReviewAttempt.weakTopics.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {activeReviewAttempt.weakTopics.map((wt) => (
                      <span
                        key={wt}
                        className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-900 border border-rose-200 font-bold"
                      >
                        {wt}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-emerald-800 font-semibold">
                    Strong accuracy across all tested topics!
                  </p>
                )}
              </div>

              <div>
                <h4 className="font-extrabold text-[#722F45] uppercase tracking-wider mb-1">
                  Recommended Improvement Topics
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeReviewAttempt.recommendedTopics.map((rt) => (
                    <span
                      key={rt}
                      className="px-2.5 py-1 rounded-lg bg-white text-[#722F45] border border-[#D5A3AE] font-semibold"
                    >
                      {rt}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Question-by-Question Review & Explanations */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#722F45]">
              Detailed Answer Review &amp; Step-by-Step Explanations
            </h4>
            {activeReviewAttempt.questions.map((q, idx) => {
              const userAns = activeReviewAttempt.userAnswers[q.id];
              const isCorrect = userAns === q.correctAnswer;
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl bg-[#FAF6F0] border border-[#E8D5C4] space-y-2 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-extrabold text-[#722F45]">
                      Q{idx + 1}. {q.topic} ({q.difficulty})
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md font-bold ${
                        isCorrect
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {isCorrect
                        ? 'Correct'
                        : userAns
                        ? `Your Answer: ${userAns} (Correct: ${q.correctAnswer})`
                        : `Skipped (Correct: ${q.correctAnswer})`}
                    </span>
                  </div>
                  {q.dataContext && (
                    <div className="p-2.5 rounded-lg bg-white border border-[#D5A3AE]/60 font-mono whitespace-pre-wrap text-[11px]">
                      {q.dataContext}
                    </div>
                  )}
                  <p className="font-bold text-[#2D2226] text-xs sm:text-sm">{q.question}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                    {q.options.map((opt) => (
                      <div
                        key={opt.id}
                        className={`p-2 rounded-lg border ${
                          opt.id === q.correctAnswer
                            ? 'bg-emerald-50 border-emerald-400 font-bold text-emerald-950'
                            : opt.id === userAns
                            ? 'bg-rose-50 border-rose-300 text-rose-900'
                            : 'bg-white border-[#E8D5C4] text-[#4A383E]'
                        }`}
                      >
                        <span className="font-bold mr-1">{opt.id}.</span>
                        {opt.text}
                      </div>
                    ))}
                  </div>
                  <div className="p-2.5 rounded-lg bg-white border border-[#D5A3AE]/50 text-[#4A383E]">
                    <span className="font-bold text-[#722F45]">Explanation: </span>
                    {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* VIEW 4: MY APTITUDE HISTORY & PROGRESS TRACKING                   */}
      {/* ================================================================= */}
      {view === 'history' && (
        <div className="space-y-5">
          {isLoadingHistory && attempts.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#6C555C] flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#722F45]" />
              <span>Loading your saved aptitude test history...</span>
            </div>
          ) : attempts.length === 0 ? (
            <div className="p-8 text-center rounded-2xl bg-[#FAF6F0] border border-[#E8D5C4] space-y-3">
              <BookOpen className="w-8 h-8 text-[#722F45] mx-auto" />
              <h3 className="text-sm font-extrabold text-[#722F45]">
                No Saved Aptitude Attempts Yet
              </h3>
              <p className="text-xs text-[#6C555C] max-w-md mx-auto">
                Complete your first simulated company aptitude test to save your score, track progress across attempts, and unlock adaptive non-repeating practice sets.
              </p>
              <button
                type="button"
                onClick={() => setView('setup')}
                className="px-4 py-2 rounded-xl bg-[#722F45] text-white text-xs font-bold cursor-pointer"
              >
                Start Your First Aptitude Test
              </button>
            </div>
          ) : (
            <>
              {/* Student Progress Tracker Card */}
              {progressStats && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE] space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[#722F45]">
                      <Award className="w-5 h-5" />
                      <h3 className="text-sm font-extrabold">
                        Your Aptitude Progress Tracker
                      </h3>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 border ${
                        progressStats.trend === 'improved'
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : progressStats.trend === 'declined'
                          ? 'bg-rose-100 text-rose-800 border-rose-300'
                          : 'bg-white text-[#722F45] border-[#D5A3AE]'
                      }`}
                    >
                      {progressStats.trend === 'improved' && <TrendingUp className="w-3.5 h-3.5" />}
                      {progressStats.trend === 'declined' && <TrendingDown className="w-3.5 h-3.5" />}
                      {(progressStats.trend === 'similar' || progressStats.trend === 'baseline') && (
                        <Minus className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {progressStats.trend === 'improved' &&
                          `Improved +${progressStats.delta}% vs previous`}
                        {progressStats.trend === 'declined' &&
                          `Declined ${progressStats.delta}% vs previous`}
                        {progressStats.trend === 'similar' && 'Performance stayed similar'}
                        {progressStats.trend === 'baseline' && 'Baseline Attempt Recorded'}
                      </span>
                    </span>
                  </div>

                  {/* Summary Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                    <div className="p-3 rounded-xl bg-white border border-[#E8D5C4]">
                      <span className="text-[10px] font-bold uppercase text-[#6C555C] block">
                        Latest Score
                      </span>
                      <span className="text-lg font-extrabold text-[#722F45]">
                        {progressStats.latest.percentage}%
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-white border border-[#E8D5C4]">
                      <span className="text-[10px] font-bold uppercase text-[#6C555C] block">
                        Previous Score
                      </span>
                      <span className="text-lg font-extrabold text-[#2D2226]">
                        {progressStats.previous ? `${progressStats.previous.percentage}%` : '—'}
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-white border border-[#E8D5C4]">
                      <span className="text-[10px] font-bold uppercase text-[#6C555C] block">
                        Average Accuracy
                      </span>
                      <span className="text-lg font-extrabold text-[#722F45]">
                        {progressStats.averagePercentage}%
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-white border border-[#E8D5C4]">
                      <span className="text-[10px] font-bold uppercase text-[#6C555C] block">
                        Best Score
                      </span>
                      <span className="text-lg font-extrabold text-emerald-700">
                        {progressStats.bestPercentage}%
                      </span>
                    </div>
                  </div>

                  {/* Visual Score History Bar Strip (oldest -> newest across up to last 8) */}
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-bold text-[#4A383E]">
                      Recent Score Trend (Oldest &rarr; Latest):
                    </p>
                    <div className="flex items-end gap-2 h-24 p-2.5 rounded-xl bg-white border border-[#E8D5C4] overflow-x-auto">
                      {attempts
                        .slice(0, 8)
                        .reverse()
                        .map((att, idx) => (
                          <div
                            key={att.id}
                            className="flex-1 min-w-[44px] flex flex-col items-center justify-end h-full gap-1"
                            title={`${att.company} - ${att.jobRole}: ${att.percentage}%`}
                          >
                            <span className="text-[10px] font-bold text-[#722F45]">
                              {att.percentage}%
                            </span>
                            <div
                              className="w-full max-w-[32px] rounded-t-md bg-[#722F45] transition-all"
                              style={{ height: `${Math.max(12, att.percentage * 0.6)}px` }}
                            />
                            <span className="text-[9px] text-[#6C555C] truncate max-w-[54px]">
                              #{idx + 1}
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Cumulative Strengths & Weak Areas */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-white border border-[#E8D5C4]">
                      <p className="font-bold text-emerald-800 mb-1.5">Topic Strengths (&ge;70%)</p>
                      {progressStats.strengths.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {progressStats.strengths.map((s) => (
                            <span
                              key={s.topic}
                              className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 font-semibold text-[11px]"
                            >
                              {s.topic} ({s.percentage}%)
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[11px] text-[#6C555C]">
                          Complete more tests to build your topic strengths profile.
                        </p>
                      )}
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-[#E8D5C4]">
                      <p className="font-bold text-rose-800 mb-1.5">Focus Weak Areas (&lt;70%)</p>
                      {progressStats.weaknesses.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {progressStats.weaknesses.map((w) => (
                            <span
                              key={w.topic}
                              className="px-2 py-0.5 rounded-md bg-rose-50 border border-rose-200 text-rose-900 font-semibold text-[11px]"
                            >
                              {w.topic} ({w.percentage}%)
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[11px] text-emerald-800 font-semibold">
                          No weak topics detected across saved attempts!
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Side-by-Side Attempt Comparison */}
                  {attempts.length >= 2 && (
                    <div className="p-3 rounded-xl bg-white border border-[#D5A3AE]/70 space-y-2 text-xs">
                      <p className="font-bold text-[#722F45]">Compare Two Previous Attempts</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <select
                          value={compareFirstId}
                          onChange={(e) => setCompareFirstId(e.target.value)}
                          className="px-2.5 py-1.5 rounded-lg bg-[#FAF6F0] border border-[#D5A3AE] text-xs font-semibold"
                        >
                          {attempts.map((a) => (
                            <option key={a.id} value={a.id}>
                              {new Date(a.completedAt).toLocaleDateString()} &bull; {a.company} ({a.percentage}%)
                            </option>
                          ))}
                        </select>
                        <select
                          value={compareSecondId}
                          onChange={(e) => setCompareSecondId(e.target.value)}
                          className="px-2.5 py-1.5 rounded-lg bg-[#FAF6F0] border border-[#D5A3AE] text-xs font-semibold"
                        >
                          {attempts.map((a) => (
                            <option key={a.id} value={a.id}>
                              {new Date(a.completedAt).toLocaleDateString()} &bull; {a.company} ({a.percentage}%)
                            </option>
                          ))}
                        </select>
                      </div>
                      {(() => {
                        const first = attempts.find((a) => a.id === compareFirstId);
                        const second = attempts.find((a) => a.id === compareSecondId);
                        if (!first || !second) return null;
                        const diff = second.percentage - first.percentage;
                        return (
                          <div className="p-2.5 rounded-lg bg-[#FAF6F0] flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <span>
                              <strong>{first.company}</strong> ({first.percentage}%, {first.correctCount}/{first.totalQuestions}) &rarr;{' '}
                              <strong>{second.company}</strong> ({second.percentage}%, {second.correctCount}/{second.totalQuestions})
                            </span>
                            <span
                              className={`font-extrabold ${
                                diff > 0
                                  ? 'text-emerald-700'
                                  : diff < 0
                                  ? 'text-rose-700'
                                  : 'text-[#722F45]'
                              }`}
                            >
                              {diff > 0 ? `+${diff}% Improvement` : diff < 0 ? `${diff}% Change` : 'Same Score (0%)'}
                            </span>
                          </div>
                        );
                      })()}
                    </div>
                  )}
                </div>
              )}

              {/* Previous Results List */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#722F45]">
                  Previous Aptitude Results ({attempts.length})
                </h3>
                {attempts.map((att) => (
                  <div
                    key={att.id}
                    className="p-4 rounded-xl bg-[#FAF6F0] border border-[#E8D5C4] hover:border-[#722F45] transition-all flex flex-col md:flex-row md:items-center justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold">
                        <span className="text-[#722F45] uppercase">{att.testTypeLabel}</span>
                        <span className="text-[#D5A3AE]">&bull;</span>
                        <span className="text-[#6C555C]">
                          {new Date(att.completedAt).toLocaleString()}
                        </span>
                      </div>
                      <h4 className="text-sm font-extrabold text-[#2D2226] truncate">
                        {att.company} &mdash; {att.jobRole}
                      </h4>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#4A383E]">
                        <span>
                          Score: <strong>{att.correctCount}/{att.totalQuestions}</strong> ({att.percentage}%)
                        </span>
                        {att.weakTopics.length > 0 && (
                          <span className="text-rose-800 font-semibold">
                            Weak: {att.weakTopics.join(', ')}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveReviewAttempt(att);
                          setView('results');
                        }}
                        className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#FAF4EE] border border-[#D5A3AE] text-xs font-bold text-[#722F45] flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Open &amp; Review</span>
                      </button>
                      <button
                        type="button"
                        disabled={isGenerating}
                        onClick={() => handleLaunchFromHistoryAttempt(att)}
                        className="px-3 py-1.5 rounded-lg bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Retake (New Questions)</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
