import React, { useEffect, useRef, useState } from 'react';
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
  ChevronDown,
  Lock,
  Cpu,
  Eye,
  EyeOff,
  ShieldAlert,
  Languages,
} from 'lucide-react';
import {
  authService,
  AuthSessionState,
  PublicByokStatusPayload,
  StudentAgeGroup,
} from '../services/authService';
import { storageService } from '../services/storageService';
import { StudentProfile } from '../types';
import {
  BYOK_PROVIDER_CATALOG,
  BYOK_PROVIDER_ORDER,
  ByokProviderId,
  normalizeAndValidateProviderApiKey,
} from '../utils/geminiKeyValidation';
import {
  SCHEDULED_LANGUAGES,
  getLanguageMeta,
  getSetupMessagesForLanguage,
  isValidScheduledLanguageCode,
} from '../../shared/indicSetupI18n';
import type {
  ScheduledLanguageCode,
  ScheduledLanguageMeta,
  SetupGuideMessages,
} from '../../shared/indicSetupI18n';
import { ApiSetupGuidePanel } from './ApiSetupGuideModal';

const SETUP_LANG_STORAGE_KEY = 'pf_setup_guide_lang';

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

const MINOR_GUARDIAN_ELIGIBLE_PROVIDERS = new Set<ByokProviderId>(['openai', 'mistral']);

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

  // Student auth form state (independent of API keys)
  const [authTab, setAuthTab] = useState<'register' | 'login'>('register');
  const [usernameInput, setUsernameInput] = useState('');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [displayNameInput, setDisplayNameInput] = useState(profile?.name || '');
  const [registerAgeGroup, setRegisterAgeGroup] = useState<StudentAgeGroup>(() => {
    if (typeof profile?.age === 'number') {
      return profile.age < 18 ? 'under_18' : 'adult_18_plus';
    }
    return 'adult_18_plus';
  });
  const [registerParentalConsent, setRegisterParentalConsent] = useState(false);
  const [registerGuardianByokAuth, setRegisterGuardianByokAuth] = useState(false);
  const [linkCurrentWorkspace, setLinkCurrentWorkspace] = useState(true);
  const [isAuthBusy, setIsAuthBusy] = useState(false);

  // Inline guardian authorization state (ages 13-17 for OpenAI/Mistral)
  const [inlineGuardianConsent, setInlineGuardianConsent] = useState(false);
  const [inlineGuardianByokAuth, setInlineGuardianByokAuth] = useState(false);
  const [isGuardianAuthBusy, setIsGuardianAuthBusy] = useState(false);

  // Passcode update
  const [showPasscodeForm, setShowPasscodeForm] = useState(false);
  const [currentPasscodeInput, setCurrentPasscodeInput] = useState('');
  const [newPasscodeInput, setNewPasscodeInput] = useState('');
  const [isPasscodeBusy, setIsPasscodeBusy] = useState(false);

  // Provider selection + transient API key input (never saved in browser storage)
  const [selectedProvider, setSelectedProvider] = useState<ByokProviderId>(
    () => authService.getCachedByokStatus()?.activeProvider || 'google_gemini'
  );
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);
  const [isKeyBusy, setIsKeyBusy] = useState(false);
  const [confirmDeleteKey, setConfirmDeleteKey] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [showUsageDetails, setShowUsageDetails] = useState(false);
  const keyInputRef = useRef<HTMLInputElement | null>(null);

  // Multilingual setup & error localization (UI language preference only — never stores secrets)
  const [guideLang, setGuideLang] = useState<ScheduledLanguageCode>(() => {
    try {
      const saved = typeof window !== 'undefined' ? window.localStorage.getItem(SETUP_LANG_STORAGE_KEY) : null;
      return isValidScheduledLanguageCode(saved) ? saved : 'en';
    } catch {
      return 'en';
    }
  });
  const [guideMeta, setGuideMeta] = useState<ScheduledLanguageMeta>(() => getLanguageMeta(guideLang));
  const [guideMessages, setGuideMessages] = useState<SetupGuideMessages>(
    () => getSetupMessagesForLanguage(guideLang).messages
  );
  const [isTranslating, setIsTranslating] = useState(false);

  const [panelFeedback, setPanelFeedback] = useState<{
    type: 'success' | 'error' | 'warning';
    text: string;
    localizedTitle?: string;
    localizedGuidance?: string;
  } | null>(null);

  const applyGuideLanguage = async (targetCode: ScheduledLanguageCode, errorToTranslate?: string) => {
    const safeCode: ScheduledLanguageCode = isValidScheduledLanguageCode(targetCode) ? targetCode : 'en';
    setGuideLang(safeCode);
    const localPack = getSetupMessagesForLanguage(safeCode);
    setGuideMeta(localPack.language);
    setGuideMessages(localPack.messages);
    try {
      window.localStorage.setItem(SETUP_LANG_STORAGE_KEY, safeCode);
    } catch {
      // ignore storage restrictions
    }
    setIsTranslating(true);
    try {
      const serverPack = await authService.fetchSetupTranslation(safeCode, errorToTranslate);
      setGuideMeta(serverPack.language);
      setGuideMessages(serverPack.messages);
      if (errorToTranslate && serverPack.translatedError) {
        setPanelFeedback((prev) =>
          prev && prev.type === 'error'
            ? {
                ...prev,
                localizedTitle: serverPack.translatedError?.localizedTitle,
                localizedGuidance: serverPack.translatedError?.localizedGuidance,
              }
            : prev
        );
      }
    } finally {
      setIsTranslating(false);
    }
  };

  const refreshAllStatus = async () => {
    await authService.refreshSessionAndByok();
    await authService.fetchProviderStatus();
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
    if (guideLang !== 'en') {
      void applyGuideLanguage(guideLang);
    }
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

  // Compliance evaluation synchronized with backend provider policy
  const serverCompliance = session.student?.compliance;
  const localProfileIsMinor = typeof profile?.age === 'number' && profile.age < 18;
  const effectiveNumericAge =
    typeof profile?.age === 'number' ? profile.age : serverCompliance?.declaredAge;
  const isUnder13 = typeof effectiveNumericAge === 'number' && effectiveNumericAge < 13;
  const isUnder18 =
    localProfileIsMinor ||
    serverCompliance?.ageGroup === 'under_18' ||
    (typeof serverCompliance?.declaredAge === 'number' && serverCompliance.declaredAge < 18);
  const isMinor13To17 = isUnder18 && !isUnder13;
  const isAdultVerified =
    !localProfileIsMinor &&
    serverCompliance?.ageGroup === 'adult_18_plus' &&
    !(typeof serverCompliance?.declaredAge === 'number' && serverCompliance.declaredAge < 18);
  const isGuardianAuthorizedMinor = Boolean(
    session.authenticated &&
      isMinor13To17 &&
      serverCompliance?.parentalConsentConfirmed &&
      serverCompliance?.guardianByokAuthorized
  );

  // If 13-17 guardian-authorized user currently points to an 18+ provider, default cleanly to OpenAI
  useEffect(() => {
    if (
      session.authenticated &&
      isMinor13To17 &&
      !MINOR_GUARDIAN_ELIGIBLE_PROVIDERS.has(selectedProvider)
    ) {
      setSelectedProvider('openai');
    }
  }, [session.authenticated, isMinor13To17, selectedProvider]);

  const isProviderEligibleForStudent = (pid: ByokProviderId): boolean => {
    if (!session.authenticated) return true;
    if (isAdultVerified) return true;
    if (isGuardianAuthorizedMinor && MINOR_GUARDIAN_ELIGIBLE_PROVIDERS.has(pid)) return true;
    return false;
  };

  const selectedProviderMeta = BYOK_PROVIDER_CATALOG[selectedProvider];
  const activeSlot =
    byokStatus?.providers?.[selectedProvider] ||
    (selectedProvider === byokStatus?.provider ? byokStatus : undefined);
  const isSelectedProviderVerified = Boolean(
    activeSlot?.connected && activeSlot?.lastTestOk === true
  );
  const isSelectedProviderActiveAndVerified = Boolean(
    isSelectedProviderVerified && byokStatus?.activeProvider === selectedProvider
  );

  const selectedProviderAgeRestrictionReason = (() => {
    if (!session.authenticated) return null;
    if (isUnder13) {
      return 'Students under age 13 have third-party AI API keys disabled for safety. All built-in PathFinder non-AI study tools remain accessible.';
    }
    if (isUnder18 && !MINOR_GUARDIAN_ELIGIBLE_PROVIDERS.has(selectedProvider)) {
      return `${selectedProviderMeta.shortName} requires an 18+ account under official provider terms (${selectedProviderMeta.officialTermsSummary}). Ages 13–17 may use OpenAI or Mistral AI with parent/guardian permission.`;
    }
    if (isMinor13To17 && MINOR_GUARDIAN_ELIGIBLE_PROVIDERS.has(selectedProvider) && !isGuardianAuthorizedMinor) {
      return `Ages 13–17 require parent or guardian confirmation below to connect a guardian-managed ${selectedProviderMeta.shortName} key.`;
    }
    if (!isAdultVerified && !isUnder18) {
      return 'Please confirm your age bracket in Privacy & Age Settings before connecting an API key.';
    }
    return null;
  })();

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
      const guardianByokAllowedAtSignup = effectiveAgeGroup === 'under_18' && !isUnder13;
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
            ? `Signed in as @${res.student.username}. Select a provider and click Verify & Save below whenever you want to enable AI features (optional — non-AI study tools already work).`
            : res.student.compliance.guardianByokAuthorized
            ? `Signed in as @${res.student.username} (Ages 13–17 with Parent/Guardian Authorization). You can connect a guardian-managed OpenAI or Mistral API key below.`
            : `Signed in as @${res.student.username}. All non-AI study tools are ready. Under-18 safeguards are active.`,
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
        text: `Welcome back, @${res.student.username}. Your saved account settings and study data are loaded.`,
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
      await authService.fetchProviderStatus();
      onAuthWorkspaceChanged?.();
      setPanelFeedback({
        type: 'success',
        text: 'Signed out cleanly. Your encrypted API key and saved progress remain isolated and locked.',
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

  const handleGuardianAuthorizationUpdate = async (authorize: boolean) => {
    setPanelFeedback(null);
    if (!session.authenticated) return;
    if (authorize && (!inlineGuardianConsent || !inlineGuardianByokAuth)) {
      setPanelFeedback({
        type: 'error',
        text: 'Please confirm both parent/guardian checkboxes to authorize a parent-managed OpenAI or Mistral API key.',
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
          text: res.error || 'Could not update parent/guardian authorization.',
        });
        return;
      }
      await refreshAllStatus();
      onAuthWorkspaceChanged?.();
      if (authorize && !MINOR_GUARDIAN_ELIGIBLE_PROVIDERS.has(selectedProvider)) {
        setSelectedProvider('openai');
      }
      setPanelFeedback({
        type: authorize ? 'success' : 'warning',
        text: authorize
          ? 'Parent/guardian authorization confirmed for ages 13–17. You can now enter and verify an OpenAI or Mistral API key.'
          : 'Guardian authorization removed. Saved keys have been disconnected cleanly.',
      });
    } finally {
      setIsGuardianAuthBusy(false);
    }
  };

  const handleVerifyAndSaveKey = async (e: React.FormEvent) => {
    e.preventDefault();
    setPanelFeedback(null);

    if (!session.authenticated) {
      setPanelFeedback({
        type: 'error',
        text: 'Please sign in or create your student account above first so your API key is encrypted under your private account.',
      });
      return;
    }

    if (selectedProviderAgeRestrictionReason) {
      setPanelFeedback({
        type: 'error',
        text: selectedProviderAgeRestrictionReason,
      });
      return;
    }

    const validation = normalizeAndValidateProviderApiKey(selectedProvider, apiKeyInput);
    if (!validation.valid) {
      const errMsg = validation.error || `Please enter a valid ${selectedProviderMeta.shortName} API key.`;
      setPanelFeedback({
        type: 'error',
        text: errMsg,
      });
      if (guideLang !== 'en') {
        void applyGuideLanguage(guideLang, errMsg);
      }
      return;
    }

    setIsKeyBusy(true);
    try {
      const res = await authService.saveByokKey(validation.cleanKey, true, selectedProvider);
      if (!res.ok) {
        const errMsg = res.error || `${selectedProviderMeta.shortName} could not verify this API key.`;
        setPanelFeedback({
          type: 'error',
          text: errMsg,
        });
        if (guideLang !== 'en') {
          void applyGuideLanguage(guideLang, errMsg);
        }
        return;
      }

      setApiKeyInput('');
      setShowApiKey(false);
      await refreshAllStatus();
      const noticeSuffix = validation.normalizedNotice ? ` (${validation.normalizedNotice})` : '';
      const slotPreview =
        res.status?.providers?.[selectedProvider]?.maskedKey ||
        res.status?.maskedKey ||
        'saved';

      setPanelFeedback({
        type: 'success',
        text: `${selectedProviderMeta.shortName} key verified, encrypted, and connected (${slotPreview})${noticeSuffix}. AI features now use only your own provider quota.`,
      });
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
      if (!res.ok && guideLang !== 'en') {
        void applyGuideLanguage(guideLang, res.message);
      }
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
          ? `${BYOK_PROVIDER_CATALOG[providerId].shortName} is now your active AI provider.`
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
          ? `Disconnected your ${selectedProviderMeta.shortName} key. No AI requests will use it until reconnected.`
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
      const verified = Boolean(res.byokStatus?.providers?.[selectedProvider]?.connected);
      setPanelFeedback({
        type: res.ok ? (verified ? 'success' : 'warning') : 'error',
        text: res.ok
          ? verified
            ? `${selectedProviderMeta.shortName} key reconnected and verified active.`
            : `${selectedProviderMeta.shortName} key restored, but still needs live verification — click Test Connection below.`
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
          ? `Deleted your encrypted ${selectedProviderMeta.shortName} key permanently from PathFinder server storage.`
          : res.error || 'Could not delete API key.',
      });
    } finally {
      setIsKeyBusy(false);
    }
  };

  const startReplaceKeyFlow = () => {
    setShowApiKey(false);
    setPanelFeedback(null);
    keyInputRef.current?.focus();
    keyInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const liveValidation = apiKeyInput
    ? normalizeAndValidateProviderApiKey(selectedProvider, apiKeyInput)
    : null;

  const statusValue = activeSlot?.status || 'not_configured';
  const activeVerifiedProviderId =
    byokStatus?.activeProvider &&
    byokStatus?.providers?.[byokStatus.activeProvider]?.connected &&
    byokStatus?.providers?.[byokStatus.activeProvider]?.lastTestOk === true
      ? byokStatus.activeProvider
      : null;

  const headerStatusBadge = !session.authenticated
    ? {
        label: 'Sign In to Save Key',
        cls: 'bg-amber-50 text-amber-900 border-amber-200',
      }
    : activeVerifiedProviderId
    ? {
        label: `Connected (${BYOK_PROVIDER_CATALOG[activeVerifiedProviderId].shortName})`,
        cls: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      }
    : isUnder13
    ? {
        label: 'Under-13 Protected Mode',
        cls: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      }
    : isMinor13To17 && !isGuardianAuthorizedMinor
    ? {
        label: 'Ages 13–17 (Guardian Consent Needed)',
        cls: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      }
    : statusValue === 'untested'
    ? {
        label: 'Needs Live Verification',
        cls: 'bg-amber-50 text-amber-800 border-amber-200',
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
        label: 'Not Connected Yet',
        cls: 'bg-[#F9ECE0] text-[#722F45] border-[#D5A3AE]',
      };

  const featureUsageEntries = Object.entries(activeSlot?.usage?.featureCounts || {}).filter(
    ([, count]) => Number(count) > 0
  );

  const openAndScrollToGuide = () => {
    setShowGuide(true);
    setTimeout(() => {
      document.getElementById('api-setup-guide-section')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 60);
  };

  return (
    <section
      id="api-configuration-section"
      className="font-multilingual no-print bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/70 p-4 sm:p-7 shadow-xs space-y-6"
    >
      {/* Header + Mobile-Friendly Language & Visual Guide Controls */}
      <div className="space-y-3 pb-4 border-b border-[#D5A3AE]/40">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div dir={guideMeta.dir}>
            <div dir="ltr" className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#722F45]" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057]">
                Student Account &amp; AI Configuration
              </span>
            </div>
            <h2 className="text-xl font-bold text-[#722F45] font-serif-accent mt-0.5">
              {guideMessages.panelTitle}
            </h2>
            <p className="text-xs text-[#5A454C] mt-0.5 max-w-2xl leading-relaxed">
              {guideMessages.panelSubtitle}
            </p>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-bold border self-start sm:self-center shrink-0 ${headerStatusBadge.cls}`}
          >
            {headerStatusBadge.label}
          </span>
        </div>

        {/* Multilingual Bar (All 22 Eighth Schedule Languages + Translate + How to Get API Key) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/60">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="panel-language-select" className="text-xs font-bold text-[#722F45] inline-flex items-center gap-1.5">
              <Languages className="w-4 h-4 shrink-0" />
              <span>{guideMessages.languageLabel}:</span>
            </label>
            <select
              id="panel-language-select"
              value={guideLang}
              onChange={(e) => void applyGuideLanguage(e.target.value as ScheduledLanguageCode)}
              className="min-h-[44px] sm:min-h-[38px] px-3 py-1.5 rounded-xl border border-[#D5A3AE] bg-white text-xs font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45] cursor-pointer max-w-[230px]"
            >
              {SCHEDULED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName} — {lang.englishName}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={isTranslating}
              onClick={() =>
                void applyGuideLanguage(
                  guideLang,
                  panelFeedback?.type === 'error' ? panelFeedback.text : undefined
                )
              }
              className="min-h-[44px] sm:min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
            >
              {isTranslating ? '...' : guideMessages.translateBtn}
            </button>
          </div>

          <button
            type="button"
            onClick={() => (showGuide ? setShowGuide(false) : openAndScrollToGuide())}
            className="min-h-[44px] sm:min-h-[38px] px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>{showGuide ? guideMessages.closeGuideBtn : guideMessages.howToGetKeyBtn}</span>
          </button>
        </div>
      </div>

      {/* Inline Feedback (Includes Localized Guidance Below Original Technical Detail) */}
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
          <div className="flex items-start gap-2 min-w-0">
            {panelFeedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <div className="space-y-1.5 min-w-0">
              <span className="block break-words">{panelFeedback.text}</span>
              {panelFeedback.localizedGuidance && (
                <div
                  dir={guideMeta.dir}
                  className="p-2.5 rounded-lg bg-white/80 border border-rose-200 text-rose-950 font-normal space-y-0.5"
                >
                  {panelFeedback.localizedTitle && (
                    <span className="font-bold block text-[11px]">{panelFeedback.localizedTitle}</span>
                  )}
                  <span className="block text-xs leading-relaxed">{panelFeedback.localizedGuidance}</span>
                </div>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPanelFeedback(null)}
            className="text-[11px] font-bold opacity-75 hover:opacity-100 cursor-pointer shrink-0 min-h-[32px]"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Student Account Card (100% Independent of API Key) */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#F9ECE0] border border-[#D5A3AE]/60 space-y-4">
        {session.authenticated && session.student ? (
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span className="text-xs font-bold text-[#722F45]">
                    Signed In as @{session.student.username}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white text-[#722F45] border border-[#D5A3AE]">
                    {isUnder13
                      ? 'Under 13 (Protected Mode)'
                      : isGuardianAuthorizedMinor
                      ? 'Ages 13–17 (Guardian BYOK Ready)'
                      : isUnder18
                      ? 'Ages 13–17 (Safeguards Active)'
                      : isAdultVerified
                      ? '18+ Verified Account'
                      : 'Age Bracket Pending'}
                  </span>
                </div>
                <p className="text-[11px] text-[#5A454C]">
                  Your student profile, study data, and encrypted API keys stay completely isolated from all other students.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {onOpenPrivacyDashboard && (
                  <button
                    type="button"
                    onClick={onOpenPrivacyDashboard}
                    className="px-3 py-1.5 rounded-lg border border-[#D5A3AE] bg-white hover:bg-[#FFF9F2] text-[#722F45] text-xs font-bold cursor-pointer"
                  >
                    Privacy &amp; Age
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowPasscodeForm((v) => !v)}
                  className="px-3 py-1.5 rounded-lg border border-[#D5A3AE] bg-white hover:bg-[#FFF9F2] text-[#722F45] text-xs font-bold cursor-pointer"
                >
                  {showPasscodeForm ? 'Cancel' : 'Change Passcode'}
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
                    placeholder="Current passcode"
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
                  {isPasscodeBusy ? 'Saving...' : 'Save Passcode'}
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
                  <span>Student Account (No API Key Needed to Sign In)</span>
                </h3>
                <p className="text-[11px] text-[#5A454C] mt-0.5">
                  Create a free student login or sign in to save your progress and optionally store your own encrypted AI key.
                </p>
              </div>
              <div className="inline-flex rounded-xl bg-white p-1 border border-[#D5A3AE]/60 shrink-0 self-start">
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
                    Username *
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
                    placeholder={profile?.name || 'Your name'}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE] bg-white text-xs text-[#2D2226]"
                  />
                </div>

                <div className="sm:col-span-3 p-3 rounded-xl bg-white/80 border border-[#D5A3AE]/60 space-y-2">
                  <span className="block text-[11px] font-bold text-[#722F45]">
                    Student Age Bracket (Sets Age-Appropriate AI Provider Eligibility)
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
                      <span>Under 18 (Ages 13–17)</span>
                    </label>
                    <label
                      className={`inline-flex items-center gap-1.5 font-semibold ${
                        localProfileIsMinor
                          ? 'opacity-50 cursor-not-allowed text-[#6C555C]'
                          : 'cursor-pointer text-[#2D2226]'
                      }`}
                    >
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
                          checked={registerParentalConsent || (!isUnder13 && registerGuardianByokAuth)}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setRegisterParentalConsent(checked);
                            if (!checked) setRegisterGuardianByokAuth(false);
                          }}
                          className="mt-0.5 accent-[#722F45]"
                        />
                        <span>
                          Parent or guardian confirms under-18 study mode and privacy protections.
                        </span>
                      </label>
                      {!isUnder13 && (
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
                            <strong>Parent/Guardian Permission (Ages 13–17):</strong> Allow using a parent/guardian-managed OpenAI or Mistral AI key (Gemini, Grok, Anthropic, and Groq remain 18+ only per provider terms).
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
                    <span>Save my current local study profile inside this new account</span>
                  </label>
                  <button
                    type="submit"
                    disabled={isAuthBusy}
                    className="px-5 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white text-xs font-bold cursor-pointer shrink-0"
                  >
                    {isAuthBusy ? 'Creating Account...' : 'Create Account'}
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
                    placeholder="Enter username"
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
                    placeholder="Enter passcode"
                    className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE] bg-white text-xs text-[#2D2226]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isAuthBusy}
                  className="px-5 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
                >
                  {isAuthBusy ? 'Signing In...' : 'Sign In'}
                </button>
              </form>
            )}
          </div>
        )}
      </div>

      {/* SECTION 1: Select AI Provider (Always visible, never hidden behind gating) */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div dir={guideMeta.dir}>
            <h3 className="text-sm font-bold text-[#722F45]">
              {guideMessages.step1SelectProvider}
            </h3>
            <p className="text-[11px] text-[#5A454C]">
              {guideMessages.step1Hint}
            </p>
          </div>
          {isGuardianAuthorizedMinor && (
            <button
              type="button"
              disabled={isGuardianAuthBusy}
              onClick={() => void handleGuardianAuthorizationUpdate(false)}
              className="px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-[11px] font-bold shrink-0 cursor-pointer self-start"
            >
              Revoke Guardian Consent
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {BYOK_PROVIDER_ORDER.map((pid) => {
            const desc = BYOK_PROVIDER_CATALOG[pid];
            const slot = byokStatus?.providers?.[pid];
            const isSelected = selectedProvider === pid;
            const slotVerified = Boolean(slot?.connected && slot?.lastTestOk === true);
            const isVerifiedActive = Boolean(slotVerified && byokStatus?.activeProvider === pid);
            const slotStatus = slot?.status || 'not_configured';
            const providerAllowed = isProviderEligibleForStudent(pid);
            const isMinorEligibleProvider = MINOR_GUARDIAN_ELIGIBLE_PROVIDERS.has(pid);

            let badgeLabel = 'Not Connected';
            let badgeStyle = 'bg-[#F9ECE0] text-[#722F45] border-[#D5A3AE]/70';

            if (session.authenticated && !providerAllowed) {
              if (isUnder13) {
                badgeLabel = 'Under-13 Disabled';
                badgeStyle = 'bg-slate-100 text-slate-700 border-slate-300';
              } else if (isMinor13To17 && isMinorEligibleProvider) {
                badgeLabel = 'Guardian Consent Needed';
                badgeStyle = 'bg-amber-50 text-amber-800 border-amber-200';
              } else {
                badgeLabel = '18+ Only';
                badgeStyle = 'bg-rose-50 text-rose-800 border-rose-200';
              }
            } else if (isVerifiedActive) {
              badgeLabel = 'Active & Verified';
              badgeStyle = 'bg-emerald-100 text-emerald-900 border-emerald-300';
            } else if (slotVerified) {
              badgeLabel = 'Verified Ready';
              badgeStyle = 'bg-emerald-50 text-emerald-800 border-emerald-200';
            } else if (slotStatus === 'untested') {
              badgeLabel = 'Saved (Not Tested)';
              badgeStyle = 'bg-amber-50 text-amber-800 border-amber-200';
            } else if (slotStatus === 'disconnected') {
              badgeLabel = 'Disconnected';
              badgeStyle = 'bg-amber-50 text-amber-800 border-amber-200';
            } else if (slotStatus === 'invalid') {
              badgeLabel = 'Invalid Key';
              badgeStyle = 'bg-rose-50 text-rose-800 border-rose-200';
            } else if (!session.authenticated) {
              badgeLabel = desc.minAge === 13 ? '13+ w/ Guardian or 18+' : '18+ Eligible';
            }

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
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#722F45] text-white border-[#722F45] shadow-xs'
                    : 'bg-white hover:bg-[#F9ECE0] text-[#2D2226] border-[#D5A3AE]/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-xs">{desc.shortName}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold border shrink-0 ${
                      isSelected && badgeLabel === 'Active & Verified'
                        ? 'bg-emerald-400/25 text-emerald-100 border-emerald-200/50'
                        : isSelected
                        ? 'bg-white/15 text-white border-white/30'
                        : badgeStyle
                    }`}
                  >
                    {badgeLabel}
                  </span>
                </div>
                <p
                  className={`text-[11px] mt-1 leading-snug ${
                    isSelected ? 'text-[#F9ECE0]/90' : 'text-[#5A454C]'
                  }`}
                >
                  {slot?.maskedKey
                    ? `Key: ${slot.maskedKey}`
                    : desc.minAge === 13
                    ? 'Ages 13–17 w/ Parent/Guardian · 18+ Self-Serve'
                    : 'Ages 18+ Only (Per Provider Terms)'}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Parent/Guardian Authorization Card when signed in 13-17 & consent not confirmed */}
      {session.authenticated && isMinor13To17 && !isGuardianAuthorizedMinor && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE] space-y-3">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-[#722F45]">
                Parent / Guardian Permission (Ages 13–17 — OpenAI &amp; Mistral AI)
              </h4>
              <p className="text-[11px] text-[#4A383E] mt-0.5 leading-relaxed">
                Google Gemini, xAI Grok, Anthropic, and Groq require users to be 18+ under official terms. For students aged 13–17, a parent or guardian can authorize using a guardian-managed OpenAI or Mistral API key below.
              </p>
            </div>
          </div>

          <div className="space-y-2 text-xs text-[#2D2226] bg-white p-3.5 rounded-xl border border-[#D5A3AE]/50">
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
                <strong>Parent / Guardian Consent:</strong> I am the parent or guardian approving under-18 study mode and minor privacy safeguards.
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
                <strong>Parent / Guardian API Authorization:</strong> I authorize connecting a guardian-managed OpenAI or Mistral API key and understand provider usage charges belong separately to that provider account.
              </span>
            </label>
            <div className="pt-1 flex justify-end">
              <button
                type="button"
                disabled={isGuardianAuthBusy || !inlineGuardianConsent || !inlineGuardianByokAuth}
                onClick={() => void handleGuardianAuthorizationUpdate(true)}
                className="px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
              >
                {isGuardianAuthBusy ? 'Saving...' : 'Confirm Guardian Permission'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECTIONS 2–5: Key Entry + Verify & Save + Connection Status + Change Key */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* SECTIONS 2 & 3: Enter Your API Key & Verify & Save */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div dir={guideMeta.dir}>
              <h3 className="text-sm font-bold text-[#722F45]">
                {guideMessages.step2EnterKey} ({selectedProviderMeta.shortName})
              </h3>
              <p dir="ltr" className="text-[11px] text-[#5A454C] mt-0.5 leading-snug">
                {selectedProviderMeta.officialTermsSummary}
              </p>
            </div>
            <button
              type="button"
              onClick={openAndScrollToGuide}
              className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#F9ECE0] hover:bg-[#EED8C5] text-[#722F45] text-[11px] font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
            >
              <span>{guideMessages.howToGetKeyBtn}</span>
              <BookOpen className="w-3.5 h-3.5" />
            </button>
          </div>

          {selectedProviderAgeRestrictionReason && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950 font-medium leading-relaxed">
              {selectedProviderAgeRestrictionReason}
            </div>
          )}

          <form onSubmit={handleVerifyAndSaveKey} autoComplete="off" className="space-y-3">
            <div>
              <label
                htmlFor="byok-credential-input"
                dir={guideMeta.dir}
                className="block text-xs font-bold text-[#2D2226] mb-1"
              >
                {activeSlot?.hasStoredKey
                  ? `${guideMessages.replaceKeyBtn}: ${selectedProviderMeta.shortName} API Key`
                  : `${guideMessages.pasteKeyLabel} (${selectedProviderMeta.shortName})`}
              </label>
              <div className="relative">
                <input
                  ref={keyInputRef}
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
                  className="w-full min-h-[44px] pl-3.5 pr-24 py-2.5 rounded-xl border border-[#D5A3AE] bg-[#FFF9F2] text-xs font-mono text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                />
                <button
                  type="button"
                  onClick={() => setShowApiKey((v) => !v)}
                  aria-label={showApiKey ? 'Hide API Key' : 'Show API Key'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[34px] px-2.5 py-1 rounded-lg bg-[#F9ECE0] hover:bg-[#E8D5C4] text-[#722F45] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  {showApiKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{showApiKey ? guideMessages.hideKeyBtn : guideMessages.showKeyBtn}</span>
                </button>
              </div>

              {liveValidation && !liveValidation.valid && (
                <p className="text-[11px] font-semibold text-rose-700 mt-1">
                  {liveValidation.error}
                </p>
              )}
              {liveValidation && liveValidation.valid && liveValidation.normalizedNotice && (
                <p className="text-[11px] font-semibold text-emerald-700 mt-1">
                  Cleaned format automatically ({liveValidation.normalizedNotice})
                </p>
              )}

              <p className="text-[10px] text-[#6C555C] mt-1.5 leading-snug">
                {selectedProviderMeta.freeTierAndBillingNote} {guideMessages.securityQuotaNote}
              </p>
            </div>

            <div className="pt-1">
              <p dir={guideMeta.dir} className="text-[11px] font-bold text-[#722F45] mb-1.5">
                {guideMessages.step3VerifySave}
              </p>
              <button
                type="submit"
                disabled={
                  isKeyBusy ||
                  !apiKeyInput.trim() ||
                  Boolean(selectedProviderAgeRestrictionReason)
                }
                className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-50 text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <KeyRound className="w-4 h-4" />
                <span>
                  {isKeyBusy
                    ? guideMessages.verifyingBtn
                    : `${guideMessages.verifySaveBtn} (${selectedProviderMeta.shortName})`}
                </span>
              </button>
              {!session.authenticated && (
                <p dir={guideMeta.dir} className="text-[10px] text-amber-800 font-semibold mt-1.5">
                  {guideMessages.signInPrompt}
                </p>
              )}
            </div>
          </form>
        </div>

        {/* SECTIONS 4 & 5: Connection Status & Change API Key */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div dir={guideMeta.dir}>
              <h3 className="text-sm font-bold text-[#722F45]">
                {guideMessages.step4ConnectionStatus} ({selectedProviderMeta.shortName})
              </h3>
              <p className="text-[11px] text-[#5A454C] mt-0.5">
                {guideMessages.localEngineNote}
              </p>
            </div>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border shrink-0 uppercase ${
                isSelectedProviderVerified
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : statusValue === 'untested' || statusValue === 'disconnected'
                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                  : statusValue === 'invalid'
                  ? 'bg-rose-50 text-rose-800 border-rose-200'
                  : 'bg-[#F9ECE0] text-[#722F45] border-[#D5A3AE]'
              }`}
            >
              {isSelectedProviderVerified
                ? isSelectedProviderActiveAndVerified
                  ? 'Active & Verified'
                  : 'Verified'
                : statusValue.replace('_', ' ')}
            </span>
          </div>

          {activeSlot?.hasStoredKey ? (
            <div className="p-3.5 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/60 space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block">
                    Saved Encrypted Key
                  </span>
                  <code className="text-xs font-mono font-bold text-[#2D2226]">
                    {activeSlot.maskedKey || '••••••••••••'}
                  </code>
                </div>
                {activeSlot.lastTestedAt && (
                  <span className="text-[10px] text-[#5A454C]">
                    Last Tested: {new Date(activeSlot.lastTestedAt).toLocaleString()}
                  </span>
                )}
              </div>

              {activeSlot.lastTestMessage && (
                <p className="text-[11px] text-[#4A383E] pt-1.5 border-t border-[#D5A3AE]/40">
                  {activeSlot.lastTestMessage}
                </p>
              )}

              {activeSlot.supportedModelsChecked && activeSlot.supportedModelsChecked.length > 0 && (
                <div className="flex flex-wrap items-center gap-1 pt-1">
                  <Cpu className="w-3.5 h-3.5 text-[#722F45] mr-0.5" />
                  {activeSlot.supportedModelsChecked.map((modelId) => (
                    <span
                      key={modelId}
                      className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-900 border border-emerald-200 text-[10px] font-mono font-semibold"
                    >
                      {modelId}
                    </span>
                  ))}
                </div>
              )}

              <div className="pt-2 border-t border-[#D5A3AE]/40 space-y-2">
                <p dir={guideMeta.dir} className="text-[11px] font-bold text-[#722F45]">
                  {guideMessages.step5ChangeKey}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={isKeyBusy}
                    onClick={handleTestConnection}
                    className="min-h-[40px] px-3 py-1.5 rounded-lg bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isKeyBusy ? 'animate-spin' : ''}`} />
                    <span>{guideMessages.testConnectionBtn}</span>
                  </button>

                  <button
                    type="button"
                    disabled={isKeyBusy}
                    onClick={startReplaceKeyFlow}
                    className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[#D5A3AE] bg-white hover:bg-[#FFF9F2] text-[#722F45] text-[11px] font-bold cursor-pointer"
                  >
                    {guideMessages.replaceKeyBtn}
                  </button>

                  {isSelectedProviderVerified && byokStatus?.activeProvider !== selectedProvider && (
                    <button
                      type="button"
                      disabled={isKeyBusy}
                      onClick={() => void handleSetActiveProvider(selectedProvider)}
                      className="min-h-[40px] px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Use as Active</span>
                    </button>
                  )}

                  {statusValue === 'disconnected' ? (
                    <button
                      type="button"
                      disabled={isKeyBusy}
                      onClick={handleReconnect}
                      className="min-h-[40px] px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <PlugZap className="w-3.5 h-3.5" />
                      <span>{guideMessages.reconnectBtn}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={isKeyBusy}
                      onClick={handleDisconnect}
                      className="min-h-[40px] px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Unplug className="w-3.5 h-3.5" />
                      <span>{guideMessages.disconnectBtn}</span>
                    </button>
                  )}

                  {!confirmDeleteKey ? (
                    <button
                      type="button"
                      disabled={isKeyBusy}
                      onClick={() => setConfirmDeleteKey(true)}
                      className="min-h-[40px] px-3 py-1.5 rounded-lg border border-rose-300 bg-white hover:bg-rose-50 text-rose-700 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{guideMessages.deleteKeyBtn}</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-lg">
                      <span className="text-[11px] font-bold text-rose-800">Delete?</span>
                      <button
                        type="button"
                        disabled={isKeyBusy}
                        onClick={handleDeleteKey}
                        className="px-2 py-0.5 rounded bg-rose-700 text-white text-[10px] font-bold cursor-pointer"
                      >
                        Yes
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
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/50 space-y-2 text-xs">
              <p className="font-bold text-[#722F45]">
                No {selectedProviderMeta.shortName} key saved yet
              </p>
              <p className="text-[11px] text-[#5A454C] leading-relaxed">
                Paste your key on the left and click <strong>Verify &amp; Save</strong>. PathFinder never falls back to the developer&apos;s API key, so live AI stays off until your own key passes verification.
              </p>
            </div>
          )}

          {/* Usage Summary (Your Own Quota Only) */}
          <div className="space-y-2.5 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-[#722F45] inline-flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" />
                <span>Your {selectedProviderMeta.shortName} Quota Usage</span>
              </span>
              {featureUsageEntries.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowUsageDetails((v) => !v)}
                  className="text-[10px] font-bold text-[#8C4057] hover:underline cursor-pointer"
                >
                  {showUsageDetails ? 'Hide Feature Breakdown' : 'View Feature Breakdown'}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div className="p-2 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/50">
                <span className="block text-base font-extrabold text-[#722F45]">
                  {activeSlot?.usage?.totalRequests ?? 0}
                </span>
                <span className="text-[10px] font-semibold text-[#5A454C]">Total Calls</span>
              </div>
              <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200">
                <span className="block text-base font-extrabold text-emerald-800">
                  {activeSlot?.usage?.successfulRequests ?? 0}
                </span>
                <span className="text-[10px] font-semibold text-emerald-900">Successful</span>
              </div>
              <div className="p-2 rounded-xl bg-amber-50 border border-amber-200">
                <span className="block text-base font-extrabold text-amber-800">
                  {activeSlot?.usage?.quotaExceededCount ?? 0}
                </span>
                <span className="text-[10px] font-semibold text-amber-900">Quota Hits</span>
              </div>
              <div className="p-2 rounded-xl bg-rose-50 border border-rose-200">
                <span className="block text-base font-extrabold text-rose-800">
                  {activeSlot?.usage?.failedRequests ?? 0}
                </span>
                <span className="text-[10px] font-semibold text-rose-900">Failed</span>
              </div>
            </div>

            {showUsageDetails && featureUsageEntries.length > 0 && (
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

            {activeSlot?.recentErrors && activeSlot.recentErrors.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 block">
                  Recent Sanitized Provider Errors
                </span>
                <div className="space-y-1.5 max-h-28 overflow-y-auto pr-1">
                  {activeSlot.recentErrors.slice(0, 4).map((errEntry, idx) => (
                    <div
                      key={`${errEntry.timestamp}-${idx}`}
                      className="p-2 rounded-lg bg-rose-50/70 border border-rose-200 text-[11px] text-rose-950"
                    >
                      <span className="font-bold text-[10px] text-rose-800 block">
                        {FEATURE_LABELS[errEntry.feature] || errEntry.feature} (HTTP {errEntry.statusCode || 500})
                      </span>
                      <p className="leading-snug">{errEntry.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Complete Multilingual 11-Step Visual Setup Guide, Beginner FAQ & Error Solutions */}
      {showGuide ? (
        <ApiSetupGuidePanel
          selectedProvider={selectedProvider}
          onSelectProvider={(pid) => {
            setSelectedProvider(pid);
            setApiKeyInput('');
            setShowApiKey(false);
            setConfirmDeleteKey(false);
            setPanelFeedback(null);
          }}
          languageCode={guideLang}
          languageMeta={guideMeta}
          messages={guideMessages}
          onSelectLanguage={(code) => void applyGuideLanguage(code)}
          onTriggerTranslate={(code) =>
            void applyGuideLanguage(
              code || guideLang,
              panelFeedback?.type === 'error' ? panelFeedback.text : undefined
            )
          }
          isTranslating={isTranslating}
          isUnder18={isUnder18}
          isGuardianAuthorizedMinor={isGuardianAuthorizedMinor}
          onClose={() => setShowGuide(false)}
        />
      ) : (
        <div className="rounded-2xl bg-[#F9ECE0] border border-[#D5A3AE]/60 overflow-hidden">
          <button
            type="button"
            onClick={openAndScrollToGuide}
            className="w-full min-h-[52px] px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F3E2D2] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-4 h-4 text-[#722F45] shrink-0" />
              <div dir={guideMeta.dir}>
                <h3 className="text-xs sm:text-sm font-bold text-[#722F45]">
                  {guideMessages.howToGetKeyBtn} ({selectedProviderMeta.shortName}) — {guideMessages.tabTutorial}
                </h3>
                <p className="text-[11px] text-[#5A454C]">
                  {guideMessages.whatIsTitle} · 22 Languages ({guideMeta.nativeName})
                </p>
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-[#722F45] shrink-0" />
          </button>
        </div>
      )}
    </section>
  );
};
