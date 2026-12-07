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
    title: 'Open Google AI Studio (18+ Account / Parent Account)',
    detail: 'Go to aistudio.google.com in your browser. Students aged 15–17 must use an account owned and managed by a parent or guardian.',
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
  const [registerGuardianByokAuth, setRegisterGuardianByokAuth] = useState(false);
  const [linkCurrentWorkspace, setLinkCurrentWorkspace] = useState(true);
  const [isAuthBusy, setIsAuthBusy] = useState(false);
  const [inlineGuardianConsent, setInlineGuardianConsent] = useState(false);
  const [inlineGuardianByokAuth, setInlineGuardianByokAuth] = useState(false);
  const [isGuardianAuthBusy, setIsGuardianAuthBusy] = useState(false);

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

  // Setup guide collapsible state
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
      if (s.student?.compliance) {
        setInlineGuardianConsent(Boolean(s.student.compliance.parentalConsentConfirmed));
        setInlineGuardianByokAuth(Boolean(s.student.compliance.guardianByokAuthorized));
      }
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
  const effectiveNumericAge =
    typeof profile?.age === 'number' ? profile.age : serverCompliance?.declaredAge;
  const isUnder15 = typeof effectiveNumericAge === 'number' && effectiveNumericAge < 15;
  const isUnder18 =
    localProfileIsMinor ||
    serverCompliance?.ageGroup === 'under_18' ||
    (typeof serverCompliance?.declaredAge === 'number' && serverCompliance.declaredAge < 18);
  const isMinor15To17 = isUnder18 && !isUnder15;
  const isAdultVerified =
    !localProfileIsMinor &&
    serverCompliance?.ageGroup === 'adult_18_plus' &&
    !(typeof serverCompliance?.declaredAge === 'number' && serverCompliance.declaredAge < 18);
  const isGuardianAuthorizedMinor = Boolean(
    session.authenticated &&
      isMinor15To17 &&
      serverCompliance?.parentalConsentConfirmed &&
      serverCompliance?.guardianByokAuthorized
  );
  const isByokPermittedForStudent = Boolean(
    session.authenticated && (isAdultVerified || isGuardianAuthorizedMinor)
  );
  const isProviderEligibleForStudent = (pid: ByokProviderId): boolean =>
    isAdultVerified ||
    (isGuardianAuthorizedMinor && (pid === 'google_gemini' || pid === 'xai_grok'));

  useEffect(() => {
    if (
      isGuardianAuthorizedMinor &&
      selectedProvider !== 'google_gemini' &&
      selectedProvider !== 'xai_grok'
    ) {
      setSelectedProvider('google_gemini');
    }
  }, [isGuardianAuthorizedMinor, selectedProvider]);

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
      const guardianByokAllowedAtSignup = effectiveAgeGroup === 'under_18' && !isUnder15;
      const guardianByokConfirmed = guardianByokAllowedAtSignup && registerGuardianByokAuth;

      const res = await authService.register({
        username: cleanUser,
        passcode: passcodeInput,
        displayName: displayNameInput.trim() || profile?.name || cleanUser,
        studentId: linkCurrentWorkspace ? activeStudentId : undefined,
        declaredAge: typeof profile?.age === 'number' ? profile.age : undefined,
        ageGroup: effectiveAgeGroup,
        parentalConsentConfirmed:
          effectiveAgeGroup === 'under_18'
            ? registerParentalConsent || guardianByokConfirmed
            : false,
        guardianByokAuthorized: guardianByokConfirmed,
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
            ? `Signed in as @${res.student.username} (18+ verified). Connect your own AI provider key below (API usage costs remain separate from PathFinder AI subscription fees).`
            : res.student.compliance.guardianByokAuthorized
            ? `Signed in as @${res.student.username} (Ages 15–17 with Parent/Guardian Authorization). Standard PathFinder subscription & access rules apply — a parent or guardian can connect a Google Gemini or xAI Grok API key below.`
            : `Signed in as @${res.student.username} with Under-18 safety protections active. Standard PathFinder access rules apply for built-in tools; a parent/guardian can authorize Gemini or Grok below.`,
      });
    } finally {
      setIsAuthBusy(false);
    }
  };

  const handleGuardianAuthorizationUpdate = async (authorize: boolean) => {
    setPanelFeedback(null);
    if (!session.authenticated) return;
    if (authorize && (!inlineGuardianConsent || !inlineGuardianByokAuth)) {
      setPanelFeedback({
        type: 'error',
        text: 'Please confirm both parent/guardian checkboxes to authorize a parent-managed Google Gemini or xAI Grok API key.',
      });
      return;
    }

    setIsGuardianAuthBusy(true);
    try {
      const res = await authService.updateComplianceSettings({
        ageGroup: 'under_18',
        parentalConsentConfirmed: authorize ? true : Boolean(serverCompliance?.parentalConsentConfirmed),
        guardianByokAuthorized: authorize,
      });
      if (!res.ok || !res.student) {
        setPanelFeedback({
          type: 'error',
          text: res.error || 'Could not update parent/guardian API authorization.',
        });
        return;
      }
      await refreshAllStatus();
      onAuthWorkspaceChanged?.();
      if (authorize && selectedProvider !== 'google_gemini' && selectedProvider !== 'xai_grok') {
        setSelectedProvider('google_gemini');
      }
      setPanelFeedback({
        type: authorize ? 'success' : 'warning',
        text: authorize
          ? 'Parent/guardian API setup authorization confirmed for ages 15–17. A parent or guardian may now enter and verify a Google Gemini or xAI Grok API key below.'
          : 'Parent/guardian BYOK authorization revoked. Any saved keys have been disconnected automatically; built-in non-AI tools continue following your PathFinder account access rules.',
      });
    } finally {
      setIsGuardianAuthBusy(false);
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
        text: isMinor15To17
          ? 'Parent/guardian consent and API setup authorization must be confirmed before saving a Google Gemini or xAI Grok API key.'
          : 'API key setup requires verified 18+ eligibility or 15–17 parent/guardian authorization.',
      });
      return;
    }

    if (!isProviderEligibleForStudent(selectedProvider)) {
      setPanelFeedback({
        type: 'error',
        text: `${selectedProviderMeta.shortName} requires an 18+ adult account. Ages 15–17 can connect Google Gemini or xAI Grok via a parent/guardian-managed account.`,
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
  const statusBadge = !isByokPermittedForStudent && session.authenticated
    ? {
        label: isUnder15
          ? 'Under-15 Protected Mode'
          : isMinor15To17
          ? 'Ages 15–17 (Guardian Approval Needed)'
          : 'Age Verification Pending',
        cls: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      }
    : (byokStatus?.totalConnectedProviders ?? 0) > 0
    ? {
        label: `Connected (${BYOK_PROVIDER_CATALOG[byokStatus?.activeProvider || 'google_gemini'].shortName}${isGuardianAuthorizedMinor ? ' · Guardian Key' : ''})`,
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
        label: isGuardianAuthorizedMinor ? 'Guardian BYOK Ready' : 'Not Configured',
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
            Student Account, BYOK Providers &amp; Usage
          </h2>
          <p className="text-xs text-[#5A454C] mt-0.5">
            All students follow standard PathFinder AI subscription and access rules, and PathFinder never uses the developer&apos;s personal API key. Verified 18+ students—and ages 15–17 via a parent/guardian-managed Google Gemini or xAI Grok account—connect encrypted keys separately from PathFinder fees.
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
                    {isUnder15
                      ? 'Age Group: Under 15 (Protected Mode)'
                      : isGuardianAuthorizedMinor
                      ? 'Ages 15–17 (Guardian BYOK Authorized)'
                      : isUnder18
                      ? 'Ages 15–17 (Safeguards Active)'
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
                    <div className="space-y-1.5 pt-1">
                      <label className="flex items-start gap-2 text-[11px] text-[#4A383E] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={registerParentalConsent || (!isUnder15 && registerGuardianByokAuth)}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setRegisterParentalConsent(checked);
                            if (!checked) setRegisterGuardianByokAuth(false);
                          }}
                          className="mt-0.5 accent-[#722F45]"
                        />
                        <span>
                          Parent/guardian consent confirmed for under-18 study mode and strict minor privacy protections.
                        </span>
                      </label>
                      {!isUnder15 && (
                        <label className="flex items-start gap-2 text-[11px] text-[#4A383E] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={registerGuardianByokAuth}
                            onChange={(e) => {
                              const checked = e.target.checked;
                              setRegisterGuardianByokAuth(checked);
                              if (checked) setRegisterParentalConsent(true);
                            }}
                            className="mt-0.5 accent-[#722F45]"
                          />
                          <span>
                            Parent/Guardian Assisted Setup (Ages 15–17): Parent or guardian authorizes connecting a Google Gemini or xAI Grok API key owned and managed by the parent/guardian&apos;s adult account.
                          </span>
                        </label>
                      )}
                    </div>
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

      {/* Step 2: Age-Compliant Access Enforcement & Parent/Guardian Authorization (Ages 15-17) */}
      {session.authenticated && !isByokPermittedForStudent && (
        <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE] space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-bold text-[#722F45]">
                {isUnder15
                  ? 'Protected Student Mode Active (Under Age 15)'
                  : isMinor15To17
                  ? 'Parent / Guardian Assisted API Setup Required (Ages 15–17)'
                  : 'Eligibility Verification Required Before Connecting API Keys'}
              </h3>
              <p className="text-xs text-[#4A383E] leading-relaxed">
                {isUnder15
                  ? 'Third-party AI API keys remain disabled for students under age 15. Built-in PathFinder quizzes, syllabi, study planner, smart notes, and roadmaps follow your standard PathFinder account access rules.'
                  : isMinor15To17
                  ? 'Students aged 15–17 can use Google Gemini or xAI Grok through an API account created and managed by their parent or guardian (never a shared PathFinder developer key). Standard PathFinder subscription and access rules apply; review provider policies below with a parent or guardian to enable Gemini and Grok setup. OpenAI, Anthropic, Mistral, and Groq remain restricted to 18+ accounts.'
                  : 'Confirm 15–17 parent/guardian authorization (for Gemini or Grok) or 18+ eligibility in Privacy & Age Settings before connecting an API key, or continue using built-in learning tools under your PathFinder account access rules.'}
              </p>
            </div>
          </div>

          {isMinor15To17 && (
            <div className="p-4 rounded-xl bg-white border border-[#D5A3AE] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#722F45]">
                  Parent / Guardian Authorization for Ages 15–17 (Google Gemini &amp; xAI Grok)
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold">
                  Guardian-Managed BYOK
                </span>
              </div>
              <p className="text-[11px] text-[#5A454C] leading-relaxed">
                Because Google AI Studio and xAI Console API billing/contracts require an 18+ adult holder, a parent or guardian must create the Google Gemini or xAI Grok API key on their own adult account and supervise student usage. Third-party API quotas or charges belong solely to the parent/guardian&apos;s provider account. Student PII minimization remains strictly enforced.
              </p>
              <div className="space-y-2 text-xs text-[#2D2226]">
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inlineGuardianConsent}
                    onChange={(e) => {
                      setInlineGuardianConsent(e.target.checked);
                      if (!e.target.checked) setInlineGuardianByokAuth(false);
                    }}
                    className="mt-0.5 accent-[#722F45]"
                  />
                  <span>
                    <strong>Parent / Guardian Consent:</strong> I am the parent or legal guardian approving under-18 study mode and minor privacy safeguards for this account.
                  </span>
                </label>
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inlineGuardianByokAuth}
                    onChange={(e) => {
                      setInlineGuardianByokAuth(e.target.checked);
                      if (e.target.checked) setInlineGuardianConsent(true);
                    }}
                    className="mt-0.5 accent-[#722F45]"
                  />
                  <span>
                    <strong>Parent / Guardian API Setup Authorization:</strong> I authorize connecting a Google Gemini or xAI Grok API key owned and managed by my adult account, and accept responsibility for that provider account&apos;s terms and usage quotas.
                  </span>
                </label>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-[11px] text-[#6C555C]">
                  Encrypted server-side per student account via AES-256-GCM; never stored in browser storage.
                </span>
                <button
                  type="button"
                  disabled={isGuardianAuthBusy || !inlineGuardianConsent || !inlineGuardianByokAuth}
                  onClick={() => void handleGuardianAuthorizationUpdate(true)}
                  className="px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-50 text-white text-xs font-bold cursor-pointer shrink-0"
                >
                  {isGuardianAuthBusy
                    ? 'Authorizing...'
                    : 'Authorize Parent/Guardian Setup (Gemini & Grok)'}
                </button>
              </div>
            </div>
          )}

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
              Non-AI Academic Modules Available Under Your Account Plan: Daily Quizzes, Continuous 1-Year Weekly Quizzes, Study Planner, Smart Notes, Career Explorer, Roadmaps, Skill Gap Tracker, and All-28-State Degree Syllabi.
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

      {/* Step 2B: Multi-Provider BYOK Vault + Usage Dashboard (18+ OR 15-17 Guardian-Authorized Gemini/Grok) */}
      {isByokPermittedForStudent && (
        <div className="space-y-5">
          {/* BYOK Cost Separation & Responsibility Disclosure */}
          <div className="p-4 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE] flex flex-col sm:flex-row sm:items-start justify-between gap-3 text-xs">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-[#722F45]">
                  {isGuardianAuthorizedMinor
                    ? 'Ages 15–17 Parent/Guardian-Managed BYOK Active — Separate From PathFinder Subscription'
                    : 'Own-Key AI Access — Third-Party API Costs Are Separate From PathFinder Fees'}
                </p>
                <p className="text-[#4A383E] leading-relaxed">
                  {isGuardianAuthorizedMinor
                    ? 'Parent/guardian consent and API setup authorization are active under standard PathFinder AI subscription and access rules. A parent or guardian may connect and manage a Google Gemini or xAI Grok key from their adult provider account. Keys are encrypted via AES-256-GCM per student account, minor PII minimization stays enabled, PathFinder never uses a developer personal key, and third-party API quotas or charges belong strictly to the guardian account separately from PathFinder fees.'
                    : 'All students follow existing PathFinder AI subscription and access rules, and PathFinder never uses a developer personal API key. Your keys are encrypted with AES-256-GCM bound strictly to your student account. Third-party API rate limits, quotas, and token billing belong solely to your own provider account and remain separate from PathFinder AI subscription fees.'}
                </p>
              </div>
            </div>
            {isGuardianAuthorizedMinor && (
              <button
                type="button"
                disabled={isGuardianAuthBusy}
                onClick={() => void handleGuardianAuthorizationUpdate(false)}
                className="px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-[11px] font-bold shrink-0 cursor-pointer self-start"
              >
                Revoke Guardian BYOK
              </button>
            )}
          </div>

          {/* Provider Selector Tabs */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C4057] block">
              {isGuardianAuthorizedMinor
                ? 'Select Authorized AI Provider (Ages 15–17 Guardian BYOK: Gemini or xAI Grok)'
                : 'Select Eligible AI Provider (18+ Student BYOK)'}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {BYOK_PROVIDER_ORDER.map((pid) => {
                const desc = BYOK_PROVIDER_CATALOG[pid];
                const slot = byokStatus?.providers?.[pid];
                const isSelected = selectedProvider === pid;
                const isActiveProvider = byokStatus?.activeProvider === pid;
                const slotStatus = slot?.status || 'not_configured';
                const providerAllowed = isProviderEligibleForStudent(pid);

                return (
                  <button
                    key={pid}
                    type="button"
                    disabled={!providerAllowed}
                    title={
                      !providerAllowed
                        ? `${desc.shortName} requires 18+ account eligibility. Ages 15–17 can use Google Gemini or xAI Grok with parent/guardian authorization.`
                        : desc.name
                    }
                    onClick={() => {
                      if (!providerAllowed) return;
                      setSelectedProvider(pid);
                      setApiKeyInput('');
                      setShowApiKey(false);
                      setConfirmDeleteKey(false);
                      setPanelFeedback(null);
                    }}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      !providerAllowed
                        ? 'bg-[#F5EFEA] text-[#8C7A80] border-[#E0D2CE] opacity-65 cursor-not-allowed'
                        : isSelected
                        ? 'bg-[#722F45] text-white border-[#722F45] shadow-xs cursor-pointer'
                        : 'bg-white hover:bg-[#F9ECE0] text-[#2D2226] border-[#D5A3AE]/70 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="font-bold text-xs truncate">{desc.shortName}</span>
                      {!providerAllowed ? (
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-white text-[#722F45] border border-[#D5A3AE]/60 shrink-0">
                          18+ Only
                        </span>
                      ) : isActiveProvider ? (
                        <span
                          className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                            isSelected
                              ? 'bg-emerald-400/20 text-emerald-100 border border-emerald-200/40'
                              : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          }`}
                        >
                          Active
                        </span>
                      ) : null}
                    </div>
                    <p
                      className={`text-[10px] mt-1 font-semibold ${
                        !providerAllowed
                          ? 'text-[#7A666D]'
                          : isSelected
                          ? 'text-[#F9ECE0]/90'
                          : 'text-[#5A454C]'
                      }`}
                    >
                      {!providerAllowed
                        ? 'Restricted under 18'
                        : slotStatus === 'connected'
                        ? `Connected (${slot?.maskedKey?.slice(-4) || 'saved'})`
                        : slotStatus === 'disconnected'
                        ? 'Disconnected'
                        : slotStatus === 'invalid'
                        ? 'Invalid Key'
                        : isGuardianAuthorizedMinor
                        ? 'Guardian Eligible'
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

      {/* Step 3: Provider-Specific Setup Guide (18+ OR Parent/Guardian Assisted for Ages 15-17) */}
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
                  {isGuardianAuthorizedMinor
                    ? `Parent / Guardian Assisted Setup Guide: ${selectedProviderMeta.shortName} (Ages 15–17)`
                    : `How to Get & Connect Your ${selectedProviderMeta.shortName} API Key (18+ Guide)`}
                </h3>
                <p className="text-[11px] text-[#5A454C]">
                  {isGuardianAuthorizedMinor
                    ? `Parent or guardian creates and manages the ${selectedProviderMeta.shortName} key in ${selectedProviderMeta.consoleName} on their adult account.`
                    : `Step-by-step setup in ${selectedProviderMeta.consoleName}, official age compliance, and separate billing responsibility.`}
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
                      Standard PathFinder Subscription Rules &bull; Separate Provider API Billing
                    </p>
                    <p className="leading-relaxed">
                      All students follow existing PathFinder AI subscription and access rules, and no developer personal key is used. {selectedProviderMeta.freeTierAndBillingNote}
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
