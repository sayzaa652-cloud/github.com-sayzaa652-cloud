import React, { useEffect, useState } from 'react';
import {
  KeyRound,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  PlugZap,
  Unplug,
  Trash2,
  LogIn,
  LogOut,
  UserPlus,
  Activity,
  BookOpen,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Lock,
  Info,
  Cpu,
  Eye,
  EyeOff,
  ShieldAlert,
} from 'lucide-react';
import {
  authService,
  AuthSessionState,
  PublicByokStatusPayload,
  StudentAgeGroup,
  StudentProviderStatusResponse,
} from '../services/authService';
import { storageService } from '../services/storageService';
import { StudentProfile } from '../types';
import {
  BYOK_PROVIDER_CATALOG,
  BYOK_PROVIDER_ORDER,
  ByokProviderId,
  normalizeAndValidateProviderApiKey,
} from '../utils/geminiKeyValidation';

interface ApiConfigurationPanelProps {
  profile: StudentProfile | null;
  activeStudentId: string;
  onAuthWorkspaceChanged?: () => void;
  onOpenPrivacyDashboard?: () => void;
}

const FEATURE_LABELS: Record<string, string> = {
  chat: 'AI Mentor & Research Chat',
  ai_chat_agent: 'AI Mentor & Research Chat',
  mentor: 'Socratic AI Study Mentor',
  study_mentor: 'Socratic AI Study Mentor',
  english_voice_coach: 'English Voice & Mock Interview',
  aptitude_generate: 'Aptitude Mock Generator',
  aptitude_cv_extract: 'CV / Resume Skill Extractor',
  aptitude_jd_skills: 'Job Description Skill Matcher',
  study_timetable_extract: 'Exam Timetable Scanner',
  weekly_quiz_ai: 'Weekly Quiz AI Generator',
  degree_extract_doc: 'PDF / Book Chapter Extractor',
  degree_study_kit: 'Degree Textbook Study Kit',
};

const TEN_STEP_GUIDE = [
  {
    step: 1,
    title: 'Open Google AI Studio',
    detail: 'Go to aistudio.google.com in your browser (18+ eligible accounts only).',
  },
  {
    step: 2,
    title: 'Sign in with your Google Account',
    detail: 'Use your personal Google account where you want your API quota tracked.',
  },
  {
    step: 3,
    title: 'Open Get API key / API Keys',
    detail: 'Select "Get API key" (or "API Keys") from the left menu in Google AI Studio.',
  },
  {
    step: 4,
    title: 'Click Create API key',
    detail: 'Start generating a new Gemini key for PathFinder.',
  },
  {
    step: 5,
    title: 'Choose or Create a Google Cloud Project',
    detail: 'Select an existing Google Cloud project or create a new project when prompted.',
  },
  {
    step: 6,
    title: 'Generate Your Key',
    detail: 'Confirm creation so Google AI Studio issues your personal Gemini API key.',
  },
  {
    step: 7,
    title: 'Copy the Key Safely',
    detail: 'Copy only the raw key value (never include quotes, spaces, or variable names).',
  },
  {
    step: 8,
    title: 'Open PathFinder Account Settings',
    detail: 'Go to Profile & Settings -> Account Settings -> API Configuration (this panel).',
  },
  {
    step: 9,
    title: 'Paste and Save Your Key',
    detail: 'Paste your key into the Personal Gemini API Key field above and click Save & Verify Key.',
  },
  {
    step: 10,
    title: 'Verify with Test Connection',
    detail: 'Use "Test Connection" anytime to confirm your key status, quota, and supported models.',
  },
];

export const ApiConfigurationPanel: React.FC<ApiConfigurationPanelProps> = ({
  profile,
  activeStudentId,
  onAuthWorkspaceChanged,
  onOpenPrivacyDashboard,
}) => {
  const [session, setSession] = useState<AuthSessionState>(() =>
    authService.getCachedSession()
  );
  const [byokStatus, setByokStatus] = useState<PublicByokStatusPayload | null>(() =>
    authService.getCachedByokStatus()
  );
  const [providerMatrix, setProviderMatrix] = useState<StudentProviderStatusResponse | null>(null);

  // Auth forms
  const [authTab, setAuthTab] = useState<'register' | 'login'>('register');
  const [usernameInput, setUsernameInput] = useState('');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [displayNameInput, setDisplayNameInput] = useState(profile?.name || '');
  const [registerAgeGroup, setRegisterAgeGroup] = useState<StudentAgeGroup>(() => {
    if (typeof profile?.age === 'number') {
      return profile.age < 18 ? 'under_18' : 'adult_18_plus';
    }
    return 'under_18';
  });
  const [registerParentalConsent, setRegisterParentalConsent] = useState(false);
  const [linkCurrentWorkspace, setLinkCurrentWorkspace] = useState(true);
  const [isAuthBusy, setIsAuthBusy] = useState(false);

  // Passcode update
  const [showPasscodeForm, setShowPasscodeForm] = useState(false);
  const [currentPasscodeInput, setCurrentPasscodeInput] = useState('');
  const [newPasscodeInput, setNewPasscodeInput] = useState('');
  const [isPasscodeBusy, setIsPasscodeBusy] = useState(false);

  // Multi-provider BYOK selector + API key form (held transiently only while typing, wiped on submit)
  const [selectedProvider, setSelectedProvider] = useState<ByokProviderId>(
    () => authService.getCachedByokStatus()?.activeProvider || 'google_gemini'
  );
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);
  const [verifyBeforeSave, setVerifyBeforeSave] = useState(true);
  const [isKeyBusy, setIsKeyBusy] = useState(false);
  const [confirmDeleteKey, setConfirmDeleteKey] = useState(false);

  // Setup guide collapsible state (only shown for verified 18+ adults)
  const [showGuide, setShowGuide] = useState<boolean>(
    () => authService.getCachedByokStatus()?.status !== 'connected'
  );

  const [panelFeedback, setPanelFeedback] = useState<{
    type: 'success' | 'error' | 'warning';
    text: string;
  } | null>(null);

  const refreshAllStatus = async () => {
    await authService.refreshSessionAndByok();
    const matrix = await authService.fetchProviderStatus();
    if (matrix) setProviderMatrix(matrix);
  };

  useEffect(() => {
    const unsubscribe = authService.subscribe(({ session: s, byokStatus: b }) => {
      setSession(s);
      setByokStatus(b);
      if (b?.activeProvider && !apiKeyInput) {
        setSelectedProvider((prev) => prev || b.activeProvider);
      }
    });
    void refreshAllStatus();
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (profile?.name && !displayNameInput) {
      setDisplayNameInput(profile.name);
    }
  }, [profile?.name]);

  useEffect(() => {
    if (typeof profile?.age === 'number') {
      setRegisterAgeGroup(profile.age < 18 ? 'under_18' : 'adult_18_plus');
    }
  }, [profile?.age]);

  // Compliance check combining server session & local profile age
  const serverCompliance = session.student?.compliance;
  const localProfileIsMinor = typeof profile?.age === 'number' && profile.age < 18;
  const isUnder18 =
    localProfileIsMinor ||
    serverCompliance?.ageGroup === 'under_18' ||
    (typeof serverCompliance?.declaredAge === 'number' && serverCompliance.declaredAge < 18);
  const isAdultVerified =
    !localProfileIsMinor &&
    serverCompliance?.ageGroup === 'adult_18_plus' &&
    !(typeof serverCompliance?.declaredAge === 'number' && serverCompliance.declaredAge < 18);
  const isByokPermittedForStudent = Boolean(session.authenticated && isAdultVerified);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setPanelFeedback(null);
    const cleanUser = usernameInput.trim();
    if (cleanUser.length < 3) {
      setPanelFeedback({
        type: 'error',
        text: 'Username must be at least 3 characters (letters, numbers, dot, underscore, or hyphen).',
      });
      return;
    }
    if (passcodeInput.length < 6) {
      setPanelFeedback({
        type: 'error',
        text: 'Passcode must be at least 6 characters long.',
      });
      return;
    }

    setIsAuthBusy(true);
    try {
      const effectiveAgeGroup: StudentAgeGroup = localProfileIsMinor
        ? 'under_18'
        : registerAgeGroup;

      const res = await authService.register({
        username: cleanUser,
        passcode: passcodeInput,
        displayName: displayNameInput.trim() || profile?.name || cleanUser,
        studentId: linkCurrentWorkspace ? activeStudentId : undefined,
        declaredAge: typeof profile?.age === 'number' ? profile.age : undefined,
        ageGroup: effectiveAgeGroup,
        parentalConsentConfirmed:
          effectiveAgeGroup === 'under_18' ? registerParentalConsent : false,
      });

      if (!res.ok || !res.student) {
        setPanelFeedback({
          type: 'error',
          text: res.error || 'Could not create student account.',
        });
        return;
      }

      setPasscodeInput('');
      setUsernameInput('');
      storageService.syncAuthenticatedWorkspace(res.student.studentId);
      await refreshAllStatus();
      onAuthWorkspaceChanged?.();
      setPanelFeedback({
        type: 'success',
        text:
          res.student.compliance.ageGroup === 'adult_18_plus'
            ? `Signed in as @${res.student.username} (18+ verified). PathFinder is 100% free — optionally connect your own AI provider key below.`
            : `Signed in as @${res.student.username} with Under-18 safety protections active. Personal AI keys remain disabled under verified provider age terms; all built-in quizzes, notes, syllabi, and roadmaps are free and ready.`,
      });
    } finally {
      setIsAuthBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setPanelFeedback(null);
    if (!usernameInput.trim() || !passcodeInput) {
      setPanelFeedback({
        type: 'error',
        text: 'Enter both your username and passcode.',
      });
      return;
    }

    setIsAuthBusy(true);
    try {
      const res = await authService.login({
        username: usernameInput.trim(),
        passcode: passcodeInput,
      });

      if (!res.ok || !res.student) {
        setPanelFeedback({
          type: 'error',
          text: res.error || 'Invalid username or passcode.',
        });
        return;
      }

      setPasscodeInput('');
      setUsernameInput('');
      storageService.syncAuthenticatedWorkspace(res.student.studentId);
      await refreshAllStatus();
      onAuthWorkspaceChanged?.();
      setPanelFeedback({
        type: 'success',
        text: `Welcome back, @${res.student.username}. Loaded your isolated student workspace and AI compliance profile.`,
      });
    } finally {
      setIsAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    setIsAuthBusy(true);
    setPanelFeedback(null);
    setApiKeyInput('');
    setShowApiKey(false);
    setConfirmDeleteKey(false);
    try {
      await authService.logout();
      const matrix = await authService.fetchProviderStatus();
      if (matrix) setProviderMatrix(matrix);
      onAuthWorkspaceChanged?.();
      setPanelFeedback({
        type: 'success',
        text: 'Signed out cleanly. Server records and AI credentials remain locked until you sign back in.',
      });
    } finally {
      setIsAuthBusy(false);
    }
  };

  const handleChangePasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    setPanelFeedback(null);
    if (newPasscodeInput.length < 6) {
      setPanelFeedback({
        type: 'error',
        text: 'New passcode must be at least 6 characters long.',
      });
      return;
    }
    setIsPasscodeBusy(true);
    try {
      const res = await authService.changePasscode({
        currentPasscode: currentPasscodeInput,
        newPasscode: newPasscodeInput,
      });
      if (!res.ok) {
        setPanelFeedback({
          type: 'error',
          text: res.error || 'Could not update passcode.',
        });
        return;
      }
      setCurrentPasscodeInput('');
      setNewPasscodeInput('');
      setShowPasscodeForm(false);
      setPanelFeedback({
        type: 'success',
        text: 'Your student account passcode was updated securely.',
      });
    } finally {
      setIsPasscodeBusy(false);
    }
  };

  const selectedProviderMeta = BYOK_PROVIDER_CATALOG[selectedProvider];
  const activeSlot = byokStatus?.providers?.[selectedProvider] || (selectedProvider === byokStatus?.provider ? byokStatus : undefined);

  const handleSaveApiKey = async (e: React.FormEvent) => {
    e.preventDefault();
    setPanelFeedback(null);

    if (!isByokPermittedForStudent) {
      setPanelFeedback({
        type: 'error',
        text: 'Personal AI API keys are restricted to verified 18+ adult accounts.',
      });
      return;
    }

    const validation = normalizeAndValidateProviderApiKey(selectedProvider, apiKeyInput);
    if (!validation.valid) {
      setPanelFeedback({
        type: 'error',
        text: validation.error || `Invalid ${selectedProviderMeta.shortName} API key format.`,
      });
      return;
    }

    setIsKeyBusy(true);
    try {
      const res = await authService.saveByokKey(validation.cleanKey, verifyBeforeSave, selectedProvider);
      setApiKeyInput('');
      setShowApiKey(false);
      if (!res.ok) {
        setPanelFeedback({
          type: 'error',
          text: res.error || `Failed to save your ${selectedProviderMeta.shortName} API key.`,
        });
        return;
      }

      await refreshAllStatus();
      const noticeSuffix = validation.normalizedNotice ? ` (${validation.normalizedNotice})` : '';
      const slotPreview = res.status?.providers?.[selectedProvider]?.maskedKey || res.status?.maskedKey || 'masked';

      if (res.testWarning) {
        setPanelFeedback({
          type: 'warning',
          text: `${selectedProviderMeta.shortName} key encrypted and saved (${slotPreview})${noticeSuffix}, but live verification reported: ${res.testWarning}`,
        });
      } else {
        setPanelFeedback({
          type: 'success',
          text: verifyBeforeSave
            ? `${selectedProviderMeta.shortName} key verified, set active, and encrypted (${slotPreview})${noticeSuffix}. Any usage quota belongs solely to your own provider account.`
            : `${selectedProviderMeta.shortName} key encrypted and saved (${slotPreview})${noticeSuffix}. Click Test Connection to verify.`,
        });
      }
    } finally {
      setIsKeyBusy(false);
    }
  };

  const handleTestConnection = async () => {
    setPanelFeedback(null);
    setIsKeyBusy(true);
    try {
      const res = await authService.testByokConnection(selectedProvider);
      await refreshAllStatus();
      setPanelFeedback({
        type: res.ok ? 'success' : 'error',
        text: res.message,
      });
    } finally {
      setIsKeyBusy(false);
    }
  };

  const handleSetActiveProvider = async (providerId: ByokProviderId) => {
    setPanelFeedback(null);
    setIsKeyBusy(true);
    try {
      const res = await authService.setActiveByokProvider(providerId);
      await refreshAllStatus();
      setPanelFeedback({
        type: res.ok ? 'success' : 'error',
        text: res.ok
          ? `${BYOK_PROVIDER_CATALOG[providerId].shortName} is now set as your active AI provider.`
          : res.error || 'Could not switch active provider.',
      });
    } finally {
      setIsKeyBusy(false);
    }
  };

  const handleDisconnect = async () => {
    setPanelFeedback(null);
    setIsKeyBusy(true);
    try {
      const res = await authService.disconnectByokKey(selectedProvider);
      await refreshAllStatus();
      setPanelFeedback({
        type: res.ok ? 'warning' : 'error',
        text: res.ok
          ? `Your ${selectedProviderMeta.shortName} key is now disconnected. No AI calls will use it until reconnected.`
          : res.error || 'Could not disconnect key.',
      });
    } finally {
      setIsKeyBusy(false);
    }
  };

  const handleReconnect = async () => {
    setPanelFeedback(null);
    setIsKeyBusy(true);
    try {
      const res = await authService.reconnectByokKey(selectedProvider);
      await refreshAllStatus();
      setPanelFeedback({
        type: res.ok ? 'success' : 'error',
        text: res.ok
          ? `${selectedProviderMeta.shortName} API key re-enabled and set active. Run Test Connection to confirm it is healthy.`
          : res.error || 'Could not reconnect key.',
      });
    } finally {
      setIsKeyBusy(false);
    }
  };

  const handleDeleteKey = async () => {
    setPanelFeedback(null);
    setIsKeyBusy(true);
    try {
      const res = await authService.deleteByokKey(selectedProvider);
      setConfirmDeleteKey(false);
      setApiKeyInput('');
      setShowApiKey(false);
      await refreshAllStatus();
      setPanelFeedback({
        type: res.ok ? 'success' : 'error',
        text: res.ok
          ? `Your encrypted ${selectedProviderMeta.shortName} key has been permanently deleted from PathFinder server storage.`
          : res.error || 'Could not delete API key.',
      });
    } finally {
      setIsKeyBusy(false);
    }
  };

  const statusValue = activeSlot?.status || 'not_configured';
  const statusBadge = !isAdultVerified && session.authenticated
    ? {
        label: isUnder18 ? 'Under-18 Protected Mode' : 'Age Verification Pending',
        cls: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      }
    : (byokStatus?.totalConnectedProviders ?? 0) > 0
    ? {
        label: `Connected (${BYOK_PROVIDER_CATALOG[byokStatus?.activeProvider || 'google_gemini'].shortName})`,
        cls: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      }
    : statusValue === 'disconnected'
    ? {
        label: 'Disconnected',
        cls: 'bg-amber-50 text-amber-800 border-amber-200',
      }
    : statusValue === 'invalid'
    ? {
        label: 'Invalid Key',
        cls: 'bg-rose-50 text-rose-800 border-rose-200',
      }
    : {
        label: 'Not Configured',
        cls: 'bg-[#F9ECE0] text-[#722F45] border-[#D5A3AE]',
      };

  const featureUsageEntries = Object.entries(activeSlot?.usage?.featureCounts || {}).filter(
    ([, count]) => Number(count) > 0
  );

  // Live preview of validation state when typing
  const liveValidation = apiKeyInput
    ? normalizeAndValidateProviderApiKey(selectedProvider, apiKeyInput)
    : null;

  return (
    <section
      id="api-configuration-section"
      className="no-print bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/70 p-5 sm:p-8 shadow-xs space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#D5A3AE]/40">
        <div>
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-[#722F45]" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057]">
              Account Settings &rarr; Student Account &amp; AI Configuration
            </span>
          </div>
          <h2 className="text-xl font-bold text-[#722F45] font-serif-accent mt-0.5">
            Student Account, Free BYOK Providers &amp; Usage
          </h2>
          <p className="text-xs text-[#5A454C] mt-0.5">
            100% Free in PathFinder — PathFinder never charges you and never uses shared developer keys. Verified 18+ adult students can optionally connect their own API keys with AES-256-GCM account isolation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {session.authenticated ? (
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold border ${statusBadge.cls}`}
            >
              Status: {statusBadge.label}
            </span>
          ) : (
            <span className="px-3 py-1 rounded-full text-xs font-bold border bg-amber-50 text-amber-900 border-amber-200 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              Account Sign-In Required
            </span>
          )}
        </div>
      </div>

      {/* Feedback Banner */}
      {panelFeedback && (
        <div
          role="status"
          className={`p-3.5 rounded-xl border text-xs font-semibold flex items-start justify-between gap-3 ${
            panelFeedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : panelFeedback.type === 'warning'
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="flex items-start gap-2">
            {panelFeedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <span>{panelFeedback.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setPanelFeedback(null)}
            className="text-[11px] font-bold opacity-70 hover:opacity-100 cursor-pointer shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Step 1: Student Account Session Block */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#F9ECE0] border border-[#D5A3AE]/60 space-y-4">
        {session.authenticated && session.student ? (
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span className="text-xs font-bold text-[#722F45]">
                    Signed In as @{session.student.username}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                    Isolated Session Active
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white text-[#722F45] border border-[#D5A3AE]">
                    {isUnder18
                      ? 'Age Group: Under 18 (Safeguards Active)'
                      : isAdultVerified
                      ? 'Age Group: 18+ Verified'
                      : 'Age Group: Unverified'}
                  </span>
                </div>
                <p className="text-[11px] text-[#5A454C]">
                  Student Account ID:{' '}
                  <code className="px-1.5 py-0.5 rounded bg-white border border-[#D5A3AE]/50 text-[#2D2226] font-mono">
                    {session.student.studentId}
                  </code>{' '}
                  &middot; Signed HttpOnly cookie protects your credentials and academic records from other accounts.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {onOpenPrivacyDashboard && (
                  <button
                    type="button"
                    onClick={onOpenPrivacyDashboard}
                    className="px-3 py-1.5 rounded-lg border border-[#D5A3AE] bg-white hover:bg-[#FFF9F2] text-[#722F45] text-xs font-bold cursor-pointer"
                  >
                    Privacy &amp; Age Settings
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowPasscodeForm((v) => !v)}
                  className="px-3 py-1.5 rounded-lg border border-[#D5A3AE] bg-white hover:bg-[#FFF9F2] text-[#722F45] text-xs font-bold cursor-pointer"
                >
                  {showPasscodeForm ? 'Cancel Passcode Edit' : 'Change Passcode'}
                </button>
                <button
                  type="button"
                  disabled={isAuthBusy}
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded-lg bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            {showPasscodeForm && (
              <form
                onSubmit={handleChangePasscode}
                className="pt-3 border-t border-[#D5A3AE]/50 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
              >
                <div>
                  <label className="block text-[11px] font-bold text-[#2D2226] mb-1">
                    Current Passcode
                  </label>
                  <input
                    type="password"
                    required
                    autoComplete="current-password"
                    value={currentPasscodeInput}
                    onChange={(e) => setCurrentPasscodeInput(e.target.value)}
                    placeholder="Enter current passcode"
                    className="w-full px-3 py-2 rounded-lg border border-[#D5A3AE] bg-white text-xs text-[#2D2226]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#2D2226] mb-1">
                    New Passcode (min 6 chars)
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={newPasscodeInput}
                    onChange={(e) => setNewPasscodeInput(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full px-3 py-2 rounded-lg border border-[#D5A3AE] bg-white text-xs text-[#2D2226]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isPasscodeBusy}
                  className="px-4 py-2 rounded-lg bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
                >
                  {isPasscodeBusy ? 'Updating...' : 'Save New Passcode'}
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-[#722F45] flex items-center gap-1.5">
                  <Lock className="w-4 h-4" />
                  <span>Student Account Authentication Required for AI &amp; Server Sync</span>
                </h3>
                <p className="text-[11px] text-[#5A454C] mt-0.5">
                  Create a student account or sign in so your study history, privacy preferences, and allowed AI access stay isolated from every other student.
                </p>
              </div>
              <div className="inline-flex rounded-xl bg-white p-1 border border-[#D5A3AE]/60 shrink-0">
                <button
                  type="button"
                  onClick={() => setAuthTab('register')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                    authTab === 'register'
                      ? 'bg-[#722F45] text-white'
                      : 'text-[#5A454C] hover:text-[#722F45]'
                  }`}
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Create Account</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAuthTab('login')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                    authTab === 'login'
                      ? 'bg-[#722F45] text-white'
                      : 'text-[#5A454C] hover:text-[#722F45]'
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Sign In</span>
                </button>
              </div>
            </div>

            {authTab === 'register' ? (
              <form
                onSubmit={handleRegister}
                className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
              >
                <div>
                  <label className="block text-[11px] font-bold text-[#2D2226] mb-1">
                    Choose Username *
                  </label>
                  <input
                    type="text"
                    required
                    minLength={3}
                    autoComplete="username"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    placeholder="e.g. ananya_bsc"
                    className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE] bg-white text-xs text-[#2D2226]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#2D2226] mb-1">
                    Passcode (min 6 chars) *
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE] bg-white text-xs text-[#2D2226]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#2D2226] mb-1">
                    Display Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={displayNameInput}
                    onChange={(e) => setDisplayNameInput(e.target.value)}
                    placeholder={profile?.name || 'Your name or nickname'}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE] bg-white text-xs text-[#2D2226]"
                  />
                </div>

                {/* Age Group Compliance Selector */}
                <div className="sm:col-span-3 p-3 rounded-xl bg-white/80 border border-[#D5A3AE]/60 space-y-2">
                  <span className="block text-[11px] font-bold text-[#722F45]">
                    Student Age Bracket (Required for Age-Appropriate AI Safety)
                  </span>
                  <div className="flex flex-wrap gap-3 text-xs">
                    <label className="inline-flex items-center gap-1.5 cursor-pointer font-semibold text-[#2D2226]">
                      <input
                        type="radio"
                        name="registerAgeGroup"
                        checked={registerAgeGroup === 'under_18' || localProfileIsMinor}
                        onChange={() => setRegisterAgeGroup('under_18')}
                        className="accent-[#722F45]"
                      />
                      <span>Under 18 (e.g. Class 10 / Inter, ages 15–17)</span>
                    </label>
                    <label className={`inline-flex items-center gap-1.5 font-semibold ${localProfileIsMinor ? 'opacity-50 cursor-not-allowed text-[#6C555C]' : 'cursor-pointer text-[#2D2226]'}`}>
                      <input
                        type="radio"
                        name="registerAgeGroup"
                        disabled={localProfileIsMinor}
                        checked={!localProfileIsMinor && registerAgeGroup === 'adult_18_plus'}
                        onChange={() => setRegisterAgeGroup('adult_18_plus')}
                        className="accent-[#722F45]"
                      />
                      <span>18 Years or Older</span>
                    </label>
                  </div>
                  {(registerAgeGroup === 'under_18' || localProfileIsMinor) && (
                    <label className="flex items-start gap-2 text-[11px] text-[#4A383E] pt-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={registerParentalConsent}
                        onChange={(e) => setRegisterParentalConsent(e.target.checked)}
                        className="mt-0.5 accent-[#722F45]"
                      />
                      <span>
                        Parent/guardian consent confirmed for age-appropriate platform AI study tools (personal AI API keys remain disabled under 18).
                      </span>
                    </label>
                  )}
                </div>

                <div className="sm:col-span-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <label className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#4A383E] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={linkCurrentWorkspace}
                      onChange={(e) => setLinkCurrentWorkspace(e.target.checked)}
                      className="accent-[#722F45]"
                    />
                    <span>
                      Bind to current local profile ID ({activeStudentId.slice(0, 16)}) — uncheck to start a separate second student account
                    </span>
                  </label>
                  <button
                    type="submit"
                    disabled={isAuthBusy}
                    className="px-5 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white text-xs font-bold cursor-pointer shrink-0"
                  >
                    {isAuthBusy ? 'Creating Account...' : 'Create Account & Continue'}
                  </button>
                </div>
              </form>
            ) : (
              <form
                onSubmit={handleLogin}
                className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
              >
                <div>
                  <label className="block text-[11px] font-bold text-[#2D2226] mb-1">
                    Username *
                  </label>
                  <input
                    type="text"
                    required
                    autoComplete="username"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    placeholder="Enter your username"
                    className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE] bg-white text-xs text-[#2D2226]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#2D2226] mb-1">
                    Passcode *
                  </label>
                  <input
                    type="password"
                    required
                    autoComplete="current-password"
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    placeholder="Enter your passcode"
                    className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE] bg-white text-xs text-[#2D2226]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isAuthBusy}
                  className="px-5 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
                >
                  {isAuthBusy ? 'Signing In...' : 'Sign In to Student Account'}
                </button>
              </form>
            )}
          </div>
        )}
      </div>

      {/* Step 2: Age-Compliant Access Enforcement */}
      {session.authenticated && !isByokPermittedForStudent && (
        <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE] space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-bold text-[#722F45]">
                {isUnder18
                  ? 'Under-18 Safety & Official Provider Compliance Active (Ages 15–17)'
                  : '18+ Eligibility Verification Required Before Connecting Personal API Keys'}
              </h3>
              <p className="text-xs text-[#4A383E] leading-relaxed">
                {isUnder18
                  ? 'Official third-party AI API developer accounts require users to be 18+ or hold adult contractual billing capacity. To protect student safety and strictly honor provider terms, personal BYOK API key entry is disabled for under-18 accounts.'
                  : 'Personal BYOK API keys require confirmed 18+ eligibility under official provider terms. Confirm your age bracket in Privacy & Age Settings before connecting a key, or use built-in learning modules immediately at zero cost.'}
              </p>
            </div>
          </div>

          {providerMatrix && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {providerMatrix.providers.map((prov) => (
                <div
                  key={prov.id}
                  className="p-3 rounded-xl bg-white border border-[#D5A3AE]/60 text-xs flex items-start justify-between gap-2"
                >
                  <div>
                    <p className="font-bold text-[#2D2226]">{prov.name}</p>
                    <p className="text-[11px] text-[#5A454C] mt-0.5 leading-snug">{prov.reason}</p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 border ${
                      prov.activeAndReady
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-[#F9ECE0] text-[#722F45] border-[#D5A3AE]/60'
                    }`}
                  >
                    {prov.statusLabel}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#D5A3AE]/40 text-xs">
            <span className="text-[#5A454C]">
              100% Free Alternatives Active Anytime: Daily Quizzes, Continuous 1-Year Weekly Quizzes, Study Planner, Smart Notes, Career Explorer, Roadmaps, Skill Gap Tracker, and All-28-State Degree Syllabi.
            </span>
            {onOpenPrivacyDashboard && (
              <button
                type="button"
                onClick={onOpenPrivacyDashboard}
                className="px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold cursor-pointer shrink-0"
              >
                Open Student Privacy Dashboard
              </button>
            )}
          </div>
        </div>
      )}

      {/* Step 2B: Free Multi-Provider BYOK Vault + Usage Dashboard (Signed-in 18+ verified students only) */}
      {isByokPermittedForStudent && (
        <div className="space-y-5">
          {/* Free BYOK Cost & Responsibility Disclosure */}
          <div className="p-4 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE] flex items-start gap-3 text-xs">
            <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-[#722F45]">
                100% Free in PathFinder — You Connect &amp; Control Your Own AI Provider Key
              </p>
              <p className="text-[#4A383E] leading-relaxed">
                PathFinder AI never charges fees to connect or use BYOK and never supplies centralized developer keys. Your keys are encrypted with AES-256-GCM bound strictly to your student account. Third-party API rate limits, quotas, and any billing (if enabled on your provider console) belong solely to your own provider account.
              </p>
            </div>
          </div>

          {/* Provider Selector Tabs */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C4057] block">
              Select Eligible AI Provider (18+ Free BYOK)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {BYOK_PROVIDER_ORDER.map((pid) => {
                const desc = BYOK_PROVIDER_CATALOG[pid];
                const slot = byokStatus?.providers?.[pid];
                const isSelected = selectedProvider === pid;
                const isActiveProvider = byokStatus?.activeProvider === pid;
                const slotStatus = slot?.status || 'not_configured';

                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => {
                      setSelectedProvider(pid);
                      setApiKeyInput('');
                      setShowApiKey(false);
                      setConfirmDeleteKey(false);
                      setPanelFeedback(null);
                    }}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#722F45] text-white border-[#722F45] shadow-xs'
                        : 'bg-white hover:bg-[#F9ECE0] text-[#2D2226] border-[#D5A3AE]/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="font-bold text-xs truncate">{desc.shortName}</span>
                      {isActiveProvider && (
                        <span
                          className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                            isSelected
                              ? 'bg-emerald-400/20 text-emerald-100 border border-emerald-200/40'
                              : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          }`}
                        >
                          Active
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-[10px] mt-1 font-semibold ${
                        isSelected ? 'text-[#F9ECE0]/90' : 'text-[#5A454C]'
                      }`}
                    >
                      {slotStatus === 'connected'
                        ? `Connected (${slot?.maskedKey?.slice(-4) || 'saved'})`
                        : slotStatus === 'disconnected'
                        ? 'Disconnected'
                        : slotStatus === 'invalid'
                        ? 'Invalid Key'
                        : 'Not Connected'}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Key Setup & Lifecycle Controls */}
            <div className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-[#722F45]">
                    {selectedProviderMeta.name}
                  </h3>
                  <p className="text-[11px] text-[#5A454C] mt-0.5">
                    {selectedProviderMeta.officialTermsSummary}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {byokStatus?.activeProvider !== selectedProvider && (
                    <button
                      type="button"
                      disabled={isKeyBusy}
                      onClick={() => void handleSetActiveProvider(selectedProvider)}
                      className="px-2.5 py-1 rounded-full border border-[#722F45]/40 bg-[#FAF6F0] hover:bg-[#F9ECE0] text-[#722F45] text-[10px] font-bold cursor-pointer"
                    >
                      Set as Active Provider
                    </button>
                  )}
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border shrink-0 uppercase ${
                      statusValue === 'connected'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : statusValue === 'disconnected'
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : statusValue === 'invalid'
                        ? 'bg-rose-50 text-rose-800 border-rose-200'
                        : 'bg-[#F9ECE0] text-[#722F45] border-[#D5A3AE]'
                    }`}
                  >
                    {statusValue.replace('_', ' ')}
                  </span>
                </div>
              </div>

              {activeSlot?.hasStoredKey && (
                <div className="p-3.5 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/60 space-y-2 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block">
                        Stored Masked Key Preview ({selectedProviderMeta.shortName})
                      </span>
                      <code className="text-xs font-mono font-bold text-[#2D2226]">
                        {activeSlot.maskedKey || '••••••••••••'}
                      </code>
                    </div>
                    <div className="text-right text-[11px] text-[#5A454C]">
                      {activeSlot.updatedAt && (
                        <span>
                          Updated: {new Date(activeSlot.updatedAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>

                  {activeSlot.lastTestMessage && (
                    <p className="text-[11px] text-[#4A383E] pt-1.5 border-t border-[#D5A3AE]/40">
                      <strong>Last Connection Check:</strong> {activeSlot.lastTestMessage}
                      {activeSlot.lastTestedAt
                        ? ` (${new Date(activeSlot.lastTestedAt).toLocaleString()})`
                        : ''}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      disabled={isKeyBusy}
                      onClick={handleTestConnection}
                      className="px-3 py-1.5 rounded-lg bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isKeyBusy ? 'animate-spin' : ''}`} />
                      <span>Test Connection</span>
                    </button>

                    {statusValue === 'connected' && byokStatus?.activeProvider !== selectedProvider && (
                      <button
                        type="button"
                        disabled={isKeyBusy}
                        onClick={() => void handleSetActiveProvider(selectedProvider)}
                        className="px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Use as Active AI</span>
                      </button>
                    )}

                    {statusValue === 'disconnected' ? (
                      <button
                        type="button"
                        disabled={isKeyBusy}
                        onClick={handleReconnect}
                        className="px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <PlugZap className="w-3.5 h-3.5" />
                        <span>Reconnect Key</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={isKeyBusy}
                        onClick={handleDisconnect}
                        className="px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Unplug className="w-3.5 h-3.5" />
                        <span>Disconnect Key</span>
                      </button>
                    )}

                    {!confirmDeleteKey ? (
                      <button
                        type="button"
                        disabled={isKeyBusy}
                        onClick={() => setConfirmDeleteKey(true)}
                        className="px-3 py-1.5 rounded-lg border border-rose-300 bg-white hover:bg-rose-50 text-rose-700 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete Key</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-1.5 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-lg">
                        <span className="text-[11px] font-bold text-rose-800">Confirm delete?</span>
                        <button
                          type="button"
                          disabled={isKeyBusy}
                          onClick={handleDeleteKey}
                          className="px-2 py-0.5 rounded bg-rose-700 text-white text-[10px] font-bold cursor-pointer"
                        >
                          Yes, Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteKey(false)}
                          className="px-2 py-0.5 rounded border border-[#D5A3AE] bg-white text-[#5A454C] text-[10px] font-bold cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <form onSubmit={handleSaveApiKey} autoComplete="off" className="space-y-3">
                <div>
                  <label
                    htmlFor="byok-credential-input"
                    className="block text-xs font-bold text-[#2D2226] mb-1"
                  >
                    {activeSlot?.hasStoredKey
                      ? `Replace / Update ${selectedProviderMeta.shortName} API Key`
                      : `Paste Your ${selectedProviderMeta.shortName} API Key`}
                  </label>
                  <div className="relative">
                    <input
                      id="byok-credential-input"
                      name={`byok-${selectedProvider}-credential`}
                      type={showApiKey ? 'text' : 'password'}
                      autoComplete="new-password"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      data-lpignore="true"
                      data-1p-ignore="true"
                      data-bwignore="true"
                      value={apiKeyInput}
                      onChange={(e) => setApiKeyInput(e.target.value)}
                      placeholder={selectedProviderMeta.placeholder}
                      className="w-full pl-3.5 pr-20 py-2.5 rounded-xl border border-[#D5A3AE] bg-[#FFF9F2] text-xs font-mono text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowApiKey((v) => !v)}
                      aria-label={showApiKey ? 'Hide API Key' : 'Show API Key'}
                      className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 rounded-lg bg-[#F9ECE0] hover:bg-[#E8D5C4] text-[#722F45] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      {showApiKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{showApiKey ? 'Hide' : 'Show'}</span>
                    </button>
                  </div>

                  {liveValidation && !liveValidation.valid && (
                    <p className="text-[11px] font-semibold text-rose-700 mt-1">
                      {liveValidation.error}
                    </p>
                  )}
                  {liveValidation && liveValidation.valid && liveValidation.normalizedNotice && (
                    <p className="text-[11px] font-semibold text-emerald-700 mt-1">
                      Format valid ({liveValidation.normalizedNotice})
                    </p>
                  )}

                  <p className="text-[10px] text-[#6C555C] mt-1">
                    {selectedProviderMeta.freeTierAndBillingNote} Cleared from browser memory immediately on submit and stored AES-256-GCM encrypted server-side.
                  </p>
                </div>

                <label className="flex items-center gap-2 text-[11px] font-semibold text-[#4A383E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={verifyBeforeSave}
                    onChange={(e) => setVerifyBeforeSave(e.target.checked)}
                    className="accent-[#722F45]"
                  />
                  <span>Run live {selectedProviderMeta.shortName} connection verification before saving</span>
                </label>

                <button
                  type="submit"
                  disabled={isKeyBusy || !apiKeyInput.trim()}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-50 text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <KeyRound className="w-4 h-4" />
                  <span>
                    {isKeyBusy
                      ? 'Saving & Verifying...'
                      : activeSlot?.hasStoredKey
                      ? `Update & Verify ${selectedProviderMeta.shortName} Key`
                      : `Save & Verify ${selectedProviderMeta.shortName} Key`}
                  </span>
                </button>
              </form>
            </div>

            {/* API Usage Dashboard */}
            <div className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#722F45]" />
                  <h3 className="text-sm font-bold text-[#722F45]">
                    Usage &amp; Quota Monitor ({selectedProviderMeta.shortName})
                  </h3>
                </div>
                <span className="text-[11px] font-semibold text-[#5A454C]">
                  {byokStatus?.activeProvider === selectedProvider ? 'Active Engine' : 'Standby Slot'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                <div className="p-2.5 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/50">
                  <span className="block text-lg font-extrabold text-[#722F45]">
                    {activeSlot?.usage?.totalRequests ?? 0}
                  </span>
                  <span className="text-[10px] font-semibold text-[#5A454C]">Total Calls</span>
                </div>
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
                  <span className="block text-lg font-extrabold text-emerald-800">
                    {activeSlot?.usage?.successfulRequests ?? 0}
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-900">Successful</span>
                </div>
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">
                  <span className="block text-lg font-extrabold text-amber-800">
                    {activeSlot?.usage?.quotaExceededCount ?? 0}
                  </span>
                  <span className="text-[10px] font-semibold text-amber-900">Quota Hits</span>
                </div>
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200">
                  <span className="block text-lg font-extrabold text-rose-800">
                    {activeSlot?.usage?.failedRequests ?? 0}
                  </span>
                  <span className="text-[10px] font-semibold text-rose-900">Failed</span>
                </div>
              </div>

              {/* Per-Feature Breakdown */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block">
                  Requests by Feature (Your Account Only)
                </span>
                {featureUsageEntries.length === 0 ? (
                  <p className="text-[11px] text-[#6C555C] bg-[#FAF6F0] p-2.5 rounded-lg border border-[#E8D5C4]">
                    No AI requests logged yet under {selectedProviderMeta.shortName}. Try AI Chat, Socratic Mentor, Aptitude Generator, Weekly AI Quiz, or Textbook Study Kit after connecting your key.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {featureUsageEntries.map(([featureKey, count]) => (
                      <span
                        key={featureKey}
                        className="px-2.5 py-1 rounded-lg bg-[#F9ECE0] border border-[#D5A3AE]/50 text-[11px] font-semibold text-[#2D2226]"
                      >
                        {FEATURE_LABELS[featureKey] || featureKey}:{' '}
                        <strong className="text-[#722F45]">{count}</strong>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Verified Supported Models */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Verified Models Checked</span>
                </span>
                {activeSlot?.supportedModelsChecked && activeSlot.supportedModelsChecked.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {activeSlot.supportedModelsChecked.map((modelId) => (
                      <span
                        key={modelId}
                        className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-900 border border-emerald-200 text-[10px] font-mono font-semibold"
                      >
                        {modelId}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-[#6C555C]">
                    Click <strong>Test Connection</strong> after saving your key to check active {selectedProviderMeta.shortName} model availability.
                  </p>
                )}
              </div>

              {/* Multimodal Capability Note for non-Gemini BYOK */}
              {selectedProvider !== 'google_gemini' && (
                <p className="text-[11px] text-[#5A454C] bg-[#FAF6F0] p-2.5 rounded-lg border border-[#E8D5C4]">
                  <strong>Note:</strong> Chat, Socratic Mentor, Aptitude Generator, Weekly Quizzes, and Textbook Study Kits run directly on your {selectedProviderMeta.shortName} key{selectedProvider === 'xai_grok' || selectedProvider === 'openai' || selectedProvider === 'anthropic' ? ' (including image analysis)' : ''}. Live Voice Coaching &amp; scanned PDF OCR require a connected Google Gemini BYOK key.
                </p>
              )}

              {/* Sanitized Recent Errors */}
              {activeSlot?.recentErrors && activeSlot.recentErrors.length > 0 && (
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 block">
                    Recent Sanitized Connection &amp; Quota Messages
                  </span>
                  <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                    {activeSlot.recentErrors.slice(0, 5).map((errEntry, idx) => (
                      <div
                        key={`${errEntry.timestamp}-${idx}`}
                        className="p-2 rounded-lg bg-rose-50/70 border border-rose-200 text-[11px] text-rose-950"
                      >
                        <div className="flex items-center justify-between gap-2 font-bold text-[10px] text-rose-800">
                          <span>
                            {FEATURE_LABELS[errEntry.feature] || errEntry.feature} (HTTP{' '}
                            {errEntry.statusCode || 500})
                          </span>
                          <span>{new Date(errEntry.timestamp).toLocaleTimeString()}</span>
                        </div>
                        <p className="mt-0.5 leading-snug">{errEntry.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Provider-Specific Setup Guide (Shown ONLY for 18+ verified accounts) */}
      {isByokPermittedForStudent && (
        <div className="rounded-2xl bg-[#F9ECE0] border border-[#D5A3AE]/60 overflow-hidden">
          <button
            type="button"
            onClick={() => setShowGuide((v) => !v)}
            className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F3E2D2] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#722F45] shrink-0" />
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-[#722F45]">
                  How to Get &amp; Connect Your {selectedProviderMeta.shortName} API Key (18+ Guide)
                </h3>
                <p className="text-[11px] text-[#5A454C]">
                  Step-by-step setup in {selectedProviderMeta.consoleName}, official age compliance, and separate billing responsibility.
                </p>
              </div>
            </div>
            {showGuide ? (
              <ChevronUp className="w-4 h-4 text-[#722F45] shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#722F45] shrink-0" />
            )}
          </button>

          {showGuide && (
            <div className="p-5 pt-2 border-t border-[#D5A3AE]/40 space-y-4 bg-white/70">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {selectedProviderMeta.setupSteps.map((stepText, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-white border border-[#D5A3AE]/50 flex items-start gap-2.5 text-xs"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#722F45] text-white font-bold text-[11px] flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <p className="text-[11px] text-[#4A383E] leading-relaxed">{stepText}</p>
                  </div>
                ))}
              </div>

              {selectedProvider === 'google_gemini' && (
                <details className="rounded-xl bg-white border border-[#D5A3AE]/50 p-3 text-xs">
                  <summary className="font-bold text-[#722F45] cursor-pointer">
                    View Detailed 10-Step Google AI Studio Walkthrough
                  </summary>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3">
                    {TEN_STEP_GUIDE.map((item) => (
                      <div
                        key={item.step}
                        className="p-2.5 rounded-lg bg-[#FAF4EE] border border-[#D5A3AE]/40 flex items-start gap-2"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#722F45] text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                          {item.step}
                        </span>
                        <div>
                          <p className="font-bold text-[#2D2226]">{item.title}</p>
                          <p className="text-[11px] text-[#5A454C]">{item.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </details>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/60 text-xs">
                <div className="flex items-start gap-2 text-[11px] text-[#4A383E] max-w-3xl">
                  <Info className="w-4 h-4 text-[#722F45] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-bold text-[#722F45]">
                      Free in PathFinder &bull; Separate Provider Billing Responsibility
                    </p>
                    <p className="leading-relaxed">
                      PathFinder AI is 100% free and never charges you to connect or run AI features. {selectedProviderMeta.freeTierAndBillingNote}
                    </p>
                    <p className="leading-relaxed text-[#6C555C]">
                      Your API key is AES-256-GCM encrypted per studentId &amp; provider, isolated behind signed HttpOnly cookies, and never placed in browser storage.
                    </p>
                  </div>
                </div>
                <a
                  href={selectedProviderMeta.consoleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
                >
                  <span>Open {selectedProviderMeta.consoleName}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
