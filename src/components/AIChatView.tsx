import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { 
  Send, Plus, Trash2, Copy, Check, RotateCw, Volume2, 
  Mic, MicOff, Camera, Upload, X, MessageSquare, 
  Sparkles, ChevronLeft, ChevronRight, AlertCircle, FileText,
  User, StopCircle, Globe, ShieldCheck, Paperclip, ExternalLink,
  CheckCircle2, Loader2, Calendar, Scale, Square, ChevronDown, ChevronUp,
  GraduationCap, Newspaper, BookOpen, KeyRound
} from 'lucide-react';
import { StudentProfile, AssessmentResult } from '../types';
import { storageService } from '../services/storageService';
import { authService } from '../services/authService';
import { BYOK_PROVIDER_CATALOG } from '../utils/geminiKeyValidation';
import { ByokSetupPrompt } from './ByokSetupPrompt';
import { extractAiErrorInfo, messageIndicatesApiSetup } from '../utils/byokUi';

export type AgentMode = 'student_mentor' | 'news_research';

export interface ChatAttachment {
  data?: string; // base64 data URL for images, PDFs, or DOCX
  textContent?: string; // extracted text for TXT / MD / CSV documents
  mimeType: string;
  fileName: string;
  kind: 'image' | 'pdf' | 'docx' | 'text';
  fileHash?: string; // server cache key so follow-up messages avoid re-sending heavy binaries
}

export interface AgentStepInfo {
  id: string;
  label: string;
  detail?: string;
  status: 'running' | 'done' | 'skipped';
}

export interface VerifiedSourceLink {
  title: string;
  url: string;
}

export interface StudyPlanArtifact {
  title: string;
  durationLabel: string;
  dailyHours?: string;
  days: Array<{
    day: string;
    focus: string;
    tasks: string[];
    outcome?: string;
  }>;
}

export interface ComparisonArtifact {
  title: string;
  criteria: string[];
  options: Array<{
    name: string;
    summary: string;
    keySkills: string[];
    difficulty?: string;
    bestFor?: string;
    highlights: Record<string, string>;
  }>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  image?: {
    data: string; // legacy image attachment support
    mimeType: string;
    fileName?: string;
  };
  attachment?: ChatAttachment;
  agentSteps?: AgentStepInfo[];
  sources?: VerifiedSourceLink[];
  studyPlan?: StudyPlanArtifact;
  comparison?: ComparisonArtifact;
  isError?: boolean;
  timestamp: number;
}

export interface ChatSession {
  id: string;
  title: string;
  agentType?: AgentMode; // 'student_mentor' or 'news_research' (defaults to 'student_mentor' for backwards-compatibility)
  createdAt: number;
  updatedAt: number;
  messages: ChatMessage[];
}

interface AIChatViewProps {
  profile: StudentProfile | null;
  assessmentResults?: AssessmentResult[];
  onOpenApiSettings?: () => void;
}

const createFreshChatSession = (agentType: AgentMode = 'student_mentor'): ChatSession => ({
  id: 'session-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
  title: 'New Chat',
  agentType,
  createdAt: Date.now(),
  updatedAt: Date.now(),
  messages: []
});

const PREFERRED_LANGUAGES = [
  { id: 'auto', label: 'Auto (Match My Language)', sttLang: 'en-IN' },
  { id: 'Simple English', label: 'Simple English', sttLang: 'en-IN' },
  { id: 'Hindi (हिंदी)', label: 'हिंदी (Hindi)', sttLang: 'hi-IN' },
  { id: 'Telugu (తెలుగు)', label: 'తెలుగు (Telugu)', sttLang: 'te-IN' },
  { id: 'Tamil (தமிழ்)', label: 'தமிழ் (Tamil)', sttLang: 'ta-IN' },
  { id: 'Hinglish (Hindi + English)', label: 'Hinglish (Hindi + English)', sttLang: 'hi-IN' },
  { id: 'Tenglish (Telugu + English)', label: 'Tenglish (Telugu + English)', sttLang: 'te-IN' },
  { id: 'Bengali (বাংলা)', label: 'বাংলা (Bengali)', sttLang: 'bn-IN' },
  { id: 'Marathi (मराठी)', label: 'मराठी (Marathi)', sttLang: 'mr-IN' },
  { id: 'Kannada (ಕನ್ನಡ)', label: 'ಕನ್ನಡ (Kannada)', sttLang: 'kn-IN' },
  { id: 'Malayalam (മലയാളം)', label: 'മലയാളം (Malayalam)', sttLang: 'ml-IN' },
  { id: 'Urdu (اردو)', label: 'اردو (Urdu)', sttLang: 'ur-IN' },
];

// Student AI Mentor Starter Suggestions (Academics, Study Plans, Career Guidance, Multilingual)
const QUICK_SUGGESTIONS = [
  {
    text: 'Create a 7-day study plan for my subjects and core job skills with daily tasks.',
    label: '7-Day Study Plan Agent',
  },
  {
    text: 'Research Data Analyst vs Financial Analyst careers and compare their required skills.',
    label: 'Career & Skill Comparison',
  },
  {
    text: 'Explain inflation in simple English with a practical everyday example.',
    label: 'Concept Explanation',
  },
  {
    text: 'What are the highest-paying entry level job roles for my degree and stream?',
    label: 'Career Guidance',
  },
  {
    text: 'न्यूटन के गति के तीनों नियम बहुत आसान हिंदी में रोज़मर्रा के उदाहरण के साथ समझाइए।',
    label: 'हिंदी (Hindi)',
  },
  {
    text: 'SQL మరియు Python నేర్చుకోవడం ఎలా మొదలుపెట్టాలో చాలా సులభమైన తెలుగులో ఉదాహరణతో చెప్పండి.',
    label: 'తెలుగు (Telugu)',
  },
];

// News & Research Agent Starter Suggestions (Live News, Tech Breakthroughs, Exam Updates, Academic Research)
const RESEARCH_SUGGESTIONS = [
  {
    text: 'What are the latest AI and technology research breakthroughs this week?',
    label: 'AI & Tech News',
  },
  {
    text: 'Top current affairs, economic updates, and policy changes in India right now.',
    label: 'Current Affairs & Economy',
  },
  {
    text: 'Latest notifications, exam dates, and admit card updates for JEE, NEET, GATE, and UPSC.',
    label: 'Exam & Admissions Live',
  },
  {
    text: 'Recent discoveries and scientific updates in space exploration and astronomy.',
    label: 'Space & Science Research',
  },
  {
    text: 'Latest developments in clean energy, electric vehicles, and climate technology.',
    label: 'Energy & Climate Tech',
  },
  {
    text: 'What are the current hiring trends and job market demands for Data Science and AI?',
    label: 'Career Market Trends',
  },
];

export const AIChatView: React.FC<AIChatViewProps> = ({
  profile,
  assessmentResults = [],
  onOpenApiSettings
}) => {
  const activeStudentId = storageService.getOrCreateStudentId(profile);
  const loadedStudentIdRef = useRef<string>(activeStudentId);

  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    const saved = storageService.getChatState(activeStudentId);
    if (saved && Array.isArray(saved.sessions) && saved.sessions.length > 0) {
      return saved.sessions;
    }
    return [createFreshChatSession('student_mentor')];
  });

  const [currentSessionId, setCurrentSessionId] = useState<string>(() => {
    const saved = storageService.getChatState(activeStudentId);
    if (saved?.currentSessionId && saved.sessions?.some((s: any) => s.id === saved.currentSessionId)) {
      return saved.currentSessionId;
    }
    return sessions[0]?.id || 'session-' + Date.now();
  });

  const [selectedAgent, setSelectedAgent] = useState<AgentMode>(() => {
    const saved = storageService.getChatState(activeStudentId)?.selectedAgent;
    return saved === 'news_research' || saved === 'student_mentor' ? saved : 'student_mentor';
  });

  const [preferredLanguage, setPreferredLanguage] = useState<string>(() => {
    return storageService.getChatState(activeStudentId)?.preferredLanguage || 'auto';
  });

  // UI state
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => (
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  ));

  // Streaming & Agent progress state
  const [streamingText, setStreamingText] = useState('');
  const [streamingSteps, setStreamingSteps] = useState<AgentStepInfo[]>([]);
  const [streamingSources, setStreamingSources] = useState<VerifiedSourceLink[]>([]);
  const [expandedStepsMsgIds, setExpandedStepsMsgIds] = useState<Record<string, boolean>>({});
  const [checkedPlanTasks, setCheckedPlanTasks] = useState<Record<string, boolean>>({});
  const abortControllerRef = useRef<AbortController | null>(null);

  // Attachment state (Image, PDF, DOCX, CV, or Text Document)
  const [attachedFile, setAttachedFile] = useState<ChatAttachment | null>(null);

  // Webcam modal state
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Speech-to-Text (STT) state & duplicate fix ref
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);
  const sttBaseTextRef = useRef('');

  // Text-to-Speech (TTS) state & voice duplication fix refs
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const speechTimeoutRef = useRef<any>(null);

  // Request lock to prevent duplicate sends / duplicate assistant messages
  const isSendingRef = useRef(false);

  // Copy status tracking
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const [copiedCodeIndex, setCopiedCodeIndex] = useState<string | null>(null);

  // Auto-scroll ref
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [activeProviderLabel, setActiveProviderLabel] = useState<string>(() => {
    const cached = authService.getCachedByokStatus();
    if (cached?.activeProvider && BYOK_PROVIDER_CATALOG[cached.activeProvider]) {
      return BYOK_PROVIDER_CATALOG[cached.activeProvider].shortName;
    }
    return 'AI Mentor';
  });

  useEffect(() => {
    return authService.subscribe(({ byokStatus }) => {
      if (byokStatus?.activeProvider && BYOK_PROVIDER_CATALOG[byokStatus.activeProvider]) {
        setActiveProviderLabel(BYOK_PROVIDER_CATALOG[byokStatus.activeProvider].shortName);
      } else {
        setActiveProviderLabel('AI Mentor');
      }
    });
  }, []);

  // Find active session & resolve current agent mode
  const activeSession =
    sessions.find(s => s.id === currentSessionId) ||
    sessions.find(s => (s.agentType || 'student_mentor') === selectedAgent) ||
    sessions[0];
  const currentAgentMode: AgentMode = activeSession?.agentType || selectedAgent || 'student_mentor';

  // Reload scoped chat sessions safely whenever active student profile changes
  useEffect(() => {
    if (loadedStudentIdRef.current === activeStudentId) return;
    const saved = storageService.getChatState(activeStudentId);
    const nextSessions =
      saved && Array.isArray(saved.sessions) && saved.sessions.length > 0
        ? saved.sessions
        : [createFreshChatSession('student_mentor')];
    const nextCurrentId =
      saved?.currentSessionId && nextSessions.some((s: any) => s.id === saved.currentSessionId)
        ? saved.currentSessionId
        : nextSessions[0].id;
    const nextAgent: AgentMode =
      saved?.selectedAgent === 'news_research' || saved?.selectedAgent === 'student_mentor'
        ? saved.selectedAgent
        : 'student_mentor';
    const nextLang = saved?.preferredLanguage || 'auto';

    setSessions(nextSessions);
    setCurrentSessionId(nextCurrentId);
    setSelectedAgent(nextAgent);
    setPreferredLanguage(nextLang);
    loadedStudentIdRef.current = activeStudentId;
  }, [activeStudentId]);

  // Save scoped chat sessions & settings without overwriting another student's data
  useEffect(() => {
    if (loadedStudentIdRef.current !== activeStudentId) return;
    const res = storageService.saveChatState(
      {
        sessions,
        currentSessionId,
        selectedAgent,
        preferredLanguage
      },
      activeStudentId
    );
    if (!res.ok && res.error) {
      setErrorBanner(res.error);
    }
  }, [sessions, currentSessionId, selectedAgent, preferredLanguage, activeStudentId]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeSession?.messages, isLoading]);

  // Handle textarea auto-resize
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 180)}px`;
    }
  }, [inputMessage]);

  // Attach live camera stream to video element once modal & stream are ready
  useEffect(() => {
    if (isCameraModalOpen && cameraStream && videoRef.current) {
      if (videoRef.current.srcObject !== cameraStream) {
        videoRef.current.srcObject = cameraStream;
      }
      void videoRef.current.play().catch(() => {});
    }
  }, [isCameraModalOpen, cameraStream]);

  // Close webcam stream on unmount or modal close
  useEffect(() => {
    if (!isCameraModalOpen && cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
  }, [isCameraModalOpen, cameraStream]);

  // Helper: Stop any running speech synthesis cleanly without duplicate queueing
  const stopSpeechPlayback = () => {
    if (speechTimeoutRef.current) {
      clearTimeout(speechTimeoutRef.current);
      speechTimeoutRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    activeUtteranceRef.current = null;
    setSpeakingMessageId(null);
  };

  // Clean up speech synthesis & recognition on unmount
  useEffect(() => {
    return () => {
      stopSpeechPlayback();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (_) {}
      }
    };
  }, []);

  // -------------------------------------------------------------
  // Agent & Session Management
  // -------------------------------------------------------------
  const handleCreateNewChat = (overrideAgent?: AgentMode) => {
    const targetAgent = overrideAgent || selectedAgent;
    const newSession: ChatSession = {
      id: 'session-' + Date.now(),
      title: targetAgent === 'news_research' ? 'New Research Thread' : 'New Chat',
      agentType: targetAgent,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      messages: []
    };
    setSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(newSession.id);
    setSelectedAgent(targetAgent);
    setInputMessage('');
    setAttachedFile(null);
    setErrorBanner(null);
    stopSpeechPlayback();
  };

  const handleSwitchAgent = (newMode: AgentMode) => {
    if (newMode === selectedAgent && currentAgentMode === newMode) return;
    setSelectedAgent(newMode);
    stopSpeechPlayback();

    // Find the most recent session belonging to the requested agent
    const matchingSession = sessions.find(s => (s.agentType || 'student_mentor') === newMode);
    if (matchingSession) {
      setCurrentSessionId(matchingSession.id);
    } else {
      handleCreateNewChat(newMode);
    }
  };

  const handleDeleteSession = (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    stopSpeechPlayback();
    if (sessions.length <= 1) {
      const freshId = 'session-' + Date.now();
      setSessions([{
        id: freshId,
        title: selectedAgent === 'news_research' ? 'New Research Thread' : 'New Chat',
        agentType: selectedAgent,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        messages: []
      }]);
      setCurrentSessionId(freshId);
      setErrorBanner(null);
      return;
    }
    const filtered = sessions.filter(s => s.id !== sessionId);
    setSessions(filtered);
    if (currentSessionId === sessionId) {
      const sameAgentSession = filtered.find(s => (s.agentType || 'student_mentor') === selectedAgent);
      setCurrentSessionId(sameAgentSession?.id || filtered[0]?.id || '');
    }
  };

  // -------------------------------------------------------------
  // File Upload (Images, PDF, DOCX, TXT/MD/CSV/JSON) & Webcam
  // -------------------------------------------------------------
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setErrorBanner(null);

    const lowerName = file.name.toLowerCase();
    const isImage = file.type.startsWith('image/');
    const isPdf = file.type === 'application/pdf' || lowerName.endsWith('.pdf');
    const isDocx =
      file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      lowerName.endsWith('.docx');
    const isText =
      file.type.startsWith('text/') ||
      lowerName.endsWith('.txt') ||
      lowerName.endsWith('.md') ||
      lowerName.endsWith('.csv') ||
      lowerName.endsWith('.json');

    if (!isImage && !isPdf && !isDocx && !isText) {
      setErrorBanner(
        'Please upload an Image (PNG/JPG/WEBP), PDF, Word (.docx), or Text file (.txt, .md, .csv, .json).'
      );
      return;
    }

    const maxBytes = isText ? 2 * 1024 * 1024 : 8 * 1024 * 1024;
    if (file.size > maxBytes) {
      setErrorBanner(
        `File "${file.name}" is too large. Please upload a file under ${isText ? '2 MB' : '8 MB'}.`
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      if (isText) {
        setAttachedFile({
          textContent: result.slice(0, 18000),
          mimeType: file.type || 'text/plain',
          fileName: file.name,
          kind: 'text',
        });
      } else {
        setAttachedFile({
          data: result,
          mimeType: isPdf
            ? 'application/pdf'
            : isDocx
            ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
            : file.type || 'image/png',
          fileName: file.name,
          kind: isPdf ? 'pdf' : isDocx ? 'docx' : 'image',
        });
      }
    };

    if (isText) {
      reader.readAsText(file);
    } else {
      reader.readAsDataURL(file);
    }
  };

  const handleStartCamera = async () => {
    setIsCameraModalOpen(true);
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment',
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
      });
      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.warn('Camera access error:', err);
      try {
        // Fallback to default user camera
        const fallbackStream = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 1280 }, height: { ideal: 720 } },
        });
        setCameraStream(fallbackStream);
        if (videoRef.current) {
          videoRef.current.srcObject = fallbackStream;
        }
      } catch (fallbackErr) {
        setCameraError('Camera access was blocked or is unavailable in this browser environment. You can upload an image file instead.');
      }
    }
  };

  const handleCapturePhoto = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    if (!video.videoWidth || !video.videoHeight) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.94);
      setAttachedFile({
        data: dataUrl,
        mimeType: 'image/jpeg',
        fileName: `camera_snapshot_${Date.now()}.jpg`,
        kind: 'image',
      });
    }
    // Stop camera stream & close modal
    if (cameraStream) {
      cameraStream.getTracks().forEach(t => t.stop());
      setCameraStream(null);
    }
    setIsCameraModalOpen(false);
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const clipboardData = e.clipboardData;
    if (!clipboardData) return;

    let pastedImageFile: File | null = null;
    if (clipboardData.items) {
      for (let i = 0; i < clipboardData.items.length; i++) {
        const item = clipboardData.items[i];
        if (item.kind === 'file' && item.type.startsWith('image/')) {
          pastedImageFile = item.getAsFile();
          if (pastedImageFile) break;
        }
      }
    }
    if (!pastedImageFile && clipboardData.files) {
      for (let i = 0; i < clipboardData.files.length; i++) {
        const f = clipboardData.files[i];
        if (f.type.startsWith('image/')) {
          pastedImageFile = f;
          break;
        }
      }
    }

    if (!pastedImageFile) return;

    const plainText = clipboardData.getData('text/plain');
    if (!plainText) {
      e.preventDefault();
    }

    setErrorBanner(null);
    const maxBytes = 8 * 1024 * 1024;
    if (pastedImageFile.size > maxBytes) {
      setErrorBanner('Pasted image is too large. Please use an image under 8 MB.');
      return;
    }

    const mime = pastedImageFile.type || 'image/png';
    const ext = mime.split('/')[1]?.replace(/[^a-z0-9]/gi, '') || 'png';
    const fileName =
      pastedImageFile.name && pastedImageFile.name !== 'image.png'
        ? pastedImageFile.name
        : `pasted_image_${Date.now()}.${ext}`;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      if (result) {
        setAttachedFile({
          data: result,
          mimeType: mime,
          fileName,
          kind: 'image',
        });
      }
    };
    reader.readAsDataURL(pastedImageFile);
  };

  // -------------------------------------------------------------
  // Voice Input (Speech-to-Text)
  // -------------------------------------------------------------
  const toggleSpeechRecognition = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setErrorBanner('Voice typing is not supported in this browser. Please use Chrome, Edge, or Safari, or type your message below.');
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (_) {}
      }
      setIsListening(false);
      return;
    }

    try {
      sttBaseTextRef.current = inputMessage;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      const langConfig = PREFERRED_LANGUAGES.find(l => l.id === preferredLanguage);
      recognition.lang = langConfig?.sttLang || 'en-IN';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        let finalTranscript = '';
        let interimTranscript = '';
        for (let i = 0; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        const speechChunk = (finalTranscript + (finalTranscript && interimTranscript ? ' ' : '') + interimTranscript).trim();
        const base = sttBaseTextRef.current.trim();
        if (speechChunk) {
          setInputMessage(base ? `${base} ${speechChunk}` : speechChunk);
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error('Failed to start speech recognition:', err);
      setIsListening(false);
    }
  };

  // -------------------------------------------------------------
  // Voice Output (Text-to-Speech) - Single Utterance Locking
  // -------------------------------------------------------------
  const handleToggleSpeech = (messageId: string, text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setErrorBanner('Read-aloud speech is not supported in this browser.');
      return;
    }

    // Toggle off if currently speaking this message
    if (speakingMessageId === messageId) {
      stopSpeechPlayback();
      return;
    }

    // Stop and flush previous utterance queue
    stopSpeechPlayback();

    // Clean markdown symbols for natural speech
    const cleanText = text
      .replace(/```[\s\S]*?```/g, 'Code block omitted.')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/[#*_~>]/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleanText) return;

    // Small delay ensures the browser audio pipeline has completely settled
    speechTimeoutRef.current = setTimeout(() => {
      try {
        const utterance = new SpeechSynthesisUtterance(cleanText);

        // Auto-detect language script for TTS voice accent
        if (/[\u0900-\u097F]/.test(cleanText)) {
          utterance.lang = 'hi-IN'; // Hindi
        } else if (/[\u0C00-\u0C7F]/.test(cleanText)) {
          utterance.lang = 'te-IN'; // Telugu
        } else if (/[\u0B80-\u0BFF]/.test(cleanText)) {
          utterance.lang = 'ta-IN'; // Tamil
        } else if (/[\u0980-\u09FF]/.test(cleanText)) {
          utterance.lang = 'bn-IN'; // Bengali
        } else if (/[\u0C80-\u0CFF]/.test(cleanText)) {
          utterance.lang = 'kn-IN'; // Kannada
        } else if (/[\u0D00-\u0D7F]/.test(cleanText)) {
          utterance.lang = 'ml-IN'; // Malayalam
        } else {
          utterance.lang = 'en-IN';
        }

        utterance.rate = 1.0;
        utterance.pitch = 1.0;

        utterance.onstart = () => {
          setSpeakingMessageId(messageId);
        };

        utterance.onend = () => {
          activeUtteranceRef.current = null;
          setSpeakingMessageId(null);
        };

        utterance.onerror = (e) => {
          console.warn('Speech synthesis error:', e);
          activeUtteranceRef.current = null;
          setSpeakingMessageId(null);
        };

        activeUtteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);
      } catch (err) {
        console.error('Speech synthesis initiation failed:', err);
        stopSpeechPlayback();
      }
    }, 50);
  };

  // -------------------------------------------------------------
  // Copy to Clipboard
  // -------------------------------------------------------------
  const safeCopyText = (text: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch {}
        document.body.removeChild(ta);
      });
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch {}
      document.body.removeChild(ta);
    }
  };

  const handleCopyMessage = (id: string, text: string) => {
    safeCopyText(text);
    setCopiedMessageId(id);
    setTimeout(() => {
      setCopiedMessageId(null);
    }, 2000);
  };

  const handleCopyCode = (code: string, idx: string) => {
    safeCopyText(code);
    setCopiedCodeIndex(idx);
    setTimeout(() => {
      setCopiedCodeIndex(null);
    }, 2000);
  };

  // -------------------------------------------------------------
  // Helper: Build Student Context & Serialized Conversation
  // -------------------------------------------------------------
  const buildStudentContextPayload = () =>
    storageService.getSafeAiStudentContext(profile, assessmentResults);

  const serializeMessagesForApi = (msgs: ChatMessage[]) => {
    const clean = msgs.filter(m => !m.isError).slice(-12);
    const lastIdx = clean.length - 1;
    return clean.map((m, idx) => ({
      role: m.role,
      content: m.content,
      attachment: m.attachment
        ? m.attachment.fileHash && idx < lastIdx
          ? {
              fileHash: m.attachment.fileHash,
              mimeType: m.attachment.mimeType,
              fileName: m.attachment.fileName,
              kind: m.attachment.kind,
            }
          : {
              fileHash: m.attachment.fileHash,
              data: idx === lastIdx || !m.attachment.fileHash ? m.attachment.data : undefined,
              textContent: idx === lastIdx || !m.attachment.fileHash ? m.attachment.textContent : undefined,
              mimeType: m.attachment.mimeType,
              fileName: m.attachment.fileName,
              kind: m.attachment.kind,
            }
        : m.image
        ? {
            data: m.image.data,
            mimeType: m.image.mimeType,
            fileName: m.image.fileName || 'image',
            kind: 'image' as const,
          }
        : undefined,
    }));
  };

  // -------------------------------------------------------------
  // SSE Streaming Helper for AI Agent
  // -------------------------------------------------------------
  const streamAgentResponse = async (
    sessionId: string,
    messagesPayload: ChatMessage[],
    latestUserMsgId?: string
  ) => {
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setStreamingText('');
    setStreamingSteps([]);
    setStreamingSources([]);

    let localText = '';
    let localSteps: AgentStepInfo[] = [];
    let localSources: VerifiedSourceLink[] = [];
    let localPlan: StudyPlanArtifact | undefined;
    let localComparison: ComparisonArtifact | undefined;

    const response = await fetch('/api/chat/stream', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        messages: serializeMessagesForApi(messagesPayload),
        studentContext: buildStudentContextPayload(),
        preferredLanguage,
        agentMode: currentAgentMode,
      }),
    });

    const contentType = response.headers.get('content-type') || '';
    if (!response.ok || !contentType.includes('text/event-stream') || !response.body) {
      let data: any = {};
      if (contentType.includes('application/json')) {
        data = await response.json();
      } else {
        const txt = await response.text();
        data = { error: txt.slice(0, 180) || 'Failed to get a response from the AI Agent.' };
      }
      if (response.status === 429 || data.isQuotaExceeded) {
        throw new Error(
          data.error ||
            `Your connected ${activeProviderLabel} API key reached its quota or rate limit. Please wait a few seconds and click Retry, or check your provider quota in Account Settings → API Configuration.`
        );
      }
      const parsed = extractAiErrorInfo(
        response.status,
        data,
        'Failed to connect to the AI Agent.'
      );
      throw new Error(parsed.message);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    const handleParsedEvent = (evt: any) => {
      if (!evt || typeof evt !== 'object') return;
      if (evt.type === 'chunk' && typeof evt.text === 'string') {
        localText += evt.text;
        setStreamingText(localText);
      } else if (evt.type === 'step' && evt.step) {
        const s: AgentStepInfo = evt.step;
        const idx = localSteps.findIndex(item => item.id === s.id);
        if (idx >= 0) {
          localSteps = localSteps.map((item, i) => (i === idx ? s : item));
        } else {
          localSteps = [...localSteps, s];
        }
        setStreamingSteps(localSteps);
      } else if (evt.type === 'sources' && Array.isArray(evt.sources)) {
        localSources = evt.sources;
        setStreamingSources(localSources);
      } else if (evt.type === 'study_plan' && evt.studyPlan) {
        localPlan = evt.studyPlan;
      } else if (evt.type === 'comparison' && evt.comparison) {
        localComparison = evt.comparison;
      } else if (evt.type === 'file_cached' && evt.fileHash && latestUserMsgId) {
        // Stamp fileHash on the user message attachment so follow-ups reuse server cache
        setSessions(prev =>
          prev.map(s =>
            s.id === sessionId
              ? {
                  ...s,
                  messages: s.messages.map(m =>
                    m.id === latestUserMsgId && m.attachment
                      ? { ...m, attachment: { ...m.attachment, fileHash: evt.fileHash } }
                      : m
                  ),
                }
              : s
          )
        );
      } else if (evt.type === 'done') {
        if (typeof evt.reply === 'string' && evt.reply.trim()) {
          localText = evt.reply;
        }
        if (Array.isArray(evt.sources)) localSources = evt.sources;
        if (Array.isArray(evt.agentSteps)) localSteps = evt.agentSteps;
        if (evt.studyPlan) localPlan = evt.studyPlan;
        if (evt.comparison) localComparison = evt.comparison;
      } else if (evt.type === 'error') {
        throw new Error(evt.error || 'AI Agent encountered an error.');
      }
    };

    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n\n');
        buffer = lines.pop() || '';
        for (const block of lines) {
          const dataLine = block
            .split('\n')
            .find(l => l.startsWith('data:'));
          if (!dataLine) continue;
          const jsonStr = dataLine.slice(5).trim();
          if (!jsonStr) continue;
          const parsed = JSON.parse(jsonStr);
          handleParsedEvent(parsed);
        }
      }
    } catch (readErr: any) {
      if (readErr?.name === 'AbortError') {
        return {
          reply: localText.trim() ? `${localText.trim()}\n\n*(Stopped)*` : '',
          sources: localSources,
          agentSteps: localSteps,
          studyPlan: localPlan,
          comparison: localComparison,
          wasAborted: true,
        };
      }
      throw readErr;
    }

    return {
      reply: localText || 'I am ready to help you. What would you like to learn next?',
      sources: localSources,
      agentSteps: localSteps,
      studyPlan: localPlan,
      comparison: localComparison,
      wasAborted: false,
    };
  };

  const handleStopStreaming = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  };

  // -------------------------------------------------------------
  // Send Message / Call PathFinder AI Agent (SSE Stream)
  // -------------------------------------------------------------
  const handleSendMessage = async (customPrompt?: string) => {
    if (isSendingRef.current || isLoading) return;
    const textToSend = (customPrompt !== undefined ? customPrompt : inputMessage).trim();
    if (!textToSend && !attachedFile) return;

    isSendingRef.current = true;
    stopSpeechPlayback();
    setErrorBanner(null);

    const activeAttachment = attachedFile ? { ...attachedFile } : undefined;

    // Build user message
    const userMessage: ChatMessage = {
      id: 'msg-' + Date.now(),
      role: 'user',
      content: textToSend || (
        activeAttachment?.kind === 'pdf' ||
        activeAttachment?.kind === 'docx' ||
        activeAttachment?.kind === 'text'
          ? `Please analyze "${activeAttachment.fileName}" and explain the key points in simple words.`
          : 'Please explain what is in this image step-by-step.'
      ),
      attachment: activeAttachment,
      timestamp: Date.now(),
    };

    // Auto-generate title from first message
    const isFirstMessage = activeSession.messages.length === 0;
    let newTitle = activeSession.title;
    if (isFirstMessage) {
      newTitle = textToSend
        ? textToSend.slice(0, 34) + (textToSend.length > 34 ? '...' : '')
        : activeAttachment?.fileName?.slice(0, 34) || (currentAgentMode === 'news_research' ? 'Research Topic' : 'Document Review');
    }

    const updatedMessages = [...activeSession.messages, userMessage];

    // Update active session locally
    setSessions(prev =>
      prev.map(s =>
        s.id === activeSession.id
          ? {
              ...s,
              title: newTitle,
              updatedAt: Date.now(),
              messages: updatedMessages,
            }
          : s
      )
    );

    setInputMessage('');
    setAttachedFile(null);
    setIsLoading(true);

    try {
      const result = await streamAgentResponse(activeSession.id, updatedMessages, userMessage.id);

      if (result.wasAborted && !result.reply.trim()) {
        return;
      }

      const assistantMessage: ChatMessage = {
        id: 'msg-' + (Date.now() + 1),
        role: 'assistant',
        content: result.reply,
        agentSteps: result.agentSteps.length > 0 ? result.agentSteps : undefined,
        sources: result.sources.length > 0 ? result.sources : undefined,
        studyPlan: result.studyPlan,
        comparison: result.comparison,
        timestamp: Date.now(),
      };

      setSessions(prev =>
        prev.map(s =>
          s.id === activeSession.id
            ? {
                ...s,
                updatedAt: Date.now(),
                messages: [...s.messages.filter(m => m.id !== assistantMessage.id), assistantMessage],
              }
            : s
        )
      );
    } catch (err: any) {
      if (err?.name === 'AbortError') {
        return;
      }

      console.error('Chat error:', err);
      const errMsg = err?.message || 'Something went wrong. Please try again.';
      setErrorBanner(errMsg);

      const fallbackAssistantMessage: ChatMessage = {
        id: 'msg-err-' + Date.now(),
        role: 'assistant',
        isError: true,
        content: `**Unable to complete request:** ${errMsg}\n\n*Click **Retry** above or **Regenerate** below to try again.*`,
        timestamp: Date.now(),
      };

      setSessions(prev =>
        prev.map(s =>
          s.id === activeSession.id
            ? {
                ...s,
                updatedAt: Date.now(),
                messages: [...s.messages, fallbackAssistantMessage],
              }
            : s
        )
      );
    } finally {
      isSendingRef.current = false;
      abortControllerRef.current = null;
      setIsLoading(false);
      setStreamingText('');
      setStreamingSteps([]);
      setStreamingSources([]);
    }
  };

  // -------------------------------------------------------------
  // Regenerate Response
  // -------------------------------------------------------------
  const handleRegenerate = async () => {
    if (isSendingRef.current || isLoading || activeSession.messages.length === 0) return;

    const messagesForApi = [...activeSession.messages];
    while (
      messagesForApi.length > 0 &&
      (messagesForApi[messagesForApi.length - 1].role === 'assistant' ||
        messagesForApi[messagesForApi.length - 1].isError)
    ) {
      messagesForApi.pop();
    }

    if (messagesForApi.length === 0) return;

    isSendingRef.current = true;
    stopSpeechPlayback();
    setIsLoading(true);
    setErrorBanner(null);

    setSessions(prev =>
      prev.map(s =>
        s.id === activeSession.id
          ? {
              ...s,
              updatedAt: Date.now(),
              messages: messagesForApi,
            }
          : s
      )
    );

    try {
      const latestUserId = [...messagesForApi].reverse().find(m => m.role === 'user')?.id;
      const result = await streamAgentResponse(activeSession.id, messagesForApi, latestUserId);

      if (result.wasAborted && !result.reply.trim()) {
        return;
      }

      const assistantMessage: ChatMessage = {
        id: 'msg-' + Date.now(),
        role: 'assistant',
        content: result.reply,
        agentSteps: result.agentSteps.length > 0 ? result.agentSteps : undefined,
        sources: result.sources.length > 0 ? result.sources : undefined,
        studyPlan: result.studyPlan,
        comparison: result.comparison,
        timestamp: Date.now(),
      };

      setSessions(prev =>
        prev.map(s =>
          s.id === activeSession.id
            ? {
                ...s,
                updatedAt: Date.now(),
                messages: [...s.messages, assistantMessage],
              }
            : s
        )
      );
    } catch (err: any) {
      if (err?.name !== 'AbortError') {
        setErrorBanner(err.message || 'Failed to regenerate answer.');
      }
    } finally {
      isSendingRef.current = false;
      abortControllerRef.current = null;
      setIsLoading(false);
      setStreamingText('');
      setStreamingSteps([]);
      setStreamingSources([]);
    }
  };

  return (
    <div className="flex h-[calc(100dvh-4rem)] sm:h-[calc(100dvh-5rem)] overflow-hidden bg-[#FAF6F0] text-[#2D2226] relative">
      {/* Mobile Sidebar Backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* --------------------------------------------------------- */}
      {/* LEFT SIDEBAR: Chat History & New Chat                     */}
      {/* --------------------------------------------------------- */}
      <aside
        className={`${
          isSidebarOpen
            ? 'fixed md:static inset-y-0 left-0 w-72 translate-x-0 border-r'
            : 'fixed md:static inset-y-0 left-0 w-72 -translate-x-full md:translate-x-0 md:w-0 md:border-r-0'
        } transition-all duration-200 ease-in-out shrink-0 bg-[#F4EBE1] border-[#D5A3AE]/50 flex flex-col z-30 md:z-20 overflow-hidden select-none h-full shadow-xl md:shadow-none`}
      >
        {/* New Chat Button */}
        {/* Agent Switcher Tabs in Sidebar */}
        <div className="grid grid-cols-2 p-1.5 m-2.5 bg-[#E8D5C4]/70 rounded-xl border border-[#D5A3AE]/50 text-xs gap-1">
          <button
            type="button"
            onClick={() => handleSwitchAgent('student_mentor')}
            className={`py-1.5 px-2 rounded-lg font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              selectedAgent === 'student_mentor'
                ? 'bg-[#722F45] text-white shadow-xs'
                : 'text-[#722F45] hover:bg-[#FAF6F0]'
            }`}
            title="Switch to Student AI Mentor"
          >
            <GraduationCap className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Student Mentor</span>
          </button>
          <button
            type="button"
            onClick={() => handleSwitchAgent('news_research')}
            className={`py-1.5 px-2 rounded-lg font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              selectedAgent === 'news_research'
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'text-emerald-900 hover:bg-emerald-100/60'
            }`}
            title="Switch to News & Research Agent"
          >
            <Newspaper className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">News & Research</span>
          </button>
        </div>

        {/* New Chat Button */}
        <div className="px-3 pb-2.5 pt-0.5 border-b border-[#D5A3AE]/40">
          <button
            onClick={() => handleCreateNewChat(selectedAgent)}
            className={`w-full py-2.5 px-3.5 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer ${
              selectedAgent === 'news_research'
                ? 'bg-emerald-800 hover:bg-emerald-900'
                : 'bg-[#722F45] hover:bg-[#5C2436]'
            }`}
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>{selectedAgent === 'news_research' ? 'New Research Thread' : 'New Chat'}</span>
          </button>
        </div>

        {/* Sessions List (Filtered by selected agent) */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#722F45]/70 flex items-center justify-between">
            <span>{selectedAgent === 'news_research' ? 'Research Threads' : 'Mentor Conversations'}</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-[#E8D5C4] text-[#722F45] font-semibold">
              {sessions.filter(s => (s.agentType || 'student_mentor') === selectedAgent).length}
            </span>
          </div>

          {sessions
            .filter(s => (s.agentType || 'student_mentor') === selectedAgent)
            .map(s => {
              const isActive = s.id === activeSession.id;
              const isNewsAgent = s.agentType === 'news_research';
              return (
                <div
                  key={s.id}
                  onClick={() => {
                    setCurrentSessionId(s.id);
                    if (window.innerWidth < 768) setIsSidebarOpen(false);
                  }}
                  className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-xs cursor-pointer transition-all ${
                    isActive
                      ? isNewsAgent
                        ? 'bg-emerald-100 text-emerald-950 font-semibold shadow-xs border border-emerald-300'
                        : 'bg-[#E8D5C4] text-[#722F45] font-semibold shadow-xs border border-[#D5A3AE]/60'
                      : isNewsAgent
                      ? 'text-emerald-900 hover:bg-emerald-50'
                      : 'text-[#4A383E] hover:bg-[#E8D5C4]/50'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {isNewsAgent ? (
                      <Newspaper className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-emerald-800' : 'text-emerald-700'}`} />
                    ) : (
                      <GraduationCap className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#722F45]' : 'text-[#8C7078]'}`} />
                    )}
                    <span className="truncate max-w-[150px]">{s.title || 'Untitled Thread'}</span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => handleDeleteSession(s.id, e)}
                    title="Delete thread"
                    aria-label="Delete thread"
                    className="opacity-75 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 hover:text-red-600 p-1.5 rounded transition-opacity cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}

          {sessions.filter(s => (s.agentType || 'student_mentor') === selectedAgent).length === 0 && (
            <div className="p-4 text-center text-xs text-[#8C7078] space-y-2">
              <p>No saved {selectedAgent === 'news_research' ? 'research threads' : 'mentor chats'} yet.</p>
              <button
                type="button"
                onClick={() => handleCreateNewChat(selectedAgent)}
                className={`text-[11px] font-bold underline cursor-pointer ${
                  selectedAgent === 'news_research' ? 'text-emerald-800' : 'text-[#722F45]'
                }`}
              >
                Start a {selectedAgent === 'news_research' ? 'research thread' : 'chat'}
              </button>
            </div>
          )}
        </div>

        {/* Profile Context Indicator at Bottom */}
        {profile && (
          <div className="p-3 border-t border-[#D5A3AE]/40 bg-[#EDE0D4] text-xs">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#722F45] text-white flex items-center justify-center font-bold text-xs">
                {profile.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-[#722F45] truncate text-[11px]">{profile.name}</p>
                <p className="text-[10px] text-[#6C555C] truncate">
                  {profile.specialization || profile.streamOrGroup || profile.educationLevel}
                </p>
              </div>
            </div>
            <div className="mt-2 text-[10px] text-[#722F45]/80 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#722F45]" />
              <span>Context synced with {activeProviderLabel}</span>
            </div>
          </div>
        )}
      </aside>

      {/* --------------------------------------------------------- */}
      {/* MAIN CHAT AREA                                            */}
      {/* --------------------------------------------------------- */}
      <section className="flex-1 flex flex-col min-w-0 relative bg-white">
        
        {/* Top Header Bar */}
        <header className="min-h-14 py-2 border-b border-[#E8D5C4] px-3 sm:px-4 flex flex-wrap items-center justify-between gap-2 bg-white/90 backdrop-blur-xs sticky top-0 z-10 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <button
              onClick={() => setIsSidebarOpen(prev => !prev)}
              className="p-2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg text-[#722F45] hover:bg-[#FAF6F0] transition-colors cursor-pointer shrink-0"
              title={isSidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
              aria-label={isSidebarOpen ? 'Hide chat history' : 'Show chat history'}
            >
              {isSidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
            <div className="flex items-center gap-2 min-w-0">
              <div className={`w-8 h-8 rounded-lg ${currentAgentMode === 'news_research' ? 'bg-emerald-800' : 'bg-[#722F45]'} text-white flex items-center justify-center font-semibold text-xs shadow-xs shrink-0`}>
                {currentAgentMode === 'news_research' ? <Newspaper className="w-4 h-4" /> : <GraduationCap className="w-4 h-4" />}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-sm font-bold text-[#722F45] leading-tight truncate">
                    {activeSession?.title && activeSession.title !== 'New Chat' && activeSession.title !== 'New Research Thread'
                      ? activeSession.title
                      : currentAgentMode === 'news_research'
                      ? 'PathFinder News & Research Agent'
                      : 'PathFinder Student AI Mentor'}
                  </h1>
                  <span className={`text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded-full ${
                    currentAgentMode === 'news_research'
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : 'bg-[#F2E8DC] text-[#722F45] border border-[#D5A3AE]/50'
                  }`}>
                    {currentAgentMode === 'news_research' ? 'Live News & Research' : 'Academic Mentor'}
                  </span>
                </div>
                <p className="text-[10px] text-[#6C555C] truncate">
                  {currentAgentMode === 'news_research'
                    ? 'Verified Live Search • Scientific Breakthroughs • Exam Notifications • Current Affairs'
                    : 'Live Web Search • Study Plans • Career Comparison • Docs (PDF/DOCX)'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Agent Mode Toggle Switcher */}
            <div className="flex items-center bg-[#FAF6F0] p-1 rounded-xl border border-[#D5A3AE]/60">
              <button
                type="button"
                onClick={() => handleSwitchAgent('student_mentor')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  currentAgentMode === 'student_mentor'
                    ? 'bg-[#722F45] text-white shadow-xs'
                    : 'text-[#722F45] hover:bg-[#E8D5C4]/50'
                }`}
                title="Switch to Student AI Mentor"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Student AI Mentor</span>
                <span className="sm:hidden">Mentor</span>
              </button>
              <button
                type="button"
                onClick={() => handleSwitchAgent('news_research')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  currentAgentMode === 'news_research'
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'text-emerald-900 hover:bg-emerald-100/60'
                }`}
                title="Switch to News & Research Agent"
              >
                <Newspaper className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">News & Research Agent</span>
                <span className="sm:hidden">News & Research</span>
              </button>
            </div>

            {/* Preferred Language Selector */}
            <div className="hidden lg:flex items-center gap-1.5 bg-[#FAF6F0] border border-[#D5A3AE]/60 rounded-lg px-2 py-1">
              <Globe className="w-3.5 h-3.5 text-[#722F45] shrink-0" />
              <select
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value)}
                aria-label="Preferred response language"
                title="Change preferred response language anytime"
                className="bg-transparent text-[11px] font-semibold text-[#722F45] focus:outline-hidden cursor-pointer max-w-[130px]"
              >
                {PREFERRED_LANGUAGES.map((lang) => (
                  <option key={lang.id} value={lang.id}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => handleCreateNewChat(currentAgentMode)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#722F45] bg-[#FAF6F0] hover:bg-[#E8D5C4]/50 border border-[#D5A3AE]/50 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Chat</span>
            </button>
          </div>
        </header>

        {/* Pre-flight BYOK Notice when student has not yet connected their active AI provider key */}
        <ByokSetupPrompt onOpenApiSettings={onOpenApiSettings} className="m-3 mb-0 shrink-0" />

        {/* Error Notification Banner */}
        {errorBanner && (
          <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
              <span>{errorBanner}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {onOpenApiSettings && messageIndicatesApiSetup(errorBanner) && (
                <button
                  type="button"
                  onClick={onOpenApiSettings}
                  className="px-2.5 py-1 rounded-md bg-[#722F45] hover:bg-[#5C2436] text-white font-bold text-[11px] shadow-xs cursor-pointer flex items-center gap-1"
                >
                  <KeyRound className="w-3 h-3" />
                  <span>API Configuration</span>
                </button>
              )}
              <button
                onClick={handleRegenerate}
                className="px-2.5 py-1 rounded-md bg-amber-700 hover:bg-amber-800 text-white font-bold text-[11px] shadow-xs cursor-pointer flex items-center gap-1"
              >
                <RotateCw className="w-3 h-3" />
                <span>Retry</span>
              </button>
              <button
                onClick={() => setErrorBanner(null)}
                className="p-1 text-amber-700 hover:text-amber-900 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Messages Stream Container */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {activeSession.messages.length === 0 ? (
            /* Empty State / Welcome Screen */
            <div className="max-w-2xl mx-auto py-6 sm:py-10 text-center space-y-5">
              {currentAgentMode === 'news_research' ? (
                /* News & Research Agent Empty State */
                <>
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-800 text-white flex items-center justify-center shadow-md">
                    <Newspaper className="w-7 h-7 stroke-[1.8]" />
                  </div>
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                      <Globe className="w-3.5 h-3.5" />
                      <span>Live Grounded News & Research Specialist</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 font-serif-accent">
                      News & Research Agent
                    </h2>
                    <p className="text-xs sm:text-sm text-[#54605C] max-w-xl mx-auto leading-relaxed">
                      Investigate breaking news, current affairs, science & technology updates, competitive exam notifications (JEE, NEET, GATE, UPSC), and policy shifts. Grounded in real-time web search with verified sources, dates, and publishers.
                    </p>
                  </div>

                  {/* Verification Guarantee Chip */}
                  <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-2xl text-[11px] text-emerald-900 max-w-xl mx-auto flex items-center justify-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span><strong>Fact-First Principle:</strong> Cites actual reporting outlets and dates. Never hallucinates news headlines or unverified links.</span>
                  </div>

                  {/* Upload Research Document / PDF Shortcut */}
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-xs font-bold text-emerald-900 inline-flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <Paperclip className="w-3.5 h-3.5" />
                      <span>Upload Research Paper, Article or Document (PDF, DOCX, TXT)</span>
                    </button>
                  </div>

                  {/* Quick Research Suggestions */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-left">
                    {RESEARCH_SUGGESTIONS.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(item.text)}
                        className="p-3.5 rounded-2xl bg-white hover:bg-emerald-50/60 border border-emerald-200 hover:border-emerald-500 text-xs text-[#2D2226] transition-all text-left group shadow-2xs cursor-pointer flex flex-col justify-between"
                      >
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 mb-1">
                          {item.label}
                        </span>
                        <span className="line-clamp-2 text-[#2D2226] group-hover:text-emerald-900 font-medium">
                          {item.text}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                /* Student AI Mentor Empty State */
                <>
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-[#722F45] text-white flex items-center justify-center shadow-md">
                    <GraduationCap className="w-7 h-7 stroke-[1.8]" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#722F45] font-serif-accent">
                      Your PathFinder Student AI Mentor
                    </h2>
                    <p className="text-xs sm:text-sm text-[#6C555C] max-w-xl mx-auto leading-relaxed">
                      Ask doubts from Class 11–12 Intermediate, BBA, B.Com, B.Sc, BCA, B.Tech, BA, or MBA. Get help with Excel, SQL, Python, Power BI, Finance, Careers, or upload your CV/notes — explained in simple English or your own language.
                    </p>
                  </div>

                  {/* Interactive Language Quick-Switch Pills */}
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#8C7078]">
                      Tap to choose language (or just type in any language)
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                      {PREFERRED_LANGUAGES.slice(0, 8).map(lang => {
                        const isSelected = preferredLanguage === lang.id;
                        return (
                          <button
                            key={lang.id}
                            type="button"
                            onClick={() => setPreferredLanguage(lang.id)}
                            className={`px-2.5 py-1 rounded-full border text-[11px] font-medium transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#722F45] text-white border-[#722F45]'
                                : 'bg-[#FAF6F0] border-[#D5A3AE]/50 text-[#722F45] hover:bg-[#E8D5C4]/60'
                            }`}
                          >
                            {lang.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Upload CV / Document Shortcut */}
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 rounded-xl bg-[#F9ECE0] hover:bg-[#E8D5C4] border border-[#D5A3AE] text-xs font-bold text-[#722F45] inline-flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <Paperclip className="w-3.5 h-3.5" />
                      <span>Upload CV / Resume or Study Document (PDF, DOCX, TXT, Image)</span>
                    </button>
                  </div>

                  {/* Quick Starter Suggestions */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-left">
                    {QUICK_SUGGESTIONS.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(item.text)}
                        className="p-3.5 rounded-2xl bg-[#FAF6F0] hover:bg-[#F2E8DC] border border-[#E8D5C4] hover:border-[#722F45]/30 text-xs text-[#2D2226] transition-all text-left group shadow-2xs cursor-pointer flex flex-col justify-between"
                      >
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] mb-1">
                          {item.label}
                        </span>
                        <span className="line-clamp-2 text-[#4A383E] group-hover:text-[#722F45] font-medium">
                          {item.text}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          ) : (
            /* Render Messages */
            <div className="max-w-3xl mx-auto space-y-6">
              {activeSession.messages.map((msg, index) => {
                const isUser = msg.role === 'user';
                const isSpeaking = speakingMessageId === msg.id;

                return (
                  <div
                    key={msg.id}
                    className={`flex gap-3 sm:gap-4 ${
                      isUser ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {/* Assistant Avatar */}
                    {!isUser && (
                      <div className={`w-8 h-8 rounded-xl ${currentAgentMode === 'news_research' ? 'bg-emerald-800' : 'bg-[#722F45]'} text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs mt-1`}>
                        {currentAgentMode === 'news_research' ? <Newspaper className="w-4 h-4" /> : 'AI'}
                      </div>
                    )}

                    {/* Message Bubble Content */}
                    <div
                      className={`${
                        (msg.attachment?.kind === 'image' && msg.attachment?.data) || msg.image?.data
                          ? 'max-w-[92%] sm:max-w-[82%]'
                          : 'max-w-[88%] sm:max-w-[78%]'
                      } min-w-0 overflow-hidden break-words rounded-2xl p-3.5 sm:p-5 text-sm leading-relaxed ${
                        isUser
                          ? 'bg-[#722F45] text-white rounded-tr-xs shadow-xs'
                          : 'bg-[#FAF6F0] text-[#2D2226] border border-[#E8D5C4] rounded-tl-xs shadow-2xs'
                      }`}
                    >
                      {/* Attached File / Image Preview (if any) */}
                      {(msg.attachment || msg.image) && (() => {
                        const att = msg.attachment;
                        const legacyImg = msg.image;
                        if (att && (att.kind === 'pdf' || att.kind === 'docx' || att.kind === 'text')) {
                          return (
                            <div
                              className={`mb-3 px-3 py-2 rounded-xl border flex items-center gap-2.5 text-xs ${
                                isUser
                                  ? 'bg-white/10 border-white/25 text-white'
                                  : 'bg-white border-[#D5A3AE]/60 text-[#722F45]'
                              }`}
                            >
                              <FileText className="w-4 h-4 shrink-0" />
                              <div className="min-w-0">
                                <p className="font-semibold truncate">{att.fileName}</p>
                                <p className={`text-[10px] ${isUser ? 'text-white/75' : 'text-[#6C555C]'}`}>
                                  {att.kind === 'pdf'
                                    ? 'PDF Document'
                                    : att.kind === 'docx'
                                    ? 'Word Document (DOCX)'
                                    : 'Text Document'}{' '}
                                  &bull; {att.fileHash ? 'Cached for fast follow-ups' : 'Session-only privacy'}
                                </p>
                              </div>
                            </div>
                          );
                        }
                        const imgSrc = att?.data || legacyImg?.data;
                        const imgName = att?.fileName || legacyImg?.fileName;
                        if (!imgSrc) return null;
                        return (
                          <div className="mb-3 w-full">
                            <div
                              className={`w-full max-w-full sm:max-w-lg rounded-xl overflow-hidden border ${
                                isUser ? 'border-white/25 bg-black/15' : 'border-[#D5A3AE]/50 bg-white'
                              }`}
                            >
                              <img
                                src={imgSrc}
                                alt={imgName || 'Uploaded attachment'}
                                className="w-full h-auto max-h-[70vh] object-contain block"
                              />
                            </div>
                            {imgName && (
                              <p className={`text-[11px] mt-1.5 ${isUser ? 'text-white/80' : 'text-[#6C555C]'}`}>
                                {imgName}
                              </p>
                            )}
                          </div>
                        );
                      })()}

                      {/* Agent Workflow Steps (shown only when tools or search ran) */}
                      {!isUser && msg.agentSteps && msg.agentSteps.length > 0 && (() => {
                        const isExpanded = Boolean(expandedStepsMsgIds[msg.id]);
                        return (
                          <div className="mb-3 rounded-xl bg-white/80 border border-[#D5A3AE]/50 px-3 py-2 text-xs">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedStepsMsgIds(prev => ({ ...prev, [msg.id]: !prev[msg.id] }))
                              }
                              className="w-full flex items-center justify-between gap-2 text-[#722F45] font-semibold cursor-pointer"
                            >
                              <span className="flex items-center gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                <span>
                                  Agent executed {msg.agentSteps.length} step{msg.agentSteps.length > 1 ? 's' : ''}
                                </span>
                              </span>
                              {isExpanded ? (
                                <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                              )}
                            </button>
                            {isExpanded && (
                              <ul className="mt-2 space-y-1 border-t border-[#E8D5C4] pt-2 text-[11px] text-[#4A383E]">
                                {msg.agentSteps.map(step => (
                                  <li key={step.id} className="flex items-start gap-1.5">
                                    <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                                    <span>
                                      <strong className="font-semibold text-[#2D2226]">{step.label}</strong>
                                      {step.detail ? ` — ${step.detail}` : ''}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        );
                      })()}

                      {/* Message Body */}
                      {isUser ? (
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      ) : (
                        <div className="prose prose-sm max-w-none prose-headings:text-[#722F45] prose-headings:font-bold prose-p:my-2 prose-ul:my-2 prose-ol:my-2 prose-li:my-0.5">
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                              a({ href, children }) {
                                const safe = typeof href === 'string' && /^https?:\/\//i.test(href.trim()) ? href.trim() : null;
                                if (!safe) return <span>{children}</span>;
                                return (
                                  <a
                                    href={safe}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#722F45] underline decoration-[#D5A3AE] hover:decoration-[#722F45] font-medium"
                                  >
                                    {children}
                                  </a>
                                );
                              },
                              code({ inline, className, children, ...props }: any) {
                                const match = /language-(\w+)/.exec(className || '');
                                const codeString = String(children).replace(/\n$/, '');
                                const codeId = `${msg.id}-${index}-${codeString.slice(0, 10)}`;

                                return !inline ? (
                                  <div className="my-3 rounded-xl overflow-hidden border border-[#D5A3AE]/50 bg-[#1F171A] text-white">
                                    <div className="flex items-center justify-between px-3 py-1.5 bg-[#171012] border-b border-white/10 text-[11px] text-white/70">
                                      <span>{match ? match[1] : 'code'}</span>
                                      <button
                                        onClick={() => handleCopyCode(codeString, codeId)}
                                        className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
                                      >
                                        {copiedCodeIndex === codeId ? (
                                          <>
                                            <Check className="w-3 h-3 text-emerald-400" />
                                            <span className="text-emerald-400">Copied!</span>
                                          </>
                                        ) : (
                                          <>
                                            <Copy className="w-3 h-3" />
                                            <span>Copy</span>
                                          </>
                                        )}
                                      </button>
                                    </div>
                                    <pre className="p-3.5 overflow-x-auto text-xs font-mono leading-relaxed">
                                      <code>{children}</code>
                                    </pre>
                                  </div>
                                ) : (
                                  <code className="px-1.5 py-0.5 rounded bg-[#E8D5C4]/60 text-[#722F45] font-mono text-xs" {...props}>
                                    {children}
                                  </code>
                                );
                              },
                              table({ children }) {
                                return (
                                  <div className="overflow-x-auto my-3 border border-[#D5A3AE]/50 rounded-xl">
                                    <table className="min-w-full divide-y divide-[#D5A3AE]/50 text-xs">
                                      {children}
                                    </table>
                                  </div>
                                );
                              },
                              th({ children }) {
                                return (
                                  <th className="px-3 py-2 bg-[#E8D5C4]/40 font-bold text-[#722F45] text-left">
                                    {children}
                                  </th>
                                );
                              },
                              td({ children }) {
                                return (
                                  <td className="px-3 py-2 border-t border-[#D5A3AE]/30">
                                    {children}
                                  </td>
                                );
                              }
                            }}
                          >
                            {msg.content}
                          </ReactMarkdown>
                        </div>
                      )}

                      {/* Structured Study Plan Interactive Card */}
                      {!isUser && msg.studyPlan && msg.studyPlan.days?.length > 0 && (
                        <div className="mt-4 rounded-2xl bg-white border border-[#D5A3AE]/70 overflow-hidden shadow-2xs">
                          <div className="px-4 py-3 bg-[#F4EBE1] border-b border-[#D5A3AE]/50 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-[#722F45]" />
                              <span className="font-bold text-xs text-[#722F45]">{msg.studyPlan.title}</span>
                            </div>
                            <div className="flex items-center gap-2 text-[10px] font-semibold text-[#6C555C]">
                              <span className="px-2 py-0.5 rounded-md bg-white border border-[#D5A3AE]/60 text-[#722F45]">
                                {msg.studyPlan.durationLabel}
                              </span>
                              {msg.studyPlan.dailyHours && (
                                <span className="px-2 py-0.5 rounded-md bg-white border border-[#D5A3AE]/60">
                                  {msg.studyPlan.dailyHours}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="divide-y divide-[#E8D5C4]">
                            {msg.studyPlan.days.map((dayItem, dIdx) => (
                              <div key={dIdx} className="p-3.5 space-y-2 text-xs">
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="font-bold text-[#722F45]">{dayItem.day}: {dayItem.focus}</span>
                                </div>
                                <ul className="space-y-1.5">
                                  {dayItem.tasks.map((taskText, tIdx) => {
                                    const taskKey = `${msg.id}-${dIdx}-${tIdx}`;
                                    const isChecked = Boolean(checkedPlanTasks[taskKey]);
                                    return (
                                      <li key={taskKey}>
                                        <label className="flex items-start gap-2 cursor-pointer select-none">
                                          <input
                                            type="checkbox"
                                            checked={isChecked}
                                            onChange={() =>
                                              setCheckedPlanTasks(prev => ({
                                                ...prev,
                                                [taskKey]: !prev[taskKey],
                                              }))
                                            }
                                            className="mt-0.5 rounded border-[#D5A3AE] text-[#722F45] focus:ring-[#722F45]"
                                          />
                                          <span className={isChecked ? 'line-through text-[#8C7078]' : 'text-[#2D2226]'}>
                                            {taskText}
                                          </span>
                                        </label>
                                      </li>
                                    );
                                  })}
                                </ul>
                                {dayItem.outcome && (
                                  <p className="text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200/70 rounded-lg px-2.5 py-1">
                                    <strong>Checkpoint:</strong> {dayItem.outcome}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Structured Career / Option Comparison Card */}
                      {!isUser && msg.comparison && msg.comparison.options?.length > 0 && (
                        <div className="mt-4 rounded-2xl bg-white border border-[#D5A3AE]/70 overflow-hidden shadow-2xs">
                          <div className="px-4 py-3 bg-[#F4EBE1] border-b border-[#D5A3AE]/50 flex items-center gap-2">
                            <Scale className="w-4 h-4 text-[#722F45]" />
                            <span className="font-bold text-xs text-[#722F45]">{msg.comparison.title}</span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5">
                            {msg.comparison.options.map((opt, oIdx) => (
                              <div key={oIdx} className="rounded-xl border border-[#E8D5C4] bg-[#FAF6F0]/60 p-3 space-y-2 text-xs">
                                <div className="flex items-center justify-between gap-2">
                                  <h4 className="font-bold text-[#722F45] text-sm">{opt.name}</h4>
                                  {opt.difficulty && (
                                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white border border-[#D5A3AE]/60 text-[#6C555C]">
                                      {opt.difficulty}
                                    </span>
                                  )}
                                </div>
                                <p className="text-[#4A383E] text-[11px] leading-relaxed">{opt.summary}</p>
                                {opt.keySkills?.length > 0 && (
                                  <div>
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#8C7078] mb-1">
                                      Required Skills
                                    </p>
                                    <div className="flex flex-wrap gap-1">
                                      {opt.keySkills.map((sk, sIdx) => (
                                        <span
                                          key={sIdx}
                                          className="px-2 py-0.5 rounded-md bg-white border border-[#D5A3AE]/50 text-[10px] font-medium text-[#722F45]"
                                        >
                                          {sk}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                )}
                                {Object.keys(opt.highlights || {}).length > 0 && (
                                  <div className="space-y-1 pt-1 border-t border-[#E8D5C4]">
                                    {Object.entries(opt.highlights).map(([k, v]) => (
                                      <p key={k} className="text-[11px] text-[#4A383E]">
                                        <strong className="text-[#2D2226]">{k}:</strong> {v}
                                      </p>
                                    ))}
                                  </div>
                                )}
                                {opt.bestFor && (
                                  <p className="text-[11px] text-[#722F45] font-medium pt-1">
                                    Best for: {opt.bestFor}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Verified Web Sources Links */}
                      {!isUser && msg.sources && msg.sources.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-[#E8D5C4]">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#722F45]/80 mb-2 flex items-center gap-1">
                            <Globe className="w-3 h-3" />
                            <span>Verified Web Sources</span>
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {msg.sources.map((src, sIdx) => {
                              const safeUrl = /^https?:\/\//i.test(src.url) ? src.url : null;
                              if (!safeUrl) return null;
                              return (
                                <a
                                  key={`${msg.id}-src-${sIdx}`}
                                  href={safeUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-[#F4EBE1] border border-[#D5A3AE]/70 text-[11px] font-medium text-[#722F45] transition-colors max-w-[240px]"
                                  title={safeUrl}
                                >
                                  <span className="truncate">{src.title}</span>
                                  <ExternalLink className="w-3 h-3 shrink-0 opacity-75" />
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Action Toolbar on AI Responses */}
                      {!isUser && (
                        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-[#E8D5C4] text-[#6C555C] text-xs">
                          {/* Copy Button */}
                          <button
                            onClick={() => handleCopyMessage(msg.id, msg.content)}
                            className="flex items-center gap-1 hover:text-[#722F45] p-1 rounded-md transition-colors cursor-pointer"
                            title="Copy answer"
                          >
                            {copiedMessageId === msg.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                <span className="text-[11px] text-emerald-600 font-medium">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span className="text-[11px]">Copy</span>
                              </>
                            )}
                          </button>

                          {/* Text-to-Speech Button */}
                          <button
                            onClick={() => handleToggleSpeech(msg.id, msg.content)}
                            className={`flex items-center gap-1 p-1 rounded-md transition-colors cursor-pointer ${
                              isSpeaking ? 'text-[#722F45] font-semibold bg-[#E8D5C4]/50' : 'hover:text-[#722F45]'
                            }`}
                            title={isSpeaking ? 'Stop speaking' : 'Read aloud'}
                          >
                            {isSpeaking ? (
                              <>
                                <StopCircle className="w-3.5 h-3.5 text-[#722F45] animate-pulse" />
                                <span className="text-[11px] text-[#722F45]">Stop</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3.5 h-3.5" />
                                <span className="text-[11px]">Listen</span>
                              </>
                            )}
                          </button>

                          {/* Regenerate Button on Latest AI Message */}
                          {index === activeSession.messages.length - 1 && (
                            <button
                              onClick={handleRegenerate}
                              className="flex items-center gap-1 hover:text-[#722F45] p-1 rounded-md transition-colors cursor-pointer ml-auto"
                              title="Regenerate answer"
                            >
                              <RotateCw className="w-3.5 h-3.5" />
                              <span className="text-[11px]">Regenerate</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {/* User Avatar */}
                    {isUser && (
                      <div className="w-8 h-8 rounded-xl bg-[#E8D5C4] text-[#722F45] flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs mt-1 border border-[#D5A3AE]">
                        {profile?.name ? profile.name.charAt(0).toUpperCase() : <User className="w-4 h-4" />}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Live Streaming / Agent Execution Bubble */}
              {isLoading && (
                <div className="flex gap-3 sm:gap-4 justify-start">
                  <div className="w-8 h-8 rounded-xl bg-[#722F45] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs mt-1">
                    AI
                  </div>
                  <div className="max-w-[88%] sm:max-w-[78%] min-w-0 bg-[#FAF6F0] rounded-2xl rounded-tl-xs p-4 sm:p-5 border border-[#E8D5C4] shadow-2xs space-y-3">
                    {streamingSteps.length > 0 && (
                      <div className="space-y-1.5 rounded-xl bg-white/90 border border-[#D5A3AE]/50 px-3 py-2 text-xs">
                        {streamingSteps.map(step => (
                          <div key={step.id} className="flex items-center gap-2 text-[#4A383E]">
                            {step.status === 'running' ? (
                              <Loader2 className="w-3.5 h-3.5 text-[#722F45] animate-spin shrink-0" />
                            ) : (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            )}
                            <span className="font-medium text-[11px]">
                              {step.label}
                              {step.detail ? ` — ${step.detail}` : ''}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {streamingText ? (
                      <div className="prose prose-sm max-w-none prose-headings:text-[#722F45] prose-headings:font-bold prose-p:my-2 text-sm leading-relaxed">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {streamingText}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#722F45] font-medium mr-1">
                          {streamingSteps.length > 0 ? 'Working on your request' : 'Generating answer'}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#722F45] animate-bounce [animation-delay:-0.3s]"></span>
                          <span className="w-2 h-2 rounded-full bg-[#722F45] animate-bounce [animation-delay:-0.15s]"></span>
                          <span className="w-2 h-2 rounded-full bg-[#722F45] animate-bounce"></span>
                        </div>
                      </div>
                    )}

                    {streamingSources.length > 0 && (
                      <div className="pt-2 border-t border-[#E8D5C4] flex flex-wrap gap-1.5">
                        {streamingSources.map((src, sIdx) => (
                          <span
                            key={sIdx}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-[#D5A3AE]/60 text-[10px] text-[#722F45]"
                          >
                            <Globe className="w-3 h-3" />
                            <span className="truncate max-w-[180px]">{src.title}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* --------------------------------------------------------- */}
        {/* FIXED BOTTOM MESSAGE INPUT BOX                            */}
        {/* --------------------------------------------------------- */}
        <footer className="p-3 sm:p-4 bg-white border-t border-[#E8D5C4] shrink-0">
          <div className="max-w-3xl mx-auto space-y-2">
            
            {/* Attached File Preview Card & Quick CV/Document Prompts */}
            {attachedFile && (
              <div className="space-y-2">
                {attachedFile.kind === 'image' && attachedFile.data ? (
                  <div className="rounded-2xl bg-[#FAF6F0] border border-[#D5A3AE]/80 p-2.5 sm:p-3 w-full sm:w-fit max-w-full shadow-2xs space-y-2">
                    <div className="flex items-center justify-between gap-3 text-xs text-[#722F45]">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="truncate max-w-[180px] sm:max-w-[260px] font-semibold">
                          {attachedFile.fileName}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0">
                          <ShieldCheck className="w-3 h-3" />
                          <span>Privacy Protected</span>
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAttachedFile(null)}
                        className="p-1 rounded-full hover:bg-[#E8D5C4] text-[#722F45] cursor-pointer shrink-0"
                        title="Remove image"
                        aria-label="Remove image"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="w-full sm:max-w-md rounded-xl overflow-hidden bg-white border border-[#E8D5C4]">
                      <img
                        src={attachedFile.data}
                        alt={attachedFile.fileName || 'Attachment preview'}
                        className="w-full h-auto max-h-[42vh] object-contain block"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-2 px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#D5A3AE]/70 w-fit max-w-full text-xs text-[#722F45]">
                    <FileText className="w-4 h-4 text-[#722F45] shrink-0" />
                    <span className="truncate max-w-[200px] font-semibold">{attachedFile.fileName}</span>
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Privacy Protected</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setAttachedFile(null)}
                      className="p-1 rounded-full hover:bg-[#E8D5C4] text-[#722F45] cursor-pointer"
                      title="Remove attachment"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {(attachedFile.kind === 'pdf' || attachedFile.kind === 'docx' || attachedFile.kind === 'text') && (
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'Analyse my uploaded document and summarize the key points.',
                      'Review this CV/resume, highlight key skills, and suggest simple improvements.',
                      'Which fresher job roles match this CV and what skills are missing?',
                    ].map((quickDocPrompt) => (
                      <button
                        key={quickDocPrompt}
                        type="button"
                        onClick={() => handleSendMessage(quickDocPrompt)}
                        className="px-2.5 py-1 rounded-lg bg-[#F9ECE0] hover:bg-[#E8D5C4] border border-[#D5A3AE]/60 text-[11px] font-semibold text-[#722F45] cursor-pointer transition-colors"
                      >
                        {quickDocPrompt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Hidden File Input for Image / PDF / DOCX / Document Upload */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*,.pdf,.docx,.txt,.md,.csv,.json,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
              className="hidden"
            />

            {/* Input Bar */}
            <div className="relative flex items-end gap-2 bg-[#FAF6F0] border border-[#D5A3AE]/70 focus-within:border-[#722F45] rounded-2xl p-2 transition-all shadow-xs">
              
              {/* Media Action Buttons: Camera, CV/Document Upload & Voice */}
              <div className="flex items-center gap-1 pb-1 pl-1">
                {/* Take Photo with Webcam */}
                <button
                  type="button"
                  onClick={handleStartCamera}
                  className="p-2 rounded-xl text-[#722F45] hover:bg-[#E8D5C4]/60 transition-colors cursor-pointer"
                  title="Take photo with webcam"
                >
                  <Camera className="w-4 h-4" />
                </button>

                {/* Upload CV, Document, or Image */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 rounded-xl text-[#722F45] hover:bg-[#E8D5C4]/60 transition-colors cursor-pointer"
                  title="Upload CV/Resume (PDF/DOCX/TXT), study notes, or image"
                >
                  <Upload className="w-4 h-4" />
                </button>

                {/* Microphone Button (Speech-to-Text) */}
                <button
                  type="button"
                  onClick={toggleSpeechRecognition}
                  className={`p-2 rounded-xl transition-all cursor-pointer ${
                    isListening
                      ? 'bg-rose-600 text-white animate-pulse'
                      : 'text-[#722F45] hover:bg-[#E8D5C4]/60'
                  }`}
                  title={isListening ? 'Stop listening' : 'Voice input (Speech-to-Text)'}
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>
              </div>

              {/* Textarea Input */}
              <textarea
                ref={textareaRef}
                rows={1}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onPaste={handlePaste}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder={
                  isListening
                    ? 'Listening... speak now'
                    : 'Ask anything, paste an image, request a study plan, or upload PDF/DOCX/Image...'
                }
                className="flex-1 bg-transparent border-0 focus:ring-0 focus:outline-hidden resize-none py-2 text-sm text-[#2D2226] placeholder-[#8C7078] max-h-44"
              />

              {/* Send or Stop Generating Button */}
              {isLoading ? (
                <button
                  type="button"
                  onClick={handleStopStreaming}
                  className="p-2.5 rounded-xl bg-rose-700 hover:bg-rose-800 text-white transition-all shadow-xs shrink-0 cursor-pointer mb-0.5"
                  title="Stop generating"
                >
                  <Square className="w-4 h-4 fill-current" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSendMessage()}
                  disabled={!inputMessage.trim() && !attachedFile}
                  className="p-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-40 disabled:hover:bg-[#722F45] text-white transition-all shadow-xs shrink-0 cursor-pointer disabled:cursor-not-allowed mb-0.5"
                  title="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Disclaimer & Privacy notice */}
            <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-[#8C7078] px-1">
              <span>Live web search &bull; Study plans &amp; comparisons &bull; Upload PDF, DOCX, TXT, or Image</span>
              {isListening && (
                <span className="text-rose-600 font-semibold flex items-center gap-1 animate-pulse">
                  <span className="w-2 h-2 rounded-full bg-rose-600"></span>
                  Listening to microphone...
                </span>
              )}
            </div>
          </div>
        </footer>
      </section>

      {/* --------------------------------------------------------- */}
      {/* WEBCAM CAMERA MODAL                                       */}
      {/* --------------------------------------------------------- */}
      {isCameraModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl border border-[#D5A3AE]">
            <div className="p-4 border-b border-[#E8D5C4] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-[#722F45]" />
                <h3 className="font-bold text-sm text-[#722F45]">Take Photo with Webcam</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCameraModalOpen(false)}
                className="p-1.5 rounded-lg text-[#6C555C] hover:text-[#722F45] cursor-pointer"
                aria-label="Close webcam"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-4 overflow-y-auto">
              {cameraError ? (
                <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 text-center space-y-4">
                  <AlertCircle className="w-10 h-10 text-amber-600 mx-auto" />
                  <p className="text-xs text-amber-900 leading-relaxed font-medium">
                    {cameraError}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCameraModalOpen(false);
                      fileInputRef.current?.click();
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold shadow-xs inline-flex items-center gap-2 cursor-pointer mx-auto"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Upload Image Instead</span>
                  </button>
                </div>
              ) : (
                <div className="relative w-full rounded-2xl overflow-hidden bg-black/95 border border-[#E8D5C4] flex items-center justify-center">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-auto max-h-[65vh] object-contain"
                  />
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsCameraModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#D5A3AE] text-xs font-semibold text-[#722F45] hover:bg-[#FAF6F0] cursor-pointer"
                >
                  Close
                </button>
                {!cameraError && (
                  <button
                    type="button"
                    onClick={handleCapturePhoto}
                    className="px-5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Capture Photo</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
