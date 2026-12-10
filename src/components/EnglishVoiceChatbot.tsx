import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Mic,
  MicOff,
  PhoneCall,
  PhoneOff,
  Volume2,
  Sparkles,
  BookOpen,
  MessageCircle,
  CheckCircle2,
  Briefcase,
  AlertCircle,
  Send,
  Trash2,
  Loader2,
  Radio,
  Search,
  Building2,
  Coins,
  TrendingUp,
  HeartPulse,
  Globe,
  Newspaper,
  BrainCircuit,
  Info,
  HelpCircle,
  X,
  Check,
  ChevronDown,
  Code,
  Database,
  Plus,
  FileText,
  Award,
  Layers,
  GraduationCap,
  Target,
  Upload,
  KeyRound,
  VolumeX,
  RefreshCw,
} from 'lucide-react';
import { StudentProfile } from '../types';
import {
  VOICE_TOPIC_CATEGORIES,
  COMPANIES_LIST,
  JOB_ROLE_OPTIONS,
  JOB_ROLE_CATEGORIES,
  DEGREE_OPTIONS,
  TECHNICAL_SKILL_CATEGORIES,
  ALL_PRESET_SKILLS,
  generateSampleMockQuestions,
  generateSkillMockQuestions,
  CompanyInfo,
} from '../data/voiceCoachTopics';
import {
  SPOKEN_CONVERSATION_SCENARIOS,
  GRAMMAR_FOCUS_TRACKS,
  VOCABULARY_DAILY_SETS,
  getDailyVocabularySet,
} from '../data/englishCoachingData';
import { AptitudePrepModule } from './AptitudePrepModule';
import { storageService } from '../services/storageService';
import { ByokSetupPrompt } from './ByokSetupPrompt';
import { extractAiErrorInfo, messageIndicatesApiSetup } from '../utils/byokUi';

type PracticeMode = 'conversation' | 'grammar' | 'vocabulary' | 'interview';
type ProficiencyLevel = 'beginner' | 'intermediate' | 'advanced';
type VoiceName = 'Zephyr' | 'Puck' | 'Kore' | 'Charon' | 'Fenrir';
type SessionStatus = 'idle' | 'connecting' | 'listening' | 'speaking' | 'error';
type InterviewTrack = 'skills' | 'company' | 'aptitude';
type InterviewType = 'Technical Mock Interview' | 'HR Mock Interview' | 'Mixed Technical + HR Interview';

interface TranscriptEntry {
  id: string;
  speaker: 'user' | 'coach';
  text: string;
  timestamp: number;
  isFinal: boolean;
}

interface EnglishVoiceChatbotProps {
  profile: StudentProfile | null;
  onOpenApiSettings?: () => void;
}

const PRACTICE_MODES: Array<{
  id: PracticeMode;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'conversation',
    title: 'Spoken Conversation',
    subtitle: 'Natural back-and-forth speaking fluency',
    icon: MessageCircle,
  },
  {
    id: 'grammar',
    title: 'Grammar Correction',
    subtitle: 'Gentle live fixes for tenses & phrasing',
    icon: CheckCircle2,
  },
  {
    id: 'vocabulary',
    title: 'Vocabulary Builder',
    subtitle: 'Learn & practise expressive new words',
    icon: BookOpen,
  },
  {
    id: 'interview',
    title: 'Interview & Viva',
    subtitle: 'Clear, confident academic & career answers',
    icon: Briefcase,
  },
];

const VOICES: Array<{ id: VoiceName; label: string; tone: string }> = [
  { id: 'Zephyr', label: 'Zephyr', tone: 'Warm & Clear' },
  { id: 'Puck', label: 'Puck', tone: 'Upbeat & Friendly' },
  { id: 'Kore', label: 'Kore', tone: 'Calm & Steady' },
  { id: 'Charon', label: 'Charon', tone: 'Measured & Clear' },
  { id: 'Fenrir', label: 'Fenrir', tone: 'Deep & Confident' },
];

const QUICK_NUDGES = [
  {
    label: 'End-of-Interview Feedback Report',
    prompt: 'Please provide my complete spoken interview feedback report: 1) Questions asked, 2) Summary of my answers, 3) Strengths, 4) Areas to improve, 5) Technical concepts to revise in my selected skills, 6) English and communication feedback, and 7) Suggested next practice steps.',
  },
  {
    label: 'Ask technical follow-up question',
    prompt: 'Please ask me an insightful technical follow-up question on my selected skills to test my practical understanding.',
  },
  {
    label: 'Ask CV / Resume question',
    prompt: 'Please ask me a realistic interview question directly about my uploaded CV/resume, projects, work experience, or listed skills.',
  },
  {
    label: 'Correct my sentence',
    prompt: 'Please check my last sentence for any grammar or pronunciation mistakes and show me a more natural, professional way to phrase it.',
  },
  {
    label: 'Give me a hint',
    prompt: 'Could you give me a gentle technical hint or scenario clue without giving away the full answer immediately?',
  },
  {
    label: 'Teach me technical vocabulary',
    prompt: 'Please teach me one useful industry-standard technical vocabulary word or concept related to this skill and explain how to use it.',
  },
  {
    label: 'Explain in simple terms',
    prompt: 'Could you please explain that technical concept in simpler English with a clear everyday analogy?',
  },
];

const ENGLISH_MODE_NUDGES: Record<
  'conversation' | 'grammar' | 'vocabulary',
  Array<{ label: string; prompt: string }>
> = {
  conversation: [
    {
      label: 'Ask me a daily-life question',
      prompt: 'Please ask me a friendly everyday conversation question for my level and wait for my spoken or typed answer.',
    },
    {
      label: 'Check my fluency & phrasing',
      prompt: 'Please check my last answer for any spoken English mistakes and give short feedback on fluency and sentence formation.',
    },
    {
      label: 'Roleplay a real-life situation',
      prompt: 'Let us do a short 2-turn real-life roleplay on this scenario. Start with your line first!',
    },
    {
      label: 'Suggest a simpler way to say it',
      prompt: 'How can I express my last answer in clearer, more natural everyday English?',
    },
  ],
  grammar: [
    {
      label: 'Fix my sentence & explain simply',
      prompt: 'Please correct the grammar and sentence formation of my last message and explain the rule in simple English.',
    },
    {
      label: 'Practise Past / Present / Future tenses',
      prompt: 'Please give me a short 1-sentence tense exercise and ask me to reply in past, present, or future tense.',
    },
    {
      label: 'Teach 2 daily-use sentences',
      prompt: 'Please share 2 useful daily-use English sentences with simple meaning and ask me to make one similar sentence.',
    },
    {
      label: 'Start a practical conversation',
      prompt: 'Let us practise grammar inside a short practical conversation. Ask me a simple question to answer.',
    },
  ],
  vocabulary: [
    {
      label: 'Review all 5 words today',
      prompt: 'Please briefly walk me through today’s 5 vocabulary words with simple meanings and everyday examples.',
    },
    {
      label: 'Give me a sentence exercise',
      prompt: 'Pick one of today’s vocabulary words and ask me to write or speak a real-life sentence using it.',
    },
    {
      label: 'Share synonyms & antonyms',
      prompt: 'Please quiz me on one synonym and one antonym from today’s 5 words with simple examples.',
    },
    {
      label: 'Give me a vocabulary quiz question',
      prompt: 'Ask me a short multiple-choice or fill-in-the-blank vocabulary quiz question from today’s 5 words.',
    },
  ],
};

// Downsample Float32 audio buffer from browser sample rate to 16kHz PCM16 base64
function encodeFloat32ToPcm16Base64(input: Float32Array, sourceSampleRate: number): string {
  const targetSampleRate = 16000;
  let samples = input;

  if (sourceSampleRate !== targetSampleRate && sourceSampleRate > 0) {
    const ratio = sourceSampleRate / targetSampleRate;
    const outputLength = Math.max(1, Math.floor(input.length / ratio));
    const resampled = new Float32Array(outputLength);
    for (let i = 0; i < outputLength; i++) {
      const pos = i * ratio;
      const index = Math.floor(pos);
      const frac = pos - index;
      const s0 = input[index] ?? 0;
      const s1 = input[Math.min(index + 1, input.length - 1)] ?? s0;
      resampled[i] = s0 + (s1 - s0) * frac;
    }
    samples = resampled;
  }

  const buffer = new ArrayBuffer(samples.length * 2);
  const view = new DataView(buffer);
  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(i * 2, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
  }

  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

// Decode base64 24kHz PCM16 little-endian audio into Float32Array
function decodePcm16Base64ToFloat32(base64: string): Float32Array {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const view = new DataView(bytes.buffer);
  const sampleCount = Math.floor(bytes.byteLength / 2);
  const float32 = new Float32Array(sampleCount);
  for (let i = 0; i < sampleCount; i++) {
    const int16 = view.getInt16(i * 2, true);
    float32[i] = int16 / 0x8000;
  }
  return float32;
}

export const EnglishVoiceChatbot: React.FC<EnglishVoiceChatbotProps> = ({ profile, onOpenApiSettings }) => {
  // Configuration state
  const [mode, setMode] = useState<PracticeMode>('interview');
  const [level, setLevel] = useState<ProficiencyLevel>('intermediate');
  const [voiceName, setVoiceName] = useState<VoiceName>('Zephyr');
  const [topic, setTopic] = useState<string>('Technical Mock Interview on Excel, SQL, Python');

  // Category state
  const [selectedCategory, setSelectedCategory] = useState<string>('interview');

  // Technical Mock Interview State
  const [interviewTrack, setInterviewTrack] = useState<InterviewTrack>('skills');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [customSkillInput, setCustomSkillInput] = useState<string>('');
  const [skillCategoryFilter, setSkillCategoryFilter] = useState<string>('all');
  const [skillSearchQuery, setSkillSearchQuery] = useState<string>('');
  const [interviewType, setInterviewType] = useState<InterviewType>('Technical Mock Interview');
  const [showSkillQuestionsPreview, setShowSkillQuestionsPreview] = useState<boolean>(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState<boolean>(false);

  const activeStudentId = storageService.getOrCreateStudentId(profile);

  // CV / Resume state (student-scoped via storageService)
  const [cvFileName, setCvFileName] = useState<string>(() => {
    return storageService.getCvProfileData(activeStudentId).cvFileName;
  });
  const [cvSkills, setCvSkills] = useState<string[]>(() => {
    return storageService.getCvProfileData(activeStudentId).cvSkills;
  });
  const [isExtractingCv, setIsExtractingCv] = useState<boolean>(false);
  const [cvExtractStatus, setCvExtractStatus] = useState<string | null>(null);
  const [cvExtractError, setCvExtractError] = useState<string | null>(null);
  const cvInputRef = useRef<HTMLInputElement | null>(null);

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
        setCvSkills(newSkills);
        setSelectedSkills((prev) => Array.from(new Set([...prev, ...newSkills])).slice(0, 24));
      }

      storageService.saveCvProfileData(file.name, newSkills, activeStudentId);

      if (newSkills.length === 0) {
        setCvExtractError(
          'No clear job skills were detected in that file. Try uploading a text-based PDF/DOCX/TXT or select skills below.'
        );
      } else {
        setCvExtractStatus(
          `Successfully loaded CV "${file.name}" and extracted ${newSkills.length} skill(s) for your interview.`
        );
      }
    } catch (err: any) {
      setCvExtractError(
        err?.message || 'Unable to parse CV. Please try a PDF, DOCX, TXT file, or select skills manually.'
      );
    } finally {
      setIsExtractingCv(false);
      if (cvInputRef.current) {
        cvInputRef.current.value = '';
      }
    }
  };

  // Synchronize CV data from student-scoped storage, profile, or other sections
  useEffect(() => {
    const syncCv = () => {
      try {
        const profileAny = profile as any;
        const storedCv = storageService.getCvProfileData(activeStudentId);
        const storedName =
          profileAny?.cvFileName ||
          profileAny?.resumeFileName ||
          profileAny?.cvName ||
          storedCv.cvFileName ||
          '';
        let parsedSkills: string[] = [];
        if (Array.isArray(profileAny?.cvSkills) && profileAny.cvSkills.length > 0) {
          parsedSkills = profileAny.cvSkills;
        } else if (Array.isArray(storedCv.cvSkills)) {
          parsedSkills = storedCv.cvSkills;
        }

        setCvFileName(storedName);
        setCvSkills(parsedSkills);
        if (Array.isArray(parsedSkills) && parsedSkills.length > 0) {
          setSelectedSkills((prev) => (prev.length === 0 ? parsedSkills.slice(0, 10) : prev));
        }
      } catch {}
    };

    syncCv();
    window.addEventListener('storage', syncCv);
    return () => window.removeEventListener('storage', syncCv);
  }, [profile, activeStudentId, selectedCategory, mode]);

  // Company interview specific state (IT & Non-IT / Commerce / Operations / HR / Support)
  const [companySearch, setCompanySearch] = useState<string>('');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [selectedCompany, setSelectedCompany] = useState<CompanyInfo | null>(null);
  const [customCompanyName, setCustomCompanyName] = useState<string>('');
  const [roleCategoryFilter, setRoleCategoryFilter] = useState<string>('all');
  const [roleSearchQuery, setRoleSearchQuery] = useState<string>('');
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [customRole, setCustomRole] = useState<string>('');
  const [selectedDegree, setSelectedDegree] = useState<string>('');
  const [customDegree, setCustomDegree] = useState<string>('');
  const [experienceLevel, setExperienceLevel] = useState<'fresher' | 'experienced'>('fresher');
  const [companySkills, setCompanySkills] = useState<string[]>([]);
  const [companyCustomSkillInput, setCompanyCustomSkillInput] = useState<string>('');
  const [showCompanyQuestionsPreview, setShowCompanyQuestionsPreview] = useState<boolean>(false);

  // Live session state
  const [status, setStatus] = useState<SessionStatus>('idle');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [micLevel, setMicLevel] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [transcripts, setTranscripts] = useState<TranscriptEntry[]>([]);
  const [textInput, setTextInput] = useState<string>('');

  // Dedicated Spoken Conversation, Grammar Correction & Vocabulary Builder state
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    SPOKEN_CONVERSATION_SCENARIOS[0].id
  );
  const [selectedGrammarTrackId, setSelectedGrammarTrackId] = useState<string>(
    GRAMMAR_FOCUS_TRACKS[0].id
  );
  const [grammarSentenceDraft, setGrammarSentenceDraft] = useState<string>('');
  const [vocabSetOffset, setVocabSetOffset] = useState<number>(0);
  const [selectedVocabIndex, setSelectedVocabIndex] = useState<number>(0);
  const [vocabTab, setVocabTab] = useState<'learn' | 'quiz'>('learn');
  const [vocabSentenceDraft, setVocabSentenceDraft] = useState<string>('');
  const [vocabQuizAnswers, setVocabQuizAnswers] = useState<Record<string, number>>({});
  const [isTurnLoading, setIsTurnLoading] = useState<boolean>(false);
  const [autoSpeakCoach, setAutoSpeakCoach] = useState<boolean>(true);
  const [isSpeechInputListening, setIsSpeechInputListening] = useState<boolean>(false);
  const [speechInputTarget, setSpeechInputTarget] = useState<'composer' | 'grammar' | 'vocabulary' | null>(null);

  const activeSpokenScenario = useMemo(
    () =>
      SPOKEN_CONVERSATION_SCENARIOS.find((s) => s.id === selectedScenarioId) ||
      SPOKEN_CONVERSATION_SCENARIOS[0],
    [selectedScenarioId]
  );

  const activeGrammarTrack = useMemo(
    () =>
      GRAMMAR_FOCUS_TRACKS.find((t) => t.id === selectedGrammarTrackId) ||
      GRAMMAR_FOCUS_TRACKS[0],
    [selectedGrammarTrackId]
  );

  const activeVocabSet = useMemo(() => getDailyVocabularySet(vocabSetOffset), [vocabSetOffset]);
  const activeVocabWord = activeVocabSet.words[selectedVocabIndex] || activeVocabSet.words[0];

  // Refs
  const wsRef = useRef<WebSocket | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const activePlaybackNodesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const nextStartTimeRef = useRef<number>(0);
  const isMutedRef = useRef<boolean>(false);
  const statusRef = useRef<SessionStatus>('idle');
  const lastLevelUpdateRef = useRef<number>(0);
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);
  const speechRecognitionRef = useRef<any>(null);

  const stopSpeechOutput = () => {
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {}
  };

  const speakEnglishText = (text: string) => {
    const clean = text.replace(/[*_`#]/g, '').trim();
    if (!clean || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(clean);
      utterance.lang = 'en-IN';
      utterance.rate = level === 'beginner' ? 0.92 : 1.0;
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => /en-IN|en-GB|en-US/i.test(v.lang)) ||
        voices.find((v) => v.lang.startsWith('en'));
      if (preferred) utterance.voice = preferred;
      window.speechSynthesis.speak(utterance);
    } catch {}
  };

  const stopSpeechRecognition = () => {
    if (speechRecognitionRef.current) {
      try {
        speechRecognitionRef.current.stop();
      } catch {}
      speechRecognitionRef.current = null;
    }
    setIsSpeechInputListening(false);
    setSpeechInputTarget(null);
  };

  useEffect(() => {
    return () => {
      stopSpeechOutput();
      stopSpeechRecognition();
    };
  }, []);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcripts]);

  // Filtered companies based on search and industry
  const filteredCompanies = useMemo(() => {
    return COMPANIES_LIST.filter((comp) => {
      const matchesIndustry = selectedIndustry === 'all' || comp.industry === selectedIndustry;
      const query = companySearch.trim().toLowerCase();
      const matchesQuery =
        !query ||
        comp.name.toLowerCase().includes(query) ||
        comp.industryLabel.toLowerCase().includes(query) ||
        comp.popularRoles.some((r) => r.toLowerCase().includes(query));
      return matchesIndustry && matchesQuery;
    });
  }, [companySearch, selectedIndustry]);

  // Current active company, role & degree
  const effectiveCompanyName = customCompanyName.trim() || selectedCompany?.name || '';
  const effectiveRole = customRole.trim() || selectedRole || '';
  const effectiveDegree =
    selectedDegree === 'Other' ? customDegree.trim() || 'Graduate Degree' : selectedDegree || '';

  // Filtered job roles based on category & search
  const filteredJobRoles = useMemo(() => {
    const q = roleSearchQuery.trim().toLowerCase();
    return JOB_ROLE_OPTIONS.filter((role) => {
      const matchesCat = roleCategoryFilter === 'all' || role.category === roleCategoryFilter;
      const matchesSearch =
        !q ||
        role.title.toLowerCase().includes(q) ||
        role.categoryLabel.toLowerCase().includes(q) ||
        role.commonInterviewTopics.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [roleCategoryFilter, roleSearchQuery]);

  const selectedRoleOption = useMemo(() => {
    return JOB_ROLE_OPTIONS.find((r) => r.title === selectedRole) || null;
  }, [selectedRole]);

  // Filtered skills based on category filter and search
  const filteredSkillCategories = useMemo(() => {
    return TECHNICAL_SKILL_CATEGORIES.map((cat) => {
      const isCatMatch = skillCategoryFilter === 'all' || cat.id === skillCategoryFilter;
      if (!isCatMatch) return null;

      const q = skillSearchQuery.trim().toLowerCase();
      const matchedSkills = cat.skills.filter((s) => !q || s.toLowerCase().includes(q));

      if (matchedSkills.length === 0) return null;
      return {
        ...cat,
        skills: matchedSkills,
      };
    }).filter(Boolean) as typeof TECHNICAL_SKILL_CATEGORIES;
  }, [skillCategoryFilter, skillSearchQuery]);

  // Preview mock questions for selected technical skills
  const skillMockQuestionsPreview = useMemo(() => {
    return generateSkillMockQuestions(selectedSkills, level);
  }, [selectedSkills, level]);

  // Preview mock questions for selected company, role, degree & skills
  const companyMockQuestionsPreview = useMemo(() => {
    return generateSampleMockQuestions(
      effectiveCompanyName,
      effectiveRole,
      experienceLevel === 'experienced',
      effectiveDegree,
      companySkills
    );
  }, [effectiveCompanyName, effectiveRole, experienceLevel, effectiveDegree, companySkills]);

  // Category Icon Resolver
  const renderCategoryIcon = (id: string, className = 'w-4 h-4') => {
    switch (id) {
      case 'finance':
        return <Coins className={className} />;
      case 'commerce':
        return <TrendingUp className={className} />;
      case 'medical':
        return <HeartPulse className={className} />;
      case 'general_knowledge':
        return <Globe className={className} />;
      case 'current_affairs':
        return <Newspaper className={className} />;
      case 'ai_ml':
        return <BrainCircuit className={className} />;
      case 'interview':
        return <Briefcase className={className} />;
      case 'aptitude':
        return <Target className={className} />;
      default:
        return <Sparkles className={className} />;
    }
  };

  const toggleSkillSelection = (skillName: string) => {
    if (isSessionActive) return;
    setSelectedSkills((prev) => {
      const exists = prev.includes(skillName);
      const next = exists ? prev.filter((s) => s !== skillName) : [...prev, skillName];
      if (next.length > 0) {
        setTopic(`Technical Mock Interview on ${next.slice(0, 3).join(', ')}`);
      }
      return next;
    });
  };

  const handleAddCustomSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = customSkillInput.trim();
    if (!clean) return;
    if (!selectedSkills.includes(clean)) {
      setSelectedSkills((prev) => [...prev, clean]);
      setTopic(`Technical Mock Interview on ${clean}`);
    }
    setCustomSkillInput('');
  };

  const toggleCompanySkill = (skillName: string) => {
    if (isSessionActive) return;
    setCompanySkills((prev) =>
      prev.includes(skillName) ? prev.filter((s) => s !== skillName) : [...prev, skillName]
    );
  };

  const handleAddCompanyCustomSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = companyCustomSkillInput.trim();
    if (!clean) return;
    if (!companySkills.includes(clean)) {
      setCompanySkills((prev) => [...prev, clean]);
    }
    setCompanyCustomSkillInput('');
  };

  const stopAllPlayback = () => {
    for (const node of activePlaybackNodesRef.current) {
      try {
        node.stop();
        node.disconnect();
      } catch (_) {}
    }
    activePlaybackNodesRef.current.clear();
    if (outputAudioCtxRef.current) {
      nextStartTimeRef.current = outputAudioCtxRef.current.currentTime;
    } else {
      nextStartTimeRef.current = 0;
    }
  };

  const teardownSession = (nextStatus: SessionStatus = 'idle') => {
    stopAllPlayback();

    if (processorRef.current) {
      try {
        processorRef.current.onaudioprocess = null;
        processorRef.current.disconnect();
      } catch (_) {}
      processorRef.current = null;
    }

    if (sourceNodeRef.current) {
      try {
        sourceNodeRef.current.disconnect();
      } catch (_) {}
      sourceNodeRef.current = null;
    }

    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }

    if (inputAudioCtxRef.current) {
      try {
        inputAudioCtxRef.current.close();
      } catch (_) {}
      inputAudioCtxRef.current = null;
    }

    if (outputAudioCtxRef.current) {
      try {
        outputAudioCtxRef.current.close();
      } catch (_) {}
      outputAudioCtxRef.current = null;
    }

    if (wsRef.current) {
      const socket = wsRef.current;
      wsRef.current = null;
      if (socket.readyState === WebSocket.OPEN) {
        try {
          socket.send(JSON.stringify({ type: 'stop' }));
        } catch (_) {}
      }
      try {
        socket.close();
      } catch (_) {}
    }

    setMicLevel(0);
    setStatus(nextStatus);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      teardownSession('idle');
    };
  }, []);

  const appendTranscriptChunk = (speaker: 'user' | 'coach', chunk: string) => {
    if (!chunk) return;
    setTranscripts((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.speaker === speaker && !last.isFinal) {
        const updated = [...prev];
        updated[updated.length - 1] = {
          ...last,
          text: `${last.text}${chunk}`,
        };
        return updated;
      }
      return [
        ...prev.map((entry) =>
          entry.speaker !== speaker && !entry.isFinal ? { ...entry, isFinal: true } : entry
        ),
        {
          id: `${speaker}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          speaker,
          text: chunk,
          timestamp: Date.now(),
          isFinal: false,
        },
      ];
    });
  };

  const finalizeActiveTurns = () => {
    setTranscripts((prev) =>
      prev.map((entry) => (entry.isFinal ? entry : { ...entry, isFinal: true }))
    );
  };

  const playAudioChunk = (base64Pcm: string) => {
    const outputCtx = outputAudioCtxRef.current;
    if (!outputCtx) return;

    if (outputCtx.state === 'suspended') {
      outputCtx.resume().catch(() => {});
    }

    const float32 = decodePcm16Base64ToFloat32(base64Pcm);
    if (float32.length === 0) return;

    const buffer = outputCtx.createBuffer(1, float32.length, 24000);
    buffer.getChannelData(0).set(float32);

    const source = outputCtx.createBufferSource();
    source.buffer = buffer;
    source.connect(outputCtx.destination);

    const now = outputCtx.currentTime;
    const startAt = Math.max(now + 0.02, nextStartTimeRef.current);
    nextStartTimeRef.current = startAt + buffer.duration;

    activePlaybackNodesRef.current.add(source);
    setStatus('speaking');

    source.onended = () => {
      activePlaybackNodesRef.current.delete(source);
      if (
        activePlaybackNodesRef.current.size === 0 &&
        statusRef.current === 'speaking' &&
        wsRef.current?.readyState === WebSocket.OPEN
      ) {
        setStatus('listening');
      }
    };

    source.start(startAt);
  };

  const handleStartSession = async () => {
    if (status === 'connecting' || status === 'listening' || status === 'speaking') return;

    // Validate technical skill selection
    const isInterview = selectedCategory === 'interview' || mode === 'interview';
    if (isInterview && interviewTrack === 'skills' && selectedSkills.length === 0) {
      setErrorMessage('Please select at least one technical skill or tool for your mock interview.');
      return;
    }

    setErrorMessage(null);
    setStatus('connecting');
    setIsMuted(false);
    isMutedRef.current = false;

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Microphone access is not supported in this browser.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      mediaStreamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const inputCtx = new AudioCtx({ sampleRate: 16000 });
      const outputCtx = new AudioCtx({ sampleRate: 24000 });
      inputAudioCtxRef.current = inputCtx;
      outputAudioCtxRef.current = outputCtx;
      nextStartTimeRef.current = outputCtx.currentTime;

      await inputCtx.resume();
      await outputCtx.resume();

      const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const ws = new WebSocket(`${wsProtocol}//${window.location.host}/api/live-voice`);
      wsRef.current = ws;

      const skillsToSend = isInterview
        ? interviewTrack === 'skills'
          ? selectedSkills
          : companySkills
        : [];

      ws.onopen = () => {
        ws.send(
          JSON.stringify({
            type: 'start',
            mode: isInterview ? 'interview' : mode,
            level,
            voiceName,
            topic: isInterview
              ? interviewTrack === 'skills'
                ? `Technical Mock Interview on [${selectedSkills.join(', ')}] (${level.toUpperCase()})${cvFileName ? ` [CV attached: ${cvFileName}]` : ''}`
                : `${effectiveCompanyName} - ${effectiveRole} (${effectiveDegree}, ${experienceLevel.toUpperCase()})${cvFileName ? ` [CV attached: ${cvFileName}]` : ''}`
              : topic.trim(),
            studentName: storageService.isMinorProfile(profile) ? '' : (profile?.name || ''),
            category: selectedCategory,
            company: isInterview && interviewTrack === 'company' ? effectiveCompanyName : undefined,
            jobRole:
              isInterview
                ? interviewTrack === 'company'
                  ? effectiveRole
                  : selectedSkills.length > 0
                  ? `${selectedSkills[0]} Candidate`
                  : undefined
                : undefined,
            degree: isInterview && interviewTrack === 'company' ? effectiveDegree : undefined,
            experienceLevel: isInterview ? experienceLevel : undefined,
            interviewType: isInterview ? interviewType : undefined,
            selectedSkills: skillsToSend,
            cvFileName: isInterview && cvFileName ? cvFileName : undefined,
            cvSkills: isInterview && cvSkills && cvSkills.length > 0 ? cvSkills : undefined,
            activeWords:
              !isInterview && mode === 'vocabulary'
                ? activeVocabSet.words.map((w) => w.word)
                : undefined,
          })
        );
      };

      ws.onmessage = (event) => {
        let msg: any;
        try {
          msg = JSON.parse(event.data);
        } catch {
          return;
        }

        if (msg.type === 'ready') {
          setStatus('listening');

          const source = inputCtx.createMediaStreamSource(stream);
          const processor = inputCtx.createScriptProcessor(4096, 1, 1);
          const silentGain = inputCtx.createGain();
          silentGain.gain.value = 0;

          source.connect(processor);
          processor.connect(silentGain);
          silentGain.connect(inputCtx.destination);

          sourceNodeRef.current = source;
          processorRef.current = processor;

          processor.onaudioprocess = (audioEvent) => {
            if (isMutedRef.current || ws.readyState !== WebSocket.OPEN) {
              setMicLevel(0);
              return;
            }
            const channelData = audioEvent.inputBuffer.getChannelData(0);

            const nowMs = performance.now();
            if (nowMs - lastLevelUpdateRef.current > 65) {
              let sumSq = 0;
              for (let i = 0; i < channelData.length; i += 4) {
                sumSq += channelData[i] * channelData[i];
              }
              const rms = Math.sqrt(sumSq / Math.max(1, channelData.length / 4));
              setMicLevel(Math.min(100, Math.round(rms * 420)));
              lastLevelUpdateRef.current = nowMs;
            }

            const base64Audio = encodeFloat32ToPcm16Base64(channelData, inputCtx.sampleRate);
            ws.send(JSON.stringify({ type: 'audio', data: base64Audio }));
          };
          return;
        }

        if (msg.type === 'audio' && typeof msg.data === 'string') {
          playAudioChunk(msg.data);
          return;
        }

        if (msg.type === 'inputTranscript' && typeof msg.text === 'string') {
          appendTranscriptChunk('user', msg.text);
          return;
        }

        if (msg.type === 'outputTranscript' && typeof msg.text === 'string') {
          appendTranscriptChunk('coach', msg.text);
          return;
        }

        if (msg.type === 'interrupted') {
          stopAllPlayback();
          finalizeActiveTurns();
          setStatus('listening');
          return;
        }

        if (msg.type === 'turnComplete') {
          finalizeActiveTurns();
          return;
        }

        if (msg.type === 'error') {
          setErrorMessage(msg.error || 'Voice session encountered an error.');
          teardownSession('error');
          return;
        }

        if (msg.type === 'closed') {
          finalizeActiveTurns();
          if (statusRef.current !== 'error') {
            teardownSession('idle');
          }
        }
      };

      ws.onerror = () => {
        setErrorMessage('Unable to connect to the live voice server. Please try again.');
        teardownSession('error');
      };

      ws.onclose = () => {
        if (wsRef.current === ws) {
          finalizeActiveTurns();
          if (statusRef.current !== 'error' && statusRef.current !== 'idle') {
            teardownSession('idle');
          }
        }
      };
    } catch (err: any) {
      const msg =
        err?.name === 'NotAllowedError'
          ? 'Microphone access was denied. Please allow microphone permission in your browser and try again.'
          : err?.message || 'Could not start voice session.';
      setErrorMessage(msg);
      teardownSession('error');
    }
  };

  const handleStopSession = () => {
    finalizeActiveTurns();
    teardownSession('idle');
  };

  const isSessionActive = status === 'connecting' || status === 'listening' || status === 'speaking';
  const activeCategoryObj = VOICE_TOPIC_CATEGORIES.find((c) => c.id === selectedCategory);
  const isInterviewActive = selectedCategory === 'interview' || mode === 'interview';
  const isEnglishCoachingFocus =
    !isInterviewActive &&
    !activeCategoryObj &&
    (mode === 'conversation' || mode === 'grammar' || mode === 'vocabulary');

  const sendEnglishCoachingTurn = async (
    rawUserText: string,
    action: 'chat' | 'check_sentence' | 'vocab_usage' | 'vocab_quiz' | 'start_session' = 'chat',
    options?: {
      targetWord?: string;
      topicOverride?: string;
      displayUserText?: string;
    }
  ) => {
    if (isTurnLoading) return;
    const cleanText = rawUserText.trim();
    if (!cleanText && action !== 'start_session' && action !== 'vocab_quiz') return;

    // If a Gemini Live WebSocket call is already open, forward directly over WebSocket
    if (wsRef.current?.readyState === WebSocket.OPEN && cleanText) {
      wsRef.current.send(JSON.stringify({ type: 'text', text: cleanText }));
      setTranscripts((prev) => [
        ...prev.map((e) => (e.isFinal ? e : { ...e, isFinal: true })),
        {
          id: `user-txt-${Date.now()}`,
          speaker: 'user',
          text: options?.displayUserText || cleanText,
          timestamp: Date.now(),
          isFinal: true,
        },
      ]);
      return;
    }

    setErrorMessage(null);
    setIsTurnLoading(true);

    const visibleUserText = (options?.displayUserText || cleanText).trim();
    const historySnapshot = transcripts
      .filter((t) => t.text.trim().length > 0)
      .slice(-16)
      .map((t) => ({
        role: t.speaker === 'coach' ? ('assistant' as const) : ('user' as const),
        content: t.text,
      }));

    if (visibleUserText && action !== 'start_session') {
      setTranscripts((prev) => [
        ...prev.map((e) => (e.isFinal ? e : { ...e, isFinal: true })),
        {
          id: `user-turn-${Date.now()}`,
          speaker: 'user',
          text: visibleUserText,
          timestamp: Date.now(),
          isFinal: true,
        },
      ]);
    }

    const effectiveTopic =
      options?.topicOverride ||
      topic.trim() ||
      (mode === 'conversation'
        ? activeSpokenScenario.title
        : mode === 'grammar'
        ? activeGrammarTrack.title
        : `Daily Vocabulary Set ${activeVocabSet.setNumber}: ${activeVocabSet.theme}`);

    try {
      const response = await fetch('/api/english-coach/turn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          mode: mode === 'grammar' || mode === 'vocabulary' ? mode : 'conversation',
          level,
          topic: effectiveTopic,
          category: selectedCategory,
          action,
          targetWord: options?.targetWord || (mode === 'vocabulary' ? activeVocabWord.word : undefined),
          activeWords: mode === 'vocabulary' ? activeVocabSet.words.map((w) => w.word) : undefined,
          studentName: storageService.isMinorProfile(profile) ? '' : profile?.name || '',
          messages: historySnapshot,
          userText: cleanText,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const parsed = extractAiErrorInfo(
          response.status,
          data,
          'Unable to reach your AI provider for English coaching right now.'
        );
        setErrorMessage(parsed.message);
        return;
      }

      const replyText = typeof data?.reply === 'string' ? data.reply.trim() : '';
      if (!replyText) {
        setErrorMessage('The AI coach returned an empty reply. Please try again.');
        return;
      }

      setTranscripts((prev) => [
        ...prev,
        {
          id: `coach-turn-${Date.now()}`,
          speaker: 'coach',
          text: replyText,
          timestamp: Date.now(),
          isFinal: true,
        },
      ]);

      if (autoSpeakCoach) {
        speakEnglishText(replyText);
      }
    } catch {
      setErrorMessage('Network error while contacting the English coach. Please try again.');
    } finally {
      setIsTurnLoading(false);
    }
  };

  const toggleVoiceSpeechInput = (target: 'composer' | 'grammar' | 'vocabulary') => {
    if (isSpeechInputListening && speechInputTarget === target) {
      stopSpeechRecognition();
      return;
    }

    stopSpeechRecognition();

    const SpeechRec =
      typeof window !== 'undefined'
        ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
        : null;

    if (!SpeechRec) {
      setErrorMessage(
        'Browser speech-to-text is not supported in this browser. You can still type below or use Start Live Voice Call with your Gemini key.'
      );
      return;
    }

    try {
      setErrorMessage(null);
      const recognition = new SpeechRec();
      recognition.lang = 'en-IN';
      recognition.interimResults = true;
      recognition.continuous = false;

      recognition.onstart = () => {
        setIsSpeechInputListening(true);
        setSpeechInputTarget(target);
      };

      recognition.onresult = (event: any) => {
        let fullTranscript = '';
        for (let i = 0; i < event.results.length; i++) {
          fullTranscript += event.results[i][0]?.transcript || '';
        }
        const cleaned = fullTranscript.trimStart();
        if (target === 'composer') {
          setTextInput(cleaned);
        } else if (target === 'grammar') {
          setGrammarSentenceDraft(cleaned);
        } else if (target === 'vocabulary') {
          setVocabSentenceDraft(cleaned);
        }
      };

      recognition.onerror = (event: any) => {
        if (event?.error === 'not-allowed') {
          setErrorMessage(
            'Microphone access was denied. Please allow microphone permission in your browser.'
          );
        } else if (event?.error && event.error !== 'no-speech' && event.error !== 'aborted') {
          setErrorMessage(`Voice input error: ${event.error}. Please try again or type your sentence.`);
        }
        setIsSpeechInputListening(false);
        setSpeechInputTarget(null);
        speechRecognitionRef.current = null;
      };

      recognition.onend = () => {
        setIsSpeechInputListening(false);
        setSpeechInputTarget(null);
        speechRecognitionRef.current = null;
      };

      speechRecognitionRef.current = recognition;
      recognition.start();
    } catch {
      setErrorMessage('Could not start voice input right now. Please type or try Live Voice Call.');
      setIsSpeechInputListening(false);
      setSpeechInputTarget(null);
    }
  };

  const handleSendNudge = (promptText: string) => {
    const clean = promptText.trim();
    if (!clean) return;
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: 'text', text: clean }));
      setTranscripts((prev) => [
        ...prev.map((e) => (e.isFinal ? e : { ...e, isFinal: true })),
        {
          id: `user-txt-${Date.now()}`,
          speaker: 'user',
          text: clean,
          timestamp: Date.now(),
          isFinal: true,
        },
      ]);
      return;
    }
    if (isEnglishCoachingFocus) {
      void sendEnglishCoachingTurn(clean, 'chat');
    }
  };

  const handleSendTypedText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim()) return;
    const msg = textInput.trim();
    setTextInput('');
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      handleSendNudge(msg);
      return;
    }
    if (isEnglishCoachingFocus) {
      void sendEnglishCoachingTurn(msg, 'chat');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      {/* Header Banner */}
      <div className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#FAF4EE] border border-[#D5A3AE]/70 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#722F45] bg-[#D5A3AE]/30 px-3 py-1 rounded-full border border-[#D5A3AE] flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5" />
              {isInterviewActive
                ? 'Gemini Live Voice'
                : mode === 'conversation'
                ? 'Spoken Conversation Coach'
                : mode === 'grammar'
                ? 'Grammar & Communication Coach'
                : mode === 'vocabulary'
                ? 'Daily Vocabulary Builder'
                : 'Live Voice Practice'}
            </span>
            <span className="text-xs font-semibold text-[#6C555C]">
              {isInterviewActive
                ? 'Technical Mock Interviews \u2022 Spoken English \u2022 Grammar Feedback'
                : 'Voice Q&A \u2022 Simple Corrections \u2022 Daily English Practice'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#722F45] font-serif-accent">
            {isInterviewActive
              ? 'Technical Mock Interview & English Voice Coach'
              : mode === 'conversation'
              ? 'Spoken English Conversation Practice'
              : mode === 'grammar'
              ? 'Grammar Correction & English Communication'
              : mode === 'vocabulary'
              ? 'Daily English Vocabulary Builder'
              : 'English Communication Voice Coach'}
          </h1>
          <p className="text-xs sm:text-sm text-[#6C555C] leading-relaxed">
            {isInterviewActive
              ? 'Practise real-time verbal technical interviews on Excel, Power BI, SQL, Python, C++, Java, and Finance. Select your exact skills and level for a personalized viva with instant grammar corrections.'
              : mode === 'conversation'
              ? 'Practise everyday real-life English speaking with voice questions and answers, gentle mistake corrections, and instant feedback on fluency and sentence formation.'
              : mode === 'grammar'
              ? 'Improve daily English communication, tenses, sentence formation, and practical conversations with clear corrections explained in simple English.'
              : mode === 'vocabulary'
              ? 'Learn 5 practical English words every day with simple meanings, synonyms and antonyms, daily sentence-making exercises, and interactive vocabulary quizzes.'
              : 'Practise clear spoken English, topic discussions, and real-time voice conversations.'}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {!isSessionActive ? (
            isInterviewActive && interviewTrack === 'aptitude' ? (
              <button
                type="button"
                onClick={() => setInterviewTrack('company')}
                className="px-5 py-3 rounded-2xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs sm:text-sm font-extrabold shadow-md flex items-center gap-2 cursor-pointer transition-all min-h-[44px]"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Switch to Voice Interview</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleStartSession}
                className="px-5 py-3 rounded-2xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs sm:text-sm font-extrabold shadow-md flex items-center gap-2 cursor-pointer transition-all min-h-[44px]"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{isInterviewActive ? 'Start Mock Interview' : 'Start Live Voice Call'}</span>
              </button>
            )
          ) : (
            <>
              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                className={`px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold border flex items-center gap-2 cursor-pointer transition-all min-h-[44px] ${
                  isMuted
                    ? 'bg-amber-100 border-amber-300 text-amber-900'
                    : 'bg-white border-[#D5A3AE] text-[#722F45] hover:bg-[#E8D5C4]/40'
                }`}
              >
                {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                <span>{isMuted ? 'Unmute Mic' : 'Mute Mic'}</span>
              </button>
              <button
                type="button"
                onClick={handleStopSession}
                className="px-5 py-3 rounded-2xl bg-rose-700 hover:bg-rose-800 text-white text-xs sm:text-sm font-extrabold shadow-md flex items-center gap-2 cursor-pointer transition-all min-h-[44px]"
              >
                <PhoneOff className="w-4 h-4" />
                <span>{isInterviewActive ? 'End Interview' : 'End Voice Call'}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {!isSessionActive && (
        <ByokSetupPrompt onOpenApiSettings={onOpenApiSettings} />
      )}

      {/* Error Banner */}
      {errorMessage && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-900">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Voice Session Notice</p>
              <p className="mt-0.5">{errorMessage}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {onOpenApiSettings && messageIndicatesApiSetup(errorMessage) && (
              <button
                type="button"
                onClick={onOpenApiSettings}
                className="px-3 py-1.5 rounded-lg bg-[#722F45] hover:bg-[#5C2436] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>Open API Configuration</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setErrorMessage(null)}
              className="text-amber-700 hover:text-amber-900 font-bold cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {isInterviewActive && interviewTrack === 'aptitude' && !isSessionActive ? (
        <div className="space-y-5">
          {/* Top Interview Track Switcher Bar */}
          <div className="p-2 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setInterviewTrack('skills')}
              className="flex-1 min-w-[170px] py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 text-[#4A383E] hover:bg-white hover:text-[#722F45] transition-all cursor-pointer"
            >
              <Code className="w-4 h-4" />
              <span>Technical Skills Interview</span>
            </button>
            <button
              type="button"
              onClick={() => setInterviewTrack('company')}
              className="flex-1 min-w-[170px] py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 text-[#4A383E] hover:bg-white hover:text-[#722F45] transition-all cursor-pointer"
            >
              <Building2 className="w-4 h-4" />
              <span>Company-Specific Voice Practice</span>
            </button>
            <button
              type="button"
              onClick={() => setInterviewTrack('aptitude')}
              className="flex-1 min-w-[170px] py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 bg-[#722F45] text-white shadow-xs cursor-pointer"
            >
              <Target className="w-4 h-4" />
              <span>Aptitude Prep &amp; Mock Test</span>
            </button>
          </div>

          <AptitudePrepModule
            profile={profile}
            onOpenApiSettings={onOpenApiSettings}
            onPracticeInVoice={(contextTopic) => {
              setSelectedCategory('interview');
              setMode('interview');
              setInterviewTrack('company');
              setTopic(contextTopic);
            }}
          />
        </div>
      ) : (
      /* Main Two-Column Layout */
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Coaching Settings & Skill / Company Selector */}
        <div className="lg:col-span-5 space-y-5">
          {/* Live Voice Status Card */}
          <div className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#722F45]">
                Live Audio Status
              </span>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 ${
                  status === 'listening'
                    ? 'bg-emerald-100 text-emerald-800'
                    : status === 'speaking'
                    ? 'bg-[#722F45] text-white'
                    : status === 'connecting'
                    ? 'bg-amber-100 text-amber-800'
                    : status === 'error'
                    ? 'bg-rose-100 text-rose-800'
                    : 'bg-[#FAF4EE] text-[#6C555C] border border-[#D5A3AE]/50'
                }`}
              >
                {status === 'connecting' && <Loader2 className="w-3 h-3 animate-spin" />}
                {status === 'listening' && <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />}
                {status === 'speaking' && <Volume2 className="w-3 h-3 animate-pulse" />}
                <span>
                  {status === 'idle' && 'Ready to Connect'}
                  {status === 'connecting' && (isInterviewActive ? 'Connecting to Interviewer...' : 'Connecting to Coach...')}
                  {status === 'listening' && (isMuted ? 'Microphone Muted' : isInterviewActive ? 'Interviewer Listening' : 'Coach Listening')}
                  {status === 'speaking' && (isInterviewActive ? 'Interviewer Asking Question' : 'Coach Speaking')}
                  {status === 'error' && 'Disconnected'}
                </span>
              </span>
            </div>

            {/* Voice Orb & Real Mic Level Meter */}
            <div className="py-5 flex flex-col items-center justify-center bg-[#FAF6F0] rounded-2xl border border-[#E8D5C4]">
              <div
                className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-150 shadow-md ${
                  status === 'speaking'
                    ? 'bg-[#722F45] text-white scale-105 ring-8 ring-[#D5A3AE]/50'
                    : status === 'listening' && !isMuted
                    ? 'bg-[#722F45] text-white ring-4 ring-emerald-400/50'
                    : 'bg-[#E8D5C4] text-[#722F45]'
                }`}
                style={
                  status === 'listening' && !isMuted
                    ? { transform: `scale(${1 + Math.min(0.18, micLevel / 500)})` }
                    : undefined
                }
              >
                {status === 'connecting' ? (
                  <Loader2 className="w-8 h-8 animate-spin" />
                ) : status === 'speaking' ? (
                  <Volume2 className="w-8 h-8" />
                ) : isMuted ? (
                  <MicOff className="w-8 h-8" />
                ) : (
                  <Mic className="w-8 h-8" />
                )}
              </div>

              <div className="mt-4 w-48 space-y-1.5 text-center">
                <div className="h-2 w-full bg-[#E8D5C4] rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-75 rounded-full ${
                      status === 'speaking'
                        ? 'bg-[#722F45] w-3/4 animate-pulse'
                        : 'bg-emerald-600'
                    }`}
                    style={status !== 'speaking' ? { width: `${micLevel}%` } : undefined}
                  />
                </div>
                <p className="text-[11px] text-[#6C555C]">
                  {isSessionActive
                    ? isMuted
                      ? 'Mic is muted — click Unmute Mic to answer'
                      : 'Speak clearly into your mic — answer one question at a time'
                    : isInterviewActive
                    ? 'Select your skills below and start your mock interview'
                    : 'Choose a practice activity below, use voice or text, or start a live call'}
                </p>
              </div>
            </div>
          </div>

          {/* Practice Settings & Skill Selection Card */}
          <div className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 shadow-xs space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#722F45]">Practice Settings</h2>
              {isSessionActive && (
                <span className="text-[10px] font-semibold text-[#6C555C]">
                  {isInterviewActive ? 'End call to change skills' : 'End call to switch mode'}
                </span>
              )}
            </div>

            {/* Practice Coaching Focus */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#4A383E] block">Coaching Focus</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PRACTICE_MODES.map((item) => {
                  const Icon = item.icon;
                  const active =
                    (selectedCategory === 'interview' || selectedCategory === 'english_practice') &&
                    mode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={isSessionActive}
                      onClick={() => {
                        setErrorMessage(null);
                        stopSpeechOutput();
                        stopSpeechRecognition();
                        setMode(item.id);
                        if (item.id === 'interview') {
                          setSelectedCategory('interview');
                        } else {
                          setSelectedCategory('english_practice');
                          if (item.id === 'conversation') {
                            setTopic(activeSpokenScenario.title);
                          } else if (item.id === 'grammar') {
                            setTopic(activeGrammarTrack.title);
                          } else if (item.id === 'vocabulary') {
                            setTopic(`Daily Vocabulary Set ${activeVocabSet.setNumber}: ${activeVocabSet.theme}`);
                          }
                        }
                      }}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                        active
                          ? 'bg-[#722F45] text-white border-[#722F45] shadow-xs'
                          : 'bg-white text-[#2D2226] border-[#D5A3AE]/50 hover:border-[#722F45]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-[#722F45]'}`} />
                        <span className="text-xs font-bold">{item.title}</span>
                      </div>
                      <p className={`text-[10px] mt-1 leading-snug ${active ? 'text-white/85' : 'text-[#6C555C]'}`}>
                        {item.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category Selector Pills */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#4A383E] block">
                Practice Category
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {[
                  { id: 'interview', label: 'Mock Interview' },
                  { id: 'aptitude', label: 'Aptitude' },
                  { id: 'finance', label: 'Finance' },
                  { id: 'commerce', label: 'Commerce' },
                  { id: 'medical', label: 'Medical' },
                  { id: 'general_knowledge', label: 'GK' },
                  { id: 'current_affairs', label: 'News' },
                  { id: 'ai_ml', label: 'AI & ML' },
                ].map((cat) => {
                  const active =
                    cat.id === 'aptitude'
                      ? isInterviewActive && interviewTrack === 'aptitude'
                      : selectedCategory === cat.id &&
                        !(cat.id === 'interview' && interviewTrack === 'aptitude');
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      disabled={isSessionActive}
                      onClick={() => {
                        if (cat.id === 'aptitude') {
                          setSelectedCategory('interview');
                          setMode('interview');
                          setInterviewTrack('aptitude');
                        } else {
                          setSelectedCategory(cat.id);
                          if (cat.id === 'interview') {
                            setMode('interview');
                            if (interviewTrack === 'aptitude') {
                              setInterviewTrack('skills');
                            }
                          }
                        }
                      }}
                      className={`p-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                        active
                          ? 'bg-[#722F45] text-white border-[#722F45] shadow-xs'
                          : 'bg-white text-[#4A383E] border-[#D5A3AE]/50 hover:bg-[#E8D5C4]/40 hover:text-[#722F45]'
                      }`}
                    >
                      {renderCategoryIcon(cat.id, 'w-3.5 h-3.5')}
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ========================================================= */}
            {/* INTERVIEW MODE: TECHNICAL SKILLS SELECTION SCREEN         */}
            {/* ========================================================= */}
            {isInterviewActive ? (
              <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE] space-y-4 shadow-2xs">
                {/* Track Switcher: Technical Skills vs Company Practice vs Aptitude */}
                <div className="grid grid-cols-3 gap-1 p-1 bg-[#FAF4EE] rounded-xl border border-[#D5A3AE]/60">
                  <button
                    type="button"
                    disabled={isSessionActive}
                    onClick={() => setInterviewTrack('skills')}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer disabled:opacity-60 ${
                      interviewTrack === 'skills'
                        ? 'bg-[#722F45] text-white shadow-xs'
                        : 'text-[#4A383E] hover:text-[#722F45]'
                    }`}
                  >
                    <Code className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Technical Skills</span>
                  </button>
                  <button
                    type="button"
                    disabled={isSessionActive}
                    onClick={() => setInterviewTrack('company')}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer disabled:opacity-60 ${
                      interviewTrack === 'company'
                        ? 'bg-[#722F45] text-white shadow-xs'
                        : 'text-[#4A383E] hover:text-[#722F45]'
                    }`}
                  >
                    <Building2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Company Voice</span>
                  </button>
                  <button
                    type="button"
                    disabled={isSessionActive}
                    onClick={() => setInterviewTrack('aptitude')}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer disabled:opacity-60 ${
                      interviewTrack === 'aptitude'
                        ? 'bg-[#722F45] text-white shadow-xs'
                        : 'text-[#4A383E] hover:text-[#722F45]'
                    }`}
                  >
                    <Target className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Aptitude Test</span>
                  </button>
                </div>

                {/* CV / Resume Section for Interview */}
                <div className="p-3.5 rounded-2xl bg-[#FAF6F0] border border-[#E8D5C4] space-y-2.5 shadow-2xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[#722F45]">
                      <FileText className="w-4 h-4 shrink-0" />
                      <h4 className="text-xs sm:text-sm font-extrabold">Student CV / Resume for Interview</h4>
                    </div>
                    {cvFileName ? (
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                        <Check className="w-3 h-3 text-emerald-700" />
                        <span>Ready for Interview</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-semibold text-[#8C7078] bg-white border border-[#D5A3AE]/50 px-2 py-0.5 rounded-md">
                        Optional
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] text-[#6C555C] leading-snug">
                    {cvFileName
                      ? `CV loaded: "${cvFileName}". The voice interviewer will reference your projects, work experience, and skills during your mock interview.`
                      : 'Upload your CV/resume (PDF, DOCX, TXT, or Image) so the AI interviewer can ask relevant questions tailored to your actual coursework, projects, and skills.'}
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
                      disabled={isSessionActive || isExtractingCv}
                      onClick={() => cvInputRef.current?.click()}
                      className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#FAF4EE] border border-[#722F45]/60 text-xs font-bold text-[#722F45] flex items-center gap-1.5 cursor-pointer disabled:opacity-60 shadow-2xs transition-all"
                    >
                      {isExtractingCv ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Upload className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isExtractingCv
                          ? 'Reading Resume...'
                          : cvFileName
                          ? `Replace CV: ${cvFileName}`
                          : 'Upload CV / Resume'}
                      </span>
                    </button>

                    {cvFileName && !isExtractingCv && !isSessionActive && (
                      <button
                        type="button"
                        onClick={() => {
                          setCvFileName('');
                          setCvSkills([]);
                          setCvExtractStatus(null);
                          setCvExtractError(null);
                          storageService.clearCvProfileData(activeStudentId);
                        }}
                        className="text-[11px] font-bold text-[#6C555C] hover:text-[#722F45] px-2 py-1 rounded-lg border border-[#D5A3AE]/40 hover:bg-white cursor-pointer transition-colors"
                      >
                        Clear CV
                      </button>
                    )}
                  </div>

                  {/* Extracted CV Skills Chips */}
                  {cvSkills.length > 0 && (
                    <div className="pt-1 space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-[#4A383E]">
                          Skills detected from CV ({cvSkills.length}):
                        </span>
                        {!isSessionActive && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedSkills((prev) =>
                                Array.from(new Set([...prev, ...cvSkills])).slice(0, 24)
                              );
                            }}
                            className="text-[10px] text-[#722F45] hover:underline font-bold cursor-pointer"
                          >
                            + Add all to interview skills
                          </button>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {cvSkills.map((sk) => {
                          const isSelected = selectedSkills.includes(sk);
                          return (
                            <span
                              key={sk}
                              onClick={() => {
                                if (!isSessionActive) {
                                  toggleSkillSelection(sk);
                                }
                              }}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold cursor-pointer transition-all border ${
                                isSelected
                                  ? 'bg-[#722F45] text-white border-[#722F45]'
                                  : 'bg-white text-[#722F45] border-[#D5A3AE]/70 hover:border-[#722F45]'
                              }`}
                              title={isSelected ? 'Included in interview' : 'Click to include in interview'}
                            >
                              {isSelected ? '✓ ' : '+ '}
                              {sk}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}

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
                </div>

                {interviewTrack === 'skills' ? (
                  /* --------------------------------------------------- */
                  /* TECHNICAL SKILLS SELECTION SCREEN                   */
                  /* --------------------------------------------------- */
                  <div className="space-y-3.5">
                    {/* Prompt Header */}
                    <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#E8D5C4] space-y-1">
                      <div className="flex items-center gap-1.5 text-[#722F45]">
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-[#722F45]" />
                        <h3 className="text-xs font-extrabold leading-snug">
                          Which technical skills or tools do you know?
                        </h3>
                      </div>
                      <p className="text-[11px] text-[#6C555C] leading-snug">
                        Select all the skills you would like to be interviewed on. The interviewer will ask questions <strong>ONLY</strong> on the skills you select.
                      </p>
                    </div>

                    {/* Selected Skills Chips */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#4A383E]">
                          Selected Skills ({selectedSkills.length}):
                        </span>
                        {selectedSkills.length > 0 && !isSessionActive && (
                          <button
                            type="button"
                            onClick={() => setSelectedSkills([])}
                            className="text-[10px] text-[#722F45] hover:underline font-semibold cursor-pointer"
                          >
                            Clear all
                          </button>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1.5 min-h-[34px] p-2 rounded-xl bg-[#FAF6F0] border border-[#E8D5C4]">
                        {selectedSkills.length === 0 ? (
                          <span className="text-[11px] text-[#8C7078] italic">
                            No skills selected yet. Click any skill below to add it.
                          </span>
                        ) : (
                          selectedSkills.map((skill) => (
                            <span
                              key={skill}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-[#722F45] text-white shadow-2xs"
                            >
                              <span>{skill}</span>
                              {!isSessionActive && (
                                <button
                                  type="button"
                                  onClick={() => toggleSkillSelection(skill)}
                                  className="hover:bg-white/20 rounded p-0.5 cursor-pointer"
                                  title={`Remove ${skill}`}
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </span>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Search & Category Filter */}
                    <div className="space-y-2">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#8C7078]" />
                        <input
                          type="text"
                          value={skillSearchQuery}
                          disabled={isSessionActive}
                          onChange={(e) => setSkillSearchQuery(e.target.value)}
                          placeholder="Search skills (e.g. Excel, SQL, Python, Power BI, C++)..."
                          className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#D5A3AE]/70 text-xs text-[#2D2226] placeholder-[#8C7078] focus:outline-none focus:border-[#722F45] disabled:opacity-60"
                        />
                      </div>

                      {/* Category Pills */}
                      <div className="flex flex-wrap gap-1">
                        {[
                          { id: 'all', label: 'All' },
                          { id: 'data_analytics', label: 'Data & Analytics' },
                          { id: 'it_programming', label: 'IT & Programming' },
                          { id: 'ai_tech', label: 'AI & Tech' },
                          { id: 'finance_commerce', label: 'Finance & Commerce' },
                          { id: 'other', label: 'Other Skills' },
                        ].map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            disabled={isSessionActive}
                            onClick={() => setSkillCategoryFilter(cat.id)}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold cursor-pointer transition-colors ${
                              skillCategoryFilter === cat.id
                                ? 'bg-[#722F45] text-white'
                                : 'bg-[#FAF4EE] text-[#4A383E] hover:bg-[#E8D5C4]/60'
                            }`}
                          >
                            {cat.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Selectable Skills Grid */}
                    <div className="max-h-52 overflow-y-auto space-y-3 p-2 rounded-xl bg-[#FAF6F0] border border-[#E8D5C4]">
                      {filteredSkillCategories.map((cat) => (
                        <div key={cat.id} className="space-y-1.5">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#722F45]">
                            {cat.name}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {cat.skills.map((skill) => {
                              const isSelected = selectedSkills.includes(skill);
                              return (
                                <button
                                  key={skill}
                                  type="button"
                                  disabled={isSessionActive}
                                  onClick={() => toggleSkillSelection(skill)}
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                                    isSelected
                                      ? 'bg-[#722F45] text-white border-[#722F45] shadow-xs'
                                      : 'bg-white text-[#2D2226] border-[#D5A3AE]/60 hover:bg-[#E8D5C4]/50'
                                  }`}
                                >
                                  {isSelected && <Check className="w-3 h-3 text-white" />}
                                  <span>{skill}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Custom Skill Input Form */}
                    <form onSubmit={handleAddCustomSkill} className="flex items-center gap-2 pt-1">
                      <input
                        type="text"
                        value={customSkillInput}
                        disabled={isSessionActive}
                        onChange={(e) => setCustomSkillInput(e.target.value)}
                        placeholder="Add your own custom skill (e.g. Django, Kotlin, SAP)..."
                        className="flex-1 px-3 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#D5A3AE]/70 text-xs text-[#2D2226] placeholder-[#8C7078] focus:outline-none focus:border-[#722F45] disabled:opacity-60"
                      />
                      <button
                        type="submit"
                        disabled={isSessionActive || !customSkillInput.trim()}
                        className="px-3 py-1.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-40 text-white text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </form>

                    {/* Interview Type Selector */}
                    <div className="pt-2 border-t border-[#E8D5C4] space-y-1.5">
                      <label className="text-xs font-bold text-[#4A383E] block">
                        Preferred Interview Type:
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                        {[
                          'Technical Mock Interview',
                          'HR Mock Interview',
                          'Mixed Technical + HR Interview',
                        ].map((t) => (
                          <button
                            key={t}
                            type="button"
                            disabled={isSessionActive}
                            onClick={() => setInterviewType(t as InterviewType)}
                            className={`p-2 rounded-xl text-center text-[11px] font-bold border transition-all cursor-pointer ${
                              interviewType === t
                                ? 'bg-[#722F45] text-white border-[#722F45] shadow-xs'
                                : 'bg-[#FAF6F0] text-[#4A383E] border-[#D5A3AE]/60 hover:bg-[#E8D5C4]/50'
                            }`}
                          >
                            {t.replace(' Mock Interview', '')}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Collapsible Sample Questions Preview */}
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => setShowSkillQuestionsPreview((prev) => !prev)}
                        className="text-xs font-bold text-[#722F45] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>{showSkillQuestionsPreview ? 'Hide' : 'Preview'} Sample Questions for Selected Skills</span>
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showSkillQuestionsPreview ? 'rotate-180' : ''}`} />
                      </button>

                      {showSkillQuestionsPreview && (
                        <div className="mt-2 p-3 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE] space-y-2 animate-fade-in">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45]">
                              Practice Questions ({level.toUpperCase()})
                            </span>
                            <span className="text-[9px] px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-300 font-semibold">
                              Tailored to Selected Skills
                            </span>
                          </div>
                          <div className="space-y-1.5 pt-1">
                            {skillMockQuestionsPreview.map((q, idx) => (
                              <div key={idx} className="p-2 rounded-lg bg-white border border-[#E8D5C4] text-[11px]">
                                <p className="font-semibold text-[#2D2226]">&bull; {q.question}</p>
                                <p className="text-[10px] text-[#722F45] mt-0.5 italic">Tip: {q.hint}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  /* --------------------------------------------------- */
                  /* COMPANY-SPECIFIC INTERVIEW PRACTICE (IT & NON-IT)   */
                  /* --------------------------------------------------- */
                  <div className="space-y-4">
                    {/* Info Notice: Non-IT & Commerce Support */}
                    <div className="p-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5C4] text-[11px] text-[#4A383E] flex items-start gap-2">
                      <Briefcase className="w-4 h-4 text-[#722F45] shrink-0 mt-0.5" />
                      <p className="leading-snug">
                        Practice for <strong>Commerce, Taxation, Finance, Operations, HR, Analytics, Sales &amp; Support</strong> as well as IT roles across top companies.
                      </p>
                    </div>

                    {/* Step 1: Select or Search Company */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#4A383E] block">
                        1. Select or Enter Target Company
                      </label>

                      {/* Industry Filter Tabs */}
                      <div className="flex flex-wrap gap-1">
                        {[
                          { id: 'all', label: 'All Industries' },
                          { id: 'it_tech', label: 'IT & Business Services' },
                          { id: 'banking_finance', label: 'Banking & Finance' },
                          { id: 'consulting', label: 'Consulting' },
                          { id: 'commerce_retail', label: 'Retail & Business' },
                          { id: 'healthcare_pharma', label: 'Healthcare & Pharma' },
                        ].map((ind) => (
                          <button
                            key={ind.id}
                            type="button"
                            disabled={isSessionActive}
                            onClick={() => setSelectedIndustry(ind.id)}
                            className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-colors ${
                              selectedIndustry === ind.id
                                ? 'bg-[#722F45] text-white'
                                : 'bg-[#FAF4EE] text-[#4A383E] hover:bg-[#E8D5C4]/60'
                            }`}
                          >
                            {ind.label}
                          </button>
                        ))}
                      </div>

                      {/* Company Search Input */}
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#8C7078]" />
                        <input
                          type="text"
                          value={companySearch}
                          disabled={isSessionActive}
                          onChange={(e) => setCompanySearch(e.target.value)}
                          placeholder="Search company (e.g. Infosys, TCS, Accenture, HDFC, Deloitte)..."
                          className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#D5A3AE]/70 text-xs text-[#2D2226] placeholder-[#8C7078] focus:outline-none focus:border-[#722F45] disabled:opacity-60"
                        />
                      </div>

                      {/* Companies List */}
                      <div className="max-h-36 overflow-y-auto space-y-1.5 p-1 border border-[#E8D5C4] rounded-xl bg-[#FAF6F0]">
                        {filteredCompanies.map((comp) => {
                          const isSelected = selectedCompany && selectedCompany.id === comp.id && !customCompanyName.trim();
                          return (
                            <div
                              key={comp.id}
                              onClick={() => {
                                if (isSessionActive) return;
                                if (selectedCompany?.id === comp.id) {
                                  setSelectedCompany(null);
                                  setTopic(effectiveRole ? `${effectiveRole} Interview` : 'Job Interview Practice');
                                } else {
                                  setSelectedCompany(comp);
                                  setCustomCompanyName('');
                                  setTopic(`${comp.name} - ${effectiveRole || 'General Role'}`);
                                }
                              }}
                              className={`p-2 rounded-xl text-left cursor-pointer transition-all flex items-start justify-between gap-2 ${
                                isSelected
                                  ? 'bg-[#722F45] text-white shadow-xs'
                                  : 'bg-white text-[#2D2226] hover:bg-[#E8D5C4]/50 border border-[#D5A3AE]/40'
                              }`}
                            >
                              <div className="min-w-0">
                                <p className="text-xs font-bold leading-tight truncate">{comp.name}</p>
                                <p className={`text-[10px] mt-0.5 truncate ${isSelected ? 'text-white/80' : 'text-[#6C555C]'}`}>
                                  {comp.industryLabel} &bull; {comp.headquarters}
                                </p>
                              </div>
                              {isSelected && <Check className="w-4 h-4 text-white shrink-0 mt-0.5" />}
                            </div>
                          );
                        })}
                      </div>

                      {/* Custom Company Input */}
                      <input
                        type="text"
                        value={customCompanyName}
                        disabled={isSessionActive}
                        onChange={(e) => {
                          setCustomCompanyName(e.target.value);
                          if (e.target.value.trim()) {
                            setTopic(`${e.target.value.trim()} - ${effectiveRole}`);
                          }
                        }}
                        placeholder="Or enter any custom company (e.g. CA Firm, Local Bank, BPO)..."
                        className="w-full px-3 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#D5A3AE]/70 text-xs text-[#2D2226] placeholder-[#8C7078] focus:outline-none focus:border-[#722F45] disabled:opacity-60"
                      />
                    </div>

                    {/* Step 2: Searchable Job Role Selector + Custom Role */}
                    <div className="space-y-2 pt-3 border-t border-[#E8D5C4]">
                      <div className="flex items-center justify-between gap-2">
                        <label className="text-xs font-bold text-[#4A383E]">
                          2. Select or Search Your Job Role
                        </label>
                        <span className="text-[10px] font-bold text-[#722F45] bg-[#FAF4EE] px-2 py-0.5 rounded-md border border-[#D5A3AE]/60 truncate max-w-[180px]">
                          {effectiveRole}
                        </span>
                      </div>

                      {/* Role Category Filter Pills */}
                      <div className="flex flex-wrap gap-1">
                        {JOB_ROLE_CATEGORIES.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            disabled={isSessionActive}
                            onClick={() => setRoleCategoryFilter(cat.id)}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold cursor-pointer transition-colors ${
                              roleCategoryFilter === cat.id
                                ? 'bg-[#722F45] text-white'
                                : 'bg-[#FAF4EE] text-[#4A383E] hover:bg-[#E8D5C4]/60'
                            }`}
                          >
                            {cat.label}
                          </button>
                        ))}
                      </div>

                      {/* Role Search Input */}
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#8C7078]" />
                        <input
                          type="text"
                          value={roleSearchQuery}
                          disabled={isSessionActive}
                          onChange={(e) => setRoleSearchQuery(e.target.value)}
                          placeholder="Search job role (e.g. Tax Associate, GST, Accounts, Data Entry, HR, MIS)..."
                          className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#D5A3AE]/70 text-xs text-[#2D2226] placeholder-[#8C7078] focus:outline-none focus:border-[#722F45] disabled:opacity-60"
                        />
                      </div>

                      {/* Selectable Job Role Grid */}
                      <div className="max-h-40 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5 p-1.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5C4]">
                        {filteredJobRoles.map((r) => {
                          const isSelected = selectedRole === r.title && !customRole.trim();
                          return (
                            <button
                              key={r.id}
                              type="button"
                              disabled={isSessionActive}
                              onClick={() => {
                                setSelectedRole(r.title);
                                setCustomRole('');
                                setTopic(`${effectiveCompanyName} - ${r.title}`);
                                if (r.suggestedSkills.length > 0) {
                                  setCompanySkills(r.suggestedSkills);
                                }
                              }}
                              className={`p-2 rounded-lg text-left border transition-all cursor-pointer disabled:opacity-60 ${
                                isSelected
                                  ? 'bg-[#722F45] text-white border-[#722F45] shadow-2xs'
                                  : 'bg-white text-[#2D2226] border-[#D5A3AE]/50 hover:bg-[#E8D5C4]/50'
                              }`}
                            >
                              <p className="text-[11px] font-bold leading-tight truncate">{r.title}</p>
                              <p className={`text-[9px] mt-0.5 truncate ${isSelected ? 'text-white/80' : 'text-[#6C555C]'}`}>
                                {r.categoryLabel}
                              </p>
                            </button>
                          );
                        })}
                        {filteredJobRoles.length === 0 && (
                          <p className="col-span-2 text-[11px] text-[#8C7078] italic p-2 text-center">
                            No matching preset role — type your exact role below.
                          </p>
                        )}
                      </div>

                      {/* Custom Job Role Input */}
                      <input
                        type="text"
                        value={customRole}
                        disabled={isSessionActive}
                        onChange={(e) => {
                          setCustomRole(e.target.value);
                          if (e.target.value.trim()) {
                            setTopic(`${effectiveCompanyName} - ${e.target.value.trim()}`);
                          }
                        }}
                        placeholder="Or enter your exact custom job role (e.g. Junior Audit Trainee, KYC Analyst)..."
                        className="w-full px-3 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#D5A3AE]/70 text-xs text-[#2D2226] placeholder-[#8C7078] focus:outline-none focus:border-[#722F45] disabled:opacity-60"
                      />

                      <p className="text-[10px] text-[#6C555C] italic leading-snug">
                        Note: Roles vary by company and hiring cycle. Choose or type your actual target role — we do not assume every company offers every listed position.
                      </p>
                    </div>

                    {/* Step 3: Degree & Experience Level */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#E8D5C4]">
                      <div>
                        <label className="text-[11px] font-bold text-[#4A383E] flex items-center gap-1 mb-1">
                          <GraduationCap className="w-3.5 h-3.5 text-[#722F45]" />
                          <span>3. Your Degree / Education:</span>
                        </label>
                        <select
                          value={selectedDegree}
                          disabled={isSessionActive}
                          onChange={(e) => setSelectedDegree(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#D5A3AE]/70 text-xs font-semibold text-[#2D2226] focus:outline-none focus:border-[#722F45] disabled:opacity-60"
                        >
                          <option value="">-- Select Degree / Education --</option>
                          {DEGREE_OPTIONS.map((deg) => (
                            <option key={deg} value={deg}>
                              {deg}
                            </option>
                          ))}
                        </select>
                        {selectedDegree === 'Other' && (
                          <input
                            type="text"
                            value={customDegree}
                            disabled={isSessionActive}
                            onChange={(e) => setCustomDegree(e.target.value)}
                            placeholder="Enter your degree (e.g. BAF, BMS, Diploma)..."
                            className="mt-1.5 w-full px-2.5 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#D5A3AE]/70 text-xs text-[#2D2226] placeholder-[#8C7078] focus:outline-none focus:border-[#722F45] disabled:opacity-60"
                          />
                        )}
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-[#4A383E] block mb-1">
                          Experience Level:
                        </label>
                        <div className="grid grid-cols-2 gap-1 bg-[#FAF6F0] p-1 rounded-xl border border-[#D5A3AE]/60">
                          <button
                            type="button"
                            disabled={isSessionActive}
                            onClick={() => setExperienceLevel('fresher')}
                            className={`py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${
                              experienceLevel === 'fresher'
                                ? 'bg-[#722F45] text-white'
                                : 'text-[#4A383E] hover:text-[#722F45]'
                            }`}
                          >
                            Fresher
                          </button>
                          <button
                            type="button"
                            disabled={isSessionActive}
                            onClick={() => setExperienceLevel('experienced')}
                            className={`py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${
                              experienceLevel === 'experienced'
                                ? 'bg-[#722F45] text-white'
                                : 'text-[#4A383E] hover:text-[#722F45]'
                            }`}
                          >
                            Experienced
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Step 4: Skills Known for this Job Role */}
                    <div className="space-y-2 pt-3 border-t border-[#E8D5C4]">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-[#4A383E]">
                          4. Which skills do you know? ({companySkills.length} selected)
                        </label>
                        {companySkills.length > 0 && !isSessionActive && (
                          <button
                            type="button"
                            onClick={() => setCompanySkills([])}
                            className="text-[10px] text-[#722F45] hover:underline font-semibold cursor-pointer"
                          >
                            Clear
                          </button>
                        )}
                      </div>

                      {/* Selected Company Skills Chips */}
                      <div className="flex flex-wrap gap-1.5 min-h-[32px] p-2 rounded-xl bg-[#FAF6F0] border border-[#E8D5C4]">
                        {companySkills.length === 0 ? (
                          <span className="text-[11px] text-[#8C7078] italic">
                            Tap any job-relevant skills below (e.g. Microsoft Excel, Accounting, Taxation, Communication).
                          </span>
                        ) : (
                          companySkills.map((skill) => (
                            <span
                              key={skill}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold bg-[#722F45] text-white"
                            >
                              <span>{skill}</span>
                              {!isSessionActive && (
                                <button
                                  type="button"
                                  onClick={() => toggleCompanySkill(skill)}
                                  className="hover:bg-white/20 rounded p-0.5 cursor-pointer"
                                  title={`Remove ${skill}`}
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </span>
                          ))
                        )}
                      </div>

                      {/* Quick Role-Relevant Skill Suggestions */}
                      <div className="flex flex-wrap gap-1 max-h-32 overflow-y-auto p-1.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5C4]">
                        {Array.from(
                          new Set([
                            ...(selectedRoleOption?.suggestedSkills || []),
                            'Microsoft Excel',
                            'Accounting',
                            'Taxation',
                            'GST',
                            'Communication Skills',
                            'Business English',
                            'Data Entry & Accuracy',
                            'MIS Reporting',
                            'Process Handling',
                            'Customer Handling',
                            'HR Operations',
                            'Power BI',
                            'SQL',
                            'Tally / ERP',
                            'Accounts Payable / Receivable',
                            'Payroll & Billing',
                            'Auditing',
                            'Banking',
                            ...ALL_PRESET_SKILLS.slice(0, 12),
                          ])
                        ).map((skill) => {
                          const active = companySkills.includes(skill);
                          return (
                            <button
                              key={skill}
                              type="button"
                              disabled={isSessionActive}
                              onClick={() => toggleCompanySkill(skill)}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                                active
                                  ? 'bg-[#722F45] text-white border-[#722F45]'
                                  : 'bg-white text-[#2D2226] border-[#D5A3AE]/60 hover:bg-[#E8D5C4]/50'
                              }`}
                            >
                              {active && <Check className="w-2.5 h-2.5" />}
                              <span>{skill}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Add Custom Skill for Company Interview */}
                      <form onSubmit={handleAddCompanyCustomSkill} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={companyCustomSkillInput}
                          disabled={isSessionActive}
                          onChange={(e) => setCompanyCustomSkillInput(e.target.value)}
                          placeholder="Add another skill (e.g. TDS, Zoho Books, SAP FICO, Typing 40 WPM)..."
                          className="flex-1 px-3 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#D5A3AE]/70 text-xs text-[#2D2226] placeholder-[#8C7078] focus:outline-none focus:border-[#722F45] disabled:opacity-60"
                        />
                        <button
                          type="submit"
                          disabled={isSessionActive || !companyCustomSkillInput.trim()}
                          className="px-3 py-1.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-40 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      </form>
                    </div>

                    {/* Preview Sample Mock Questions for Company & Non-IT/IT Role */}
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => setShowCompanyQuestionsPreview((prev) => !prev)}
                        className="text-xs font-bold text-[#722F45] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>{showCompanyQuestionsPreview ? 'Hide' : 'Preview'} Sample Role &amp; HR Questions</span>
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showCompanyQuestionsPreview ? 'rotate-180' : ''}`} />
                      </button>

                      {showCompanyQuestionsPreview && (
                        <div className="mt-2 p-3 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE] space-y-2 animate-fade-in">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] truncate">
                              {effectiveRole} &bull; {effectiveDegree}
                            </span>
                            <span className="text-[9px] px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300 font-semibold shrink-0">
                              AI Practice Questions
                            </span>
                          </div>
                          <p className="text-[10px] text-[#6C555C] italic">
                            Generated practice questions based on your role, degree, experience, and skills (not actual leaked company interview questions).
                          </p>
                          <div className="space-y-1.5 pt-1">
                            {companyMockQuestionsPreview.map((q, idx) => (
                              <div key={idx} className="p-2 rounded-lg bg-white border border-[#E8D5C4] text-[11px]">
                                <p className="font-semibold text-[#2D2226]">&bull; {q.question}</p>
                                <p className="text-[10px] text-[#722F45] mt-0.5 italic">Tip: {q.hint}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : activeCategoryObj ? (
              /* ========================================================= */
              /* STANDARD TOPIC CATEGORIES (Finance, Commerce, Medical...)  */
              /* ========================================================= */
              <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {renderCategoryIcon(activeCategoryObj.id, 'w-4 h-4 text-[#722F45]')}
                    <h3 className="text-xs font-extrabold text-[#722F45]">
                      {activeCategoryObj.name} Topics
                    </h3>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#FAF4EE] border border-[#D5A3AE] text-[#722F45] font-semibold">
                    {activeCategoryObj.badge}
                  </span>
                </div>

                <p className="text-xs text-[#6C555C] leading-relaxed">
                  {activeCategoryObj.description}
                </p>

                {/* Mandatory Disclaimers for Medical or Current Affairs */}
                {activeCategoryObj.disclaimer && (
                  <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
                    <Info className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                    <p className="leading-snug">{activeCategoryObj.disclaimer}</p>
                  </div>
                )}

                {/* Topic Grid */}
                <div className="space-y-1.5 max-h-56 overflow-y-auto p-1 border border-[#E8D5C4] rounded-xl bg-[#FAF6F0]">
                  {activeCategoryObj.topics.map((t, idx) => {
                    const isSelected = topic === t.title;
                    return (
                      <div
                        key={idx}
                        onClick={() => {
                          if (isSessionActive) return;
                          setTopic(t.title);
                        }}
                        className={`p-2.5 rounded-xl text-left cursor-pointer transition-all border flex items-start justify-between gap-2 ${
                          isSelected
                            ? 'bg-[#722F45] text-white border-[#722F45] shadow-xs'
                            : 'bg-white text-[#2D2226] border-[#D5A3AE]/50 hover:bg-[#E8D5C4]/50'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold leading-tight">{t.title}</p>
                          <p className={`text-[10px] mt-0.5 line-clamp-1 ${isSelected ? 'text-white/85' : 'text-[#6C555C]'}`}>
                            {t.description}
                          </p>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-white shrink-0 mt-0.5" />}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : mode === 'conversation' ? (
              /* ========================================================= */
              /* 1. SPOKEN CONVERSATION (SPOKEN ENGLISH)                   */
              /* ========================================================= */
              <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE] space-y-3.5 shadow-2xs">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-[#722F45]" />
                    <h3 className="text-xs font-extrabold text-[#722F45]">
                      Daily Spoken Conversation Topics
                    </h3>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#FAF4EE] border border-[#D5A3AE] text-[#722F45] font-semibold">
                    Beginner–Intermediate
                  </span>
                </div>

                <p className="text-[11px] text-[#6C555C] leading-relaxed">
                  Pick a real-life speaking scenario. Answer by voice or typing to get gentle mistake fixes plus feedback on fluency and sentence formation.
                </p>

                {/* Scenario Selector */}
                <div className="space-y-1.5 max-h-48 overflow-y-auto p-1 border border-[#E8D5C4] rounded-xl bg-[#FAF6F0]">
                  {SPOKEN_CONVERSATION_SCENARIOS.map((sc) => {
                    const selected = sc.id === activeSpokenScenario.id;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        disabled={isSessionActive}
                        onClick={() => {
                          setSelectedScenarioId(sc.id);
                          setTopic(sc.title);
                        }}
                        className={`w-full p-2.5 rounded-xl text-left transition-all border flex items-start justify-between gap-2 cursor-pointer disabled:opacity-60 ${
                          selected
                            ? 'bg-[#722F45] text-white border-[#722F45] shadow-xs'
                            : 'bg-white text-[#2D2226] border-[#D5A3AE]/50 hover:bg-[#E8D5C4]/40'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-xs font-bold leading-tight">{sc.title}</p>
                            <span
                              className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded ${
                                selected ? 'bg-white/20 text-white' : 'bg-[#FAF4EE] text-[#722F45]'
                              }`}
                            >
                              {sc.level}
                            </span>
                          </div>
                          <p className={`text-[10px] mt-0.5 line-clamp-1 ${selected ? 'text-white/85' : 'text-[#6C555C]'}`}>
                            {sc.situation}
                          </p>
                        </div>
                        {selected && <Check className="w-4 h-4 text-white shrink-0 mt-0.5" />}
                      </button>
                    );
                  })}
                </div>

                {/* Active Scenario Starter Card */}
                <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#E8D5C4] space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#722F45]">
                        Voice Practice Question
                      </p>
                      <p className="text-xs font-semibold text-[#2D2226] mt-0.5 leading-snug">
                        “{activeSpokenScenario.starterQuestion}”
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglishText(activeSpokenScenario.starterQuestion)}
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-[#D5A3AE] text-[10px] font-bold text-[#722F45] hover:bg-[#E8D5C4]/40 flex items-center gap-1 shrink-0 cursor-pointer"
                      title="Listen to question"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>Listen</span>
                    </button>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-[#6C555C]">Helpful Sentence Starters:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {activeSpokenScenario.helpfulPhrases.map((phrase) => (
                        <button
                          key={phrase}
                          type="button"
                          onClick={() => setTextInput((prev) => (prev ? `${prev} ${phrase}` : phrase))}
                          className="px-2 py-1 rounded-lg bg-white border border-[#D5A3AE]/60 text-[10px] font-semibold text-[#4A383E] hover:border-[#722F45] hover:text-[#722F45] cursor-pointer"
                        >
                          {phrase}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="text-[10px] text-[#6C555C]">
                    <strong className="text-[#722F45]">Fluency Focus:</strong> {activeSpokenScenario.coachingFocus}
                  </p>

                  <button
                    type="button"
                    disabled={isTurnLoading}
                    onClick={() =>
                      sendEnglishCoachingTurn(
                        `Please start our spoken English conversation on "${activeSpokenScenario.title}". Ask me this opening question warmly or a related question: ${activeSpokenScenario.starterQuestion}`,
                        'start_session',
                        { topicOverride: activeSpokenScenario.title }
                      )
                    }
                    className="w-full py-2 px-3 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-50 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Practise This Scenario with Coach</span>
                  </button>
                </div>
              </div>
            ) : mode === 'grammar' ? (
              /* ========================================================= */
              /* 2. GRAMMAR CORRECTION (ENGLISH COMMUNICATION)             */
              /* ========================================================= */
              <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE] space-y-3.5 shadow-2xs">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#722F45]" />
                    <h3 className="text-xs font-extrabold text-[#722F45]">
                      Grammar &amp; Daily Communication Practice
                    </h3>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#FAF4EE] border border-[#D5A3AE] text-[#722F45] font-semibold">
                    {activeGrammarTrack.badge}
                  </span>
                </div>

                {/* Track Selector */}
                <div className="flex flex-wrap gap-1.5">
                  {GRAMMAR_FOCUS_TRACKS.map((track) => {
                    const active = track.id === activeGrammarTrack.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        disabled={isSessionActive}
                        onClick={() => {
                          setSelectedGrammarTrackId(track.id);
                          setTopic(track.title);
                        }}
                        className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer disabled:opacity-60 ${
                          active
                            ? 'bg-[#722F45] text-white border-[#722F45] shadow-xs'
                            : 'bg-[#FAF6F0] text-[#4A383E] border-[#D5A3AE]/60 hover:border-[#722F45]'
                        }`}
                      >
                        {track.title}
                      </button>
                    );
                  })}
                </div>

                <p className="text-[11px] text-[#6C555C] leading-relaxed">
                  {activeGrammarTrack.summary}
                </p>

                {/* Mistake -> Natural English Examples */}
                <div className="space-y-2 max-h-56 overflow-y-auto pr-0.5">
                  {activeGrammarTrack.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5C4] space-y-1 text-[11px]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1 min-w-0">
                          <p className="text-rose-800">
                            <span className="font-bold">Avoid:</span>{' '}
                            <span className="line-through">{ex.commonMistake}</span>
                          </p>
                          <p className="text-emerald-800 font-semibold">
                            <span className="font-bold">Natural:</span> {ex.naturalEnglish}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakEnglishText(ex.naturalEnglish)}
                          className="p-1.5 rounded-lg bg-white border border-[#D5A3AE]/60 text-[#722F45] hover:bg-[#E8D5C4]/40 shrink-0 cursor-pointer"
                          title="Hear natural sentence"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[10px] text-[#6C555C] leading-snug pt-0.5">
                        <strong className="text-[#722F45]">Simple Rule:</strong> {ex.simpleExplanation}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Quick Sentence Check Box */}
                <div className="p-3 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/70 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label className="text-[11px] font-bold text-[#722F45]">
                      Check Your Sentence (Simple-English Fix)
                    </label>
                    <button
                      type="button"
                      onClick={() => toggleVoiceSpeechInput('grammar')}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold border flex items-center gap-1 cursor-pointer ${
                        isSpeechInputListening && speechInputTarget === 'grammar'
                          ? 'bg-rose-700 text-white border-rose-700'
                          : 'bg-white text-[#722F45] border-[#D5A3AE]'
                      }`}
                    >
                      {isSpeechInputListening && speechInputTarget === 'grammar' ? (
                        <>
                          <MicOff className="w-3 h-3" />
                          <span>Stop Mic</span>
                        </>
                      ) : (
                        <>
                          <Mic className="w-3 h-3" />
                          <span>Speak</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-[10px] text-[#6C555C]">{activeGrammarTrack.dailyPracticePrompt}</p>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={grammarSentenceDraft}
                      onChange={(e) => setGrammarSentenceDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && grammarSentenceDraft.trim()) {
                          e.preventDefault();
                          const draft = grammarSentenceDraft.trim();
                          setGrammarSentenceDraft('');
                          void sendEnglishCoachingTurn(draft, 'check_sentence', {
                            topicOverride: activeGrammarTrack.title,
                          });
                        }
                      }}
                      placeholder="Type or speak a sentence to check..."
                      className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs text-[#2D2226] placeholder-[#8C7078] focus:outline-none focus:border-[#722F45]"
                    />
                    <button
                      type="button"
                      disabled={isTurnLoading || !grammarSentenceDraft.trim()}
                      onClick={() => {
                        const draft = grammarSentenceDraft.trim();
                        if (!draft) return;
                        setGrammarSentenceDraft('');
                        void sendEnglishCoachingTurn(draft, 'check_sentence', {
                          topicOverride: activeGrammarTrack.title,
                        });
                      }}
                      className="px-3 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-45 text-white text-xs font-bold cursor-pointer shrink-0"
                    >
                      Fix
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={isTurnLoading}
                    onClick={() =>
                      sendEnglishCoachingTurn(activeGrammarTrack.conversationStarter, 'start_session', {
                        topicOverride: activeGrammarTrack.title,
                      })
                    }
                    className="w-full py-2 px-3 rounded-xl bg-white hover:bg-[#E8D5C4]/40 border border-[#D5A3AE] text-[#722F45] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Start Practical Conversation on {activeGrammarTrack.title}</span>
                  </button>
                </div>
              </div>
            ) : (
              /* ========================================================= */
              /* 3. VOCABULARY BUILDER (5 NEW WORDS DAILY + QUIZ)          */
              /* ========================================================= */
              <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE] space-y-3.5 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#722F45]" />
                    <h3 className="text-xs font-extrabold text-[#722F45]">
                      Daily 5-Word Builder — Set {activeVocabSet.setNumber}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        const nextOffset = vocabSetOffset - 1;
                        setVocabSetOffset(nextOffset);
                        setSelectedVocabIndex(0);
                        setVocabQuizAnswers({});
                        const nextSet = getDailyVocabularySet(nextOffset);
                        setTopic(`Daily Vocabulary Set ${nextSet.setNumber}: ${nextSet.theme}`);
                      }}
                      className="px-2 py-1 rounded-lg bg-[#FAF6F0] border border-[#D5A3AE]/60 text-[10px] font-bold text-[#722F45] hover:bg-[#E8D5C4]/40 cursor-pointer"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setVocabSetOffset(0);
                        setSelectedVocabIndex(0);
                        setVocabQuizAnswers({});
                        const todaySet = getDailyVocabularySet(0);
                        setTopic(`Daily Vocabulary Set ${todaySet.setNumber}: ${todaySet.theme}`);
                      }}
                      className="px-2 py-1 rounded-lg bg-[#FAF6F0] border border-[#D5A3AE]/60 text-[10px] font-bold text-[#722F45] hover:bg-[#E8D5C4]/40 cursor-pointer"
                    >
                      Today
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const nextOffset = vocabSetOffset + 1;
                        setVocabSetOffset(nextOffset);
                        setSelectedVocabIndex(0);
                        setVocabQuizAnswers({});
                        const nextSet = getDailyVocabularySet(nextOffset);
                        setTopic(`Daily Vocabulary Set ${nextSet.setNumber}: ${nextSet.theme}`);
                      }}
                      className="px-2 py-1 rounded-lg bg-[#FAF6F0] border border-[#D5A3AE]/60 text-[10px] font-bold text-[#722F45] hover:bg-[#E8D5C4]/40 cursor-pointer"
                    >
                      Next
                    </button>
                  </div>
                </div>

                <p className="text-[11px] font-semibold text-[#6C555C]">
                  Theme: <span className="text-[#722F45]">{activeVocabSet.theme}</span> ({VOCABULARY_DAILY_SETS.length} rotating daily sets)
                </p>

                {/* Sub-tabs: Learn 5 Words vs Daily Quiz */}
                <div className="grid grid-cols-2 gap-1 p-1 bg-[#FAF4EE] rounded-xl border border-[#D5A3AE]/60">
                  <button
                    type="button"
                    onClick={() => setVocabTab('learn')}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${
                      vocabTab === 'learn'
                        ? 'bg-[#722F45] text-white shadow-xs'
                        : 'text-[#4A383E] hover:text-[#722F45]'
                    }`}
                  >
                    Today’s 5 Words &amp; Usage
                  </button>
                  <button
                    type="button"
                    onClick={() => setVocabTab('quiz')}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${
                      vocabTab === 'quiz'
                        ? 'bg-[#722F45] text-white shadow-xs'
                        : 'text-[#4A383E] hover:text-[#722F45]'
                    }`}
                  >
                    Daily Vocabulary Quiz (5 Qs)
                  </button>
                </div>

                {vocabTab === 'learn' ? (
                  <div className="space-y-3">
                    {/* 5 Word Pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {activeVocabSet.words.map((w, idx) => {
                        const selected = idx === selectedVocabIndex;
                        return (
                          <button
                            key={w.id}
                            type="button"
                            onClick={() => setSelectedVocabIndex(idx)}
                            className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border cursor-pointer transition-all ${
                              selected
                                ? 'bg-[#722F45] text-white border-[#722F45] shadow-xs'
                                : 'bg-[#FAF6F0] text-[#4A383E] border-[#D5A3AE]/60 hover:border-[#722F45]'
                            }`}
                          >
                            {idx + 1}. {w.word}
                          </button>
                        );
                      })}
                    </div>

                    {/* Active Word Detail Card */}
                    <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#E8D5C4] space-y-2 text-[11px]">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-extrabold text-[#722F45]">
                              {activeVocabWord.word}
                            </span>
                            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white border border-[#D5A3AE]/60 text-[#6C555C]">
                              {activeVocabWord.partOfSpeech}
                            </span>
                            <span className="text-[10px] text-[#6C555C]">
                              ({activeVocabWord.pronunciation})
                            </span>
                          </div>
                          <p className="text-xs text-[#2D2226] font-medium mt-1">
                            <strong className="text-[#722F45]">Meaning:</strong> {activeVocabWord.simpleMeaning}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            speakEnglishText(
                              `${activeVocabWord.word}. ${activeVocabWord.simpleMeaning}. For example: ${activeVocabWord.practicalExample}`
                            )
                          }
                          className="px-2.5 py-1.5 rounded-lg bg-white border border-[#D5A3AE] text-[10px] font-bold text-[#722F45] hover:bg-[#E8D5C4]/40 flex items-center gap-1 shrink-0 cursor-pointer"
                          title="Hear pronunciation and example"
                        >
                          <Volume2 className="w-3 h-3" />
                          <span>Pronounce</span>
                        </button>
                      </div>

                      <p className="text-[#2D2226] bg-white p-2 rounded-lg border border-[#E8D5C4]">
                        <strong className="text-[#722F45]">Example:</strong> “{activeVocabWord.practicalExample}”
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div className="p-2 rounded-lg bg-white border border-[#E8D5C4]">
                          <p className="text-[10px] font-bold text-emerald-800 uppercase">Synonyms</p>
                          <p className="text-[11px] text-[#2D2226] mt-0.5">
                            {activeVocabWord.synonyms.join(', ')}
                          </p>
                        </div>
                        <div className="p-2 rounded-lg bg-white border border-[#E8D5C4]">
                          <p className="text-[10px] font-bold text-rose-800 uppercase">Antonyms</p>
                          <p className="text-[11px] text-[#2D2226] mt-0.5">
                            {activeVocabWord.antonyms.join(', ')}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Daily Word Usage Exercise */}
                    <div className="p-3 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/70 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <label className="text-[11px] font-bold text-[#722F45]">
                          Use “{activeVocabWord.word}” in a Sentence
                        </label>
                        <button
                          type="button"
                          onClick={() => toggleVoiceSpeechInput('vocabulary')}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold border flex items-center gap-1 cursor-pointer ${
                            isSpeechInputListening && speechInputTarget === 'vocabulary'
                              ? 'bg-rose-700 text-white border-rose-700'
                              : 'bg-white text-[#722F45] border-[#D5A3AE]'
                          }`}
                        >
                          {isSpeechInputListening && speechInputTarget === 'vocabulary' ? (
                            <>
                              <MicOff className="w-3 h-3" />
                              <span>Stop Mic</span>
                            </>
                          ) : (
                            <>
                              <Mic className="w-3 h-3" />
                              <span>Speak</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-[10px] text-[#6C555C]">{activeVocabWord.usagePrompt}</p>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={vocabSentenceDraft}
                          onChange={(e) => setVocabSentenceDraft(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && vocabSentenceDraft.trim()) {
                              e.preventDefault();
                              const sentence = vocabSentenceDraft.trim();
                              setVocabSentenceDraft('');
                              void sendEnglishCoachingTurn(sentence, 'vocab_usage', {
                                targetWord: activeVocabWord.word,
                                topicOverride: `Vocabulary Usage: ${activeVocabWord.word}`,
                              });
                            }
                          }}
                          placeholder={`Write or speak a sentence with "${activeVocabWord.word}"...`}
                          className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs text-[#2D2226] placeholder-[#8C7078] focus:outline-none focus:border-[#722F45]"
                        />
                        <button
                          type="button"
                          disabled={isTurnLoading || !vocabSentenceDraft.trim()}
                          onClick={() => {
                            const sentence = vocabSentenceDraft.trim();
                            if (!sentence) return;
                            setVocabSentenceDraft('');
                            void sendEnglishCoachingTurn(sentence, 'vocab_usage', {
                              targetWord: activeVocabWord.word,
                              topicOverride: `Vocabulary Usage: ${activeVocabWord.word}`,
                            });
                          }}
                          className="px-3 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-45 text-white text-xs font-bold cursor-pointer shrink-0"
                        >
                          Check
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Daily 5-Question Vocabulary Quiz */
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-[#722F45]">
                        Score:{' '}
                        {
                          activeVocabSet.words.filter(
                            (w) => vocabQuizAnswers[w.id] === w.quiz.correctIndex
                          ).length
                        }{' '}
                        / {activeVocabSet.words.length}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setVocabQuizAnswers({})}
                          className="text-[#6C555C] hover:text-[#722F45] font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <RefreshCw className="w-3 h-3" />
                          <span>Reset</span>
                        </button>
                        <button
                          type="button"
                          disabled={isTurnLoading}
                          onClick={() =>
                            sendEnglishCoachingTurn(
                              `Please give me an extra interactive vocabulary quiz question on today's 5 words: ${activeVocabSet.words
                                .map((w) => w.word)
                                .join(', ')}.`,
                              'vocab_quiz'
                            )
                          }
                          className="px-2 py-1 rounded-lg bg-[#722F45] text-white font-bold cursor-pointer disabled:opacity-50"
                        >
                          AI Bonus Quiz
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2.5 max-h-64 overflow-y-auto pr-0.5">
                      {activeVocabSet.words.map((w, qIdx) => {
                        const chosen = vocabQuizAnswers[w.id];
                        const isAnswered = chosen !== undefined;
                        return (
                          <div
                            key={w.id}
                            className="p-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8D5C4] space-y-1.5 text-[11px]"
                          >
                            <p className="font-bold text-[#2D2226]">
                              Q{qIdx + 1}. {w.quiz.question}
                            </p>
                            <div className="grid grid-cols-1 gap-1">
                              {w.quiz.options.map((opt, optIdx) => {
                                const isChosen = chosen === optIdx;
                                const isRight = optIdx === w.quiz.correctIndex;
                                let btnStyle =
                                  'bg-white border-[#D5A3AE]/60 text-[#2D2226] hover:border-[#722F45]';
                                if (isAnswered) {
                                  if (isRight) {
                                    btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
                                  } else if (isChosen) {
                                    btnStyle = 'bg-rose-50 border-rose-400 text-rose-900';
                                  } else {
                                    btnStyle = 'bg-white/70 border-[#E8D5C4] text-[#6C555C]';
                                  }
                                }
                                return (
                                  <button
                                    key={optIdx}
                                    type="button"
                                    disabled={isAnswered}
                                    onClick={() =>
                                      setVocabQuizAnswers((prev) => ({ ...prev, [w.id]: optIdx }))
                                    }
                                    className={`px-2.5 py-1.5 rounded-lg border text-left transition-colors cursor-pointer disabled:cursor-default ${btnStyle}`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                            {isAnswered && (
                              <p className="text-[10px] text-[#6C555C] pt-0.5">
                                <strong className="text-[#722F45]">Answer:</strong> {w.quiz.explanation}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Level & Voice */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#D5A3AE]/40">
              <div>
                <label className="text-xs font-bold text-[#4A383E] block mb-1.5">
                  {isInterviewActive ? 'Interview & English Level' : 'English Practice Level'}
                </label>
                <select
                  value={level}
                  disabled={isSessionActive}
                  onChange={(e) => setLevel(e.target.value as ProficiencyLevel)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs font-semibold text-[#2D2226] focus:outline-none focus:border-[#722F45] disabled:opacity-60"
                >
                  <option value="beginner">Beginner (Fundamentals &amp; Simple English)</option>
                  <option value="intermediate">Intermediate (Practical Scenarios &amp; Fluency)</option>
                  <option value="advanced">Advanced (Deep Technical &amp; Executive Polish)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-[#4A383E] block mb-1.5">
                  {isInterviewActive ? 'Interviewer Voice' : 'Live Coach Voice'}
                </label>
                <select
                  value={voiceName}
                  disabled={isSessionActive}
                  onChange={(e) => setVoiceName(e.target.value as VoiceName)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs font-semibold text-[#2D2226] focus:outline-none focus:border-[#722F45] disabled:opacity-60"
                >
                  {VOICES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label} — {v.tone}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Editable Topic Summary Bar */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#4A383E] block">
                Session Focus Summary
              </label>
              <input
                type="text"
                value={
                  isInterviewActive
                    ? interviewTrack === 'skills'
                      ? `Technical Interview on [${selectedSkills.join(', ')}] (${level.toUpperCase()})`
                      : `${effectiveCompanyName} — ${effectiveRole} (${effectiveDegree})`
                    : topic
                }
                disabled={isSessionActive}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Topic or scenario prompt..."
                maxLength={160}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs text-[#2D2226] placeholder-[#8C7078] focus:outline-none focus:border-[#722F45] disabled:opacity-60"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Live Transcript, Grammar Feedback & Practice Nudges */}
        <div className="lg:col-span-7 flex flex-col rounded-2xl bg-white border border-[#D5A3AE]/60 shadow-xs overflow-hidden min-h-[500px] max-h-[760px]">
          {/* Panel Header */}
          <div className="px-4 py-3 border-b border-[#E8D5C4] bg-[#FAF6F0] flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <Sparkles className="w-4 h-4 text-[#722F45] shrink-0" />
              <div className="min-w-0">
                <h2 className="text-xs sm:text-sm font-extrabold text-[#722F45] truncate">
                  {isInterviewActive
                    ? 'Live Interview & English Coaching Transcript'
                    : mode === 'conversation'
                    ? 'Spoken Conversation Coach Transcript'
                    : mode === 'grammar'
                    ? 'Grammar Correction & Practice Feedback'
                    : mode === 'vocabulary'
                    ? 'Daily Vocabulary Coach & Exercises'
                    : 'English Coaching Transcript'}
                </h2>
                <p className="text-[10px] text-[#6C555C] truncate">
                  {isInterviewActive
                    ? interviewTrack === 'skills'
                      ? `Technical Mock Interview • Skills: ${selectedSkills.join(', ')} (${level.toUpperCase()})${cvFileName ? ` • CV: ${cvFileName}` : ''}`
                      : `Company Interview • ${effectiveCompanyName} (${effectiveRole}, ${effectiveDegree})${cvFileName ? ` • CV: ${cvFileName}` : ''}`
                    : activeCategoryObj?.name ||
                      (mode === 'conversation'
                        ? `Scenario: ${activeSpokenScenario.title} (${level.toUpperCase()})`
                        : mode === 'grammar'
                        ? `Focus: ${activeGrammarTrack.title} (${level.toUpperCase()})`
                        : `Set ${activeVocabSet.setNumber}: ${activeVocabSet.theme}`)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              {isInterviewActive ? (
                <button
                  type="button"
                  onClick={() => setShowFeedbackModal((prev) => !prev)}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold text-[#722F45] bg-[#E8D5C4]/60 hover:bg-[#E8D5C4] flex items-center gap-1 cursor-pointer transition-colors"
                  title="View structured feedback guide"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Feedback Guide</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const next = !autoSpeakCoach;
                    setAutoSpeakCoach(next);
                    if (!next) stopSpeechOutput();
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                    autoSpeakCoach
                      ? 'text-[#722F45] bg-[#E8D5C4]/60 hover:bg-[#E8D5C4]'
                      : 'text-[#6C555C] bg-white border border-[#D5A3AE]/60'
                  }`}
                  title="Toggle spoken voice playback for coach replies"
                >
                  {autoSpeakCoach ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  <span>{autoSpeakCoach ? 'Voice On' : 'Voice Off'}</span>
                </button>
              )}
              {transcripts.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    stopSpeechOutput();
                    setTranscripts([]);
                  }}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-[#6C555C] hover:text-[#722F45] hover:bg-[#E8D5C4]/50 flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>

          {/* Feedback Guide Card (Collapsible — Interview Mode Only) */}
          {isInterviewActive && showFeedbackModal && (
            <div className="p-4 bg-[#FAF4EE] border-b border-[#D5A3AE] text-xs space-y-2 animate-fade-in shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 font-extrabold text-[#722F45]">
                  <Award className="w-4 h-4" />
                  <span>Interview Evaluation &amp; Feedback Rubric</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowFeedbackModal(false)}
                  className="p-1 text-[#6C555C] hover:text-[#722F45] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[#6C555C] text-[11px] leading-relaxed">
                During and at the end of your mock interview, your coach evaluates:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                <div className="p-2 rounded-lg bg-white border border-[#E8D5C4]">
                  <p className="font-bold text-[#722F45]">1. Questions &amp; Answer Quality</p>
                  <p className="text-[#6C555C] mt-0.5">Clarity, structure, and completeness across job-specific, HR, and situational questions.</p>
                </div>
                <div className="p-2 rounded-lg bg-white border border-[#E8D5C4]">
                  <p className="font-bold text-[#722F45]">2. Domain &amp; Skill Knowledge</p>
                  <p className="text-[#6C555C] mt-0.5">Practical grasp of your selected skills ({(interviewTrack === 'company' ? companySkills : selectedSkills).join(', ') || 'Role Basics'}).</p>
                </div>
                <div className="p-2 rounded-lg bg-white border border-[#E8D5C4]">
                  <p className="font-bold text-[#722F45]">3. Areas to Improve &amp; Revise</p>
                  <p className="text-[#6C555C] mt-0.5">Specific concepts, scenarios, or workplace skills to strengthen before real interviews.</p>
                </div>
                <div className="p-2 rounded-lg bg-white border border-[#E8D5C4]">
                  <p className="font-bold text-[#722F45]">4. English &amp; Communication</p>
                  <p className="text-[#6C555C] mt-0.5">Grammar polish, confident tone, and professional phrasing.</p>
                </div>
              </div>
            </div>
          )}

          {/* Transcript Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-white">
            {transcripts.length === 0 ? (
              isEnglishCoachingFocus ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-6 py-10 space-y-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE] text-[#722F45] flex items-center justify-center shadow-xs">
                    {mode === 'conversation' ? (
                      <MessageCircle className="w-6 h-6" />
                    ) : mode === 'grammar' ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <BookOpen className="w-6 h-6" />
                    )}
                  </div>
                  <div className="space-y-1.5 max-w-md">
                    <p className="text-sm font-bold text-[#722F45]">
                      {mode === 'conversation'
                        ? `Ready for Spoken Conversation: ${activeSpokenScenario.title}`
                        : mode === 'grammar'
                        ? `Ready for Grammar Practice: ${activeGrammarTrack.title}`
                        : `Ready for Today’s 5 Words: ${activeVocabSet.theme}`}
                    </p>
                    <p className="text-xs text-[#6C555C] leading-relaxed">
                      {mode === 'conversation'
                        ? 'Click Start Practice below, tap the microphone button to speak your answer, or click Start Live Voice Call above for real-time audio.'
                        : mode === 'grammar'
                        ? 'Enter or speak any sentence in the left panel to get a simple-English explanation, or start a practical grammar conversation with your coach.'
                        : 'Explore today’s 5 words, practise writing sentences with them, take the 5-question quiz, or start an interactive vocabulary session.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={isTurnLoading}
                    onClick={() => {
                      if (mode === 'conversation') {
                        void sendEnglishCoachingTurn(
                          `Please greet me and start our Spoken Conversation practice on "${activeSpokenScenario.title}". Ask me: ${activeSpokenScenario.starterQuestion}`,
                          'start_session',
                          { topicOverride: activeSpokenScenario.title }
                        );
                      } else if (mode === 'grammar') {
                        void sendEnglishCoachingTurn(activeGrammarTrack.conversationStarter, 'start_session', {
                          topicOverride: activeGrammarTrack.title,
                        });
                      } else {
                        void sendEnglishCoachingTurn(
                          `Please welcome me to today's Vocabulary Builder and teach the word "${activeVocabWord.word}" briefly with a simple example and one quick practice question.`,
                          'start_session',
                          { targetWord: activeVocabWord.word }
                        );
                      }
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-50 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-xs transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>
                      {mode === 'conversation'
                        ? 'Start Spoken Conversation'
                        : mode === 'grammar'
                        ? 'Start Grammar Practice'
                        : 'Start Vocabulary Session'}
                    </span>
                  </button>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center px-6 py-10 space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE] text-[#722F45] flex items-center justify-center shadow-xs">
                    {interviewTrack === 'company' ? <Building2 className="w-6 h-6" /> : <Code className="w-6 h-6" />}
                  </div>
                  <div className="space-y-1.5 max-w-md">
                    <p className="text-sm font-bold text-[#722F45]">
                      {isInterviewActive
                        ? 'Your Live Mock Interview Transcript Appears Here'
                        : 'Your Live Voice Coaching Transcript Appears Here'}
                    </p>
                    <p className="text-xs text-[#6C555C] leading-relaxed">
                      {!isInterviewActive ? (
                        <>
                          Click <strong>Start Live Voice Call</strong> above to begin speaking on{' '}
                          <strong>{topic || activeCategoryObj?.name || 'your selected topic'}</strong>.
                        </>
                      ) : interviewTrack === 'company' ? (
                        <>
                          Click <strong>Start Mock Interview</strong> above. Your interviewer will ask one question at a time for{' '}
                          <strong>{effectiveRole}</strong> at <strong>{effectiveCompanyName}</strong> ({effectiveDegree}) covering HR, situational, and skill-based questions.
                        </>
                      ) : (
                        <>
                          Click <strong>Start Mock Interview</strong> above. The AI interviewer will greet you and ask technical questions <strong>only on your selected skills</strong> ({selectedSkills.join(', ')}).
                        </>
                      )}
                    </p>
                    {isInterviewActive && (
                      <div className="p-2 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE] text-[11px] text-[#722F45] font-semibold mt-2">
                        {interviewTrack === 'company'
                          ? `${effectiveCompanyName} • ${effectiveRole} • ${experienceLevel.toUpperCase()}`
                          : `Interview Type: ${interviewType} • Level: ${level.toUpperCase()}`}
                        {cvFileName && (
                          <span className="block text-[10px] text-emerald-800 font-bold mt-1">
                            ✓ CV Linked: {cvFileName}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )
            ) : (
              transcripts.map((entry) => {
                const isUser = entry.speaker === 'user';
                return (
                  <div
                    key={entry.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed ${
                        isUser
                          ? 'bg-[#722F45] text-white rounded-tr-xs'
                          : 'bg-[#FAF6F0] text-[#2D2226] border border-[#E8D5C4] rounded-tl-xs'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-0.5">
                        <span
                          className={`block text-[10px] font-bold uppercase tracking-wider ${
                            isUser ? 'text-white/75' : 'text-[#722F45]'
                          }`}
                        >
                          {isUser
                            ? profile?.name || 'You'
                            : isInterviewActive
                            ? `AI Technical Interviewer (${interviewType.replace(' Mock Interview', '')})`
                            : mode === 'conversation'
                            ? 'Spoken English Coach'
                            : mode === 'grammar'
                            ? 'Grammar Coach'
                            : mode === 'vocabulary'
                            ? 'Vocabulary Coach'
                            : 'English Coach'}
                        </span>
                        {!isUser && (
                          <button
                            type="button"
                            onClick={() => speakEnglishText(entry.text)}
                            className="p-1 rounded-md text-[#722F45] hover:bg-[#E8D5C4]/50 cursor-pointer shrink-0"
                            title="Listen aloud"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <p className="whitespace-pre-wrap">{entry.text}</p>
                    </div>
                  </div>
                );
              })
            )}
            {isTurnLoading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-tl-xs px-4 py-2.5 bg-[#FAF6F0] border border-[#E8D5C4] text-xs text-[#722F45] font-semibold flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Coach is preparing helpful feedback...</span>
                </div>
              </div>
            )}
            <div ref={transcriptEndRef} />
          </div>

          {/* Quick Coaching Nudges & Voice/Text Input */}
          <div className="p-3 border-t border-[#E8D5C4] bg-[#FAF6F0] space-y-2.5 shrink-0">
            <div className="flex flex-wrap gap-1.5">
              {(isEnglishCoachingFocus
                ? ENGLISH_MODE_NUDGES[mode as 'conversation' | 'grammar' | 'vocabulary']
                : QUICK_NUDGES
              ).map((nudge) => (
                <button
                  key={nudge.label}
                  type="button"
                  disabled={
                    isEnglishCoachingFocus
                      ? isTurnLoading || status === 'connecting'
                      : !isSessionActive || status === 'connecting'
                  }
                  onClick={() => handleSendNudge(nudge.prompt)}
                  className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#E8D5C4]/50 border border-[#D5A3AE]/60 text-[11px] font-semibold text-[#722F45] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                >
                  {nudge.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSendTypedText} className="flex items-center gap-2">
              {isEnglishCoachingFocus && !isSessionActive && (
                <button
                  type="button"
                  disabled={isTurnLoading}
                  onClick={() => toggleVoiceSpeechInput('composer')}
                  className={`p-2.5 rounded-xl border cursor-pointer transition-colors shrink-0 ${
                    isSpeechInputListening && speechInputTarget === 'composer'
                      ? 'bg-rose-700 border-rose-700 text-white'
                      : 'bg-white border-[#D5A3AE]/70 text-[#722F45] hover:bg-[#E8D5C4]/40'
                  }`}
                  title={
                    isSpeechInputListening && speechInputTarget === 'composer'
                      ? 'Stop voice input'
                      : 'Speak your answer'
                  }
                >
                  {isSpeechInputListening && speechInputTarget === 'composer' ? (
                    <MicOff className="w-4 h-4" />
                  ) : (
                    <Mic className="w-4 h-4" />
                  )}
                </button>
              )}
              <input
                type="text"
                value={textInput}
                disabled={
                  isEnglishCoachingFocus
                    ? isTurnLoading || status === 'connecting'
                    : !isSessionActive || status === 'connecting'
                }
                onChange={(e) => setTextInput(e.target.value)}
                placeholder={
                  isSessionActive
                    ? 'Optionally type your answer or ask for feedback...'
                    : isEnglishCoachingFocus
                    ? 'Speak with the mic or type your English sentence / reply...'
                    : 'Start mock interview to begin speaking or testing...'
                }
                className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs text-[#2D2226] placeholder-[#8C7078] focus:outline-none focus:border-[#722F45] disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={
                  (isEnglishCoachingFocus
                    ? isTurnLoading || status === 'connecting'
                    : !isSessionActive || status === 'connecting') || !textInput.trim()
                }
                className="p-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-40 text-white cursor-pointer disabled:cursor-not-allowed transition-colors"
                title="Send answer or query"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
      )}
    </div>
  );
};
