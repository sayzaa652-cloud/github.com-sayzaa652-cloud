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
} from 'lucide-react';
import {
  authService,
  AuthSessionState,
  PublicByokStatusPayload,
} from '../services/authService';
import { storageService } from '../services/storageService';
import { StudentProfile } from '../types';

interface ApiConfigurationPanelProps {
  profile: StudentProfile | null;
  activeStudentId: string;
  onAuthWorkspaceChanged?: () => void;
}

const FEATURE_LABELS: Record<string, string> = {
  chat: 'AI Mentor & Research Chat',
  mentor: 'Socratic AI Study Mentor',
  english_voice_coach: 'English Voice & Mock Interview',
  aptitude_generate: 'Aptitude Mock Generator',
  aptitude_extract_cv: 'CV / Resume Skill Extractor',
  aptitude_jd_skills: 'Job Description Skill Matcher',
  timetable_extract: 'Exam Timetable Scanner',
  weekly_quiz_ai: 'Weekly Quiz AI Generator',
  degree_document_extract: 'PDF / Book Chapter Extractor',
  degree_study_kit: 'Degree Textbook Study Kit',
};

const TEN_STEP_GUIDE = [
  {
    step: 1,
    title: 'Open Google AI Studio',
    detail: 'Go to aistudio.google.com in your browser.',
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
    detail: 'Confirm creation so Google AI Studio issues a key starting with "AIza".',
  },
  {
    step: 7,
    title: 'Copy the Key Safely',
    detail: 'Copy the key once and never share it in screenshots, chats, or public repositories.',
  },
  {
    step: 8,
    title: 'Open PathFinder Account Settings',
    detail: 'Go to Profile & Settings → Account Settings → API Configuration (this panel).',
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
}) => {
  const [session, setSession] = useState<AuthSessionState>(() =>
    authService.getCachedSession()
  );
  const [byokStatus, setByokStatus] = useState<PublicByokStatusPayload | null>(() =>
    authService.getCachedByokStatus()
  );

  // Auth forms
  const [authTab, setAuthTab] = useState<'register' | 'login'>('register');
  const [usernameInput, setUsernameInput] = useState('');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [displayNameInput, setDisplayNameInput] = useState(profile?.name || '');
  const [linkCurrentWorkspace, setLinkCurrentWorkspace] = useState(true);
  const [isAuthBusy, setIsAuthBusy] = useState(false);

  // Passcode update
  const [showPasscodeForm, setShowPasscodeForm] = useState(false);
  const [currentPasscodeInput, setCurrentPasscodeInput] = useState('');
  const [newPasscodeInput, setNewPasscodeInput] = useState('');
  const [isPasscodeBusy, setIsPasscodeBusy] = useState(false);

  // API key form (held transiently only while typing, wiped on submit)
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [verifyBeforeSave, setVerifyBeforeSave] = useState(true);
  const [isKeyBusy, setIsKeyBusy] = useState(false);
  const [confirmDeleteKey, setConfirmDeleteKey] = useState(false);

  // Setup guide collapsible state (expanded automatically until connected)
  const [showGuide, setShowGuide] = useState<boolean>(
    () => authService.getCachedByokStatus()?.status !== 'connected'
  );

  const [panelFeedback, setPanelFeedback] = useState<{
    type: 'success' | 'error' | 'warning';
    text: string;
  } | null>(null);

  useEffect(() => {
    const unsubscribe = authService.subscribe(({ session: s, byokStatus: b }) => {
      setSession(s);
      setByokStatus(b);
    });
    authService.refreshSessionAndByok();
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (profile?.name && !displayNameInput) {
      setDisplayNameInput(profile.name);
    }
  }, [profile?.name]);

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
      const res = await authService.register({
        username: cleanUser,
        passcode: passcodeInput,
        displayName: displayNameInput.trim() || profile?.name || cleanUser,
        studentId: linkCurrentWorkspace ? activeStudentId : undefined,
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
      onAuthWorkspaceChanged?.();
      setPanelFeedback({
        type: 'success',
        text: `Signed in as @${res.student.username}. You can now save and test your personal Google Gemini API key below.`,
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
      onAuthWorkspaceChanged?.();
      setPanelFeedback({
        type: 'success',
        text: `Welcome back, @${res.student.username}. Loaded your isolated student workspace and BYOK API status.`,
      });
    } finally {
      setIsAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    setIsAuthBusy(true);
    setPanelFeedback(null);
    setApiKeyInput('');
    setConfirmDeleteKey(false);
    try {
      await authService.logout();
      onAuthWorkspaceChanged?.();
      setPanelFeedback({
        type: 'success',
        text: 'Signed out cleanly. Server records and AI API keys are now locked until you sign back in.',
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

  const handleSaveApiKey = async (e: React.FormEvent) => {
    e.preventDefault();
    setPanelFeedback(null);
    const trimmed = apiKeyInput.trim();
    if (!trimmed) {
      setPanelFeedback({
        type: 'error',
        text: 'Paste your Google Gemini API key first.',
      });
      return;
    }

    setIsKeyBusy(true);
    try {
      const res = await authService.saveByokKey(trimmed, verifyBeforeSave);
      setApiKeyInput('');
      if (!res.ok) {
        setPanelFeedback({
          type: 'error',
          text: res.error || 'Failed to save your Gemini API key.',
        });
        return;
      }

      if (res.testWarning) {
        setPanelFeedback({
          type: 'warning',
          text: `Key encrypted and saved (${res.status?.maskedKey || 'masked'}), but verification reported: ${res.testWarning}`,
        });
      } else {
        setPanelFeedback({
          type: 'success',
          text: verifyBeforeSave
            ? `Personal Google Gemini API key verified and encrypted (${res.status?.maskedKey || 'masked'}). AI features are ready under your quota.`
            : `Personal Google Gemini API key encrypted and saved (${res.status?.maskedKey || 'masked'}). Click Test Connection to verify.`,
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
      const res = await authService.testByokConnection();
      setPanelFeedback({
        type: res.ok ? 'success' : 'error',
        text: res.message,
      });
    } finally {
      setIsKeyBusy(false);
    }
  };

  const handleDisconnect = async () => {
    setPanelFeedback(null);
    setIsKeyBusy(true);
    try {
      const res = await authService.disconnectByokKey();
      setPanelFeedback({
        type: res.ok ? 'warning' : 'error',
        text: res.ok
          ? 'Your Gemini API key is now disconnected. AI calls are paused until you reconnect or replace it.'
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
      const res = await authService.reconnectByokKey();
      setPanelFeedback({
        type: res.ok ? 'success' : 'error',
        text: res.ok
          ? 'API key re-enabled. Run Test Connection to confirm it is currently active.'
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
      const res = await authService.deleteByokKey();
      setConfirmDeleteKey(false);
      setApiKeyInput('');
      setPanelFeedback({
        type: res.ok ? 'success' : 'error',
        text: res.ok
          ? 'Your encrypted API key has been permanently deleted from PathFinder server storage.'
          : res.error || 'Could not delete API key.',
      });
    } finally {
      setIsKeyBusy(false);
    }
  };

  const statusValue = byokStatus?.status || 'not_configured';
  const statusBadge =
    statusValue === 'connected'
      ? {
          label: 'Connected',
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

  const featureUsageEntries = Object.entries(byokStatus?.usage?.featureCounts || {}).filter(
    ([, count]) => Number(count) > 0
  );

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
              Account Settings &rarr; API Configuration (BYOK)
            </span>
          </div>
          <h2 className="text-xl font-bold text-[#722F45] font-serif-accent mt-0.5">
            Personal Google Gemini API Key &amp; Usage Dashboard
          </h2>
          <p className="text-xs text-[#5A454C] mt-0.5">
            Each student connects and uses their own Google Gemini API key. Encrypted server-side (AES-256-GCM) per student account with zero shared fallback keys.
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
                </div>
                <p className="text-[11px] text-[#5A454C]">
                  Student Account ID:{' '}
                  <code className="px-1.5 py-0.5 rounded bg-white border border-[#D5A3AE]/50 text-[#2D2226] font-mono">
                    {session.student.studentId}
                  </code>{' '}
                  &middot; Signed HttpOnly cookie protects your API key and server records from other accounts.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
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
                  <span>Student Account Authentication Required for BYOK &amp; Server Sync</span>
                </h3>
                <p className="text-[11px] text-[#5A454C] mt-0.5">
                  Create a student account or sign in so your personal Gemini API key and server test records remain private and isolated from every other student.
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

      {/* Step 2: Personal API Key Controls + Usage Dashboard (Signed-in students) */}
      {session.authenticated && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Key Setup & Lifecycle Controls */}
          <div className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[#722F45]">
                  Personal Google Gemini API Key
                </h3>
                <p className="text-[11px] text-[#5A454C] mt-0.5">
                  Provider: <strong>{byokStatus?.providerLabel || 'Google Gemini'}</strong>. Keys are never stored in browser storage and never displayed in full after saving.
                </p>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${statusBadge.cls}`}
              >
                {statusBadge.label}
              </span>
            </div>

            {byokStatus?.hasStoredKey && (
              <div className="p-3.5 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/60 space-y-2 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block">
                      Stored Masked Key Preview
                    </span>
                    <code className="text-xs font-mono font-bold text-[#2D2226]">
                      {byokStatus.maskedKey || 'AIza••••••••'}
                    </code>
                  </div>
                  <div className="text-right text-[11px] text-[#5A454C]">
                    {byokStatus.updatedAt && (
                      <span>
                        Updated: {new Date(byokStatus.updatedAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>

                {byokStatus.lastTestMessage && (
                  <p className="text-[11px] text-[#4A383E] pt-1.5 border-t border-[#D5A3AE]/40">
                    <strong>Last Connection Check:</strong> {byokStatus.lastTestMessage}
                    {byokStatus.lastTestedAt
                      ? ` (${new Date(byokStatus.lastTestedAt).toLocaleString()})`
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

            <form onSubmit={handleSaveApiKey} className="space-y-3">
              <div>
                <label
                  htmlFor="gemini-byok-input"
                  className="block text-xs font-bold text-[#2D2226] mb-1"
                >
                  {byokStatus?.hasStoredKey
                    ? 'Replace / Update Google Gemini API Key'
                    : 'Paste Your Google Gemini API Key'}
                </label>
                <input
                  id="gemini-byok-input"
                  type="password"
                  autoComplete="off"
                  spellCheck={false}
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder="AIzaSy..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5A3AE] bg-[#FFF9F2] text-xs font-mono text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                />
                <p className="text-[10px] text-[#6C555C] mt-1">
                  Input is cleared from memory immediately on submit and sent over same-origin session auth to encrypted storage.
                </p>
              </div>

              <label className="flex items-center gap-2 text-[11px] font-semibold text-[#4A383E] cursor-pointer">
                <input
                  type="checkbox"
                  checked={verifyBeforeSave}
                  onChange={(e) => setVerifyBeforeSave(e.target.checked)}
                  className="accent-[#722F45]"
                />
                <span>Run live Gemini connection verification before activating</span>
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
                    : byokStatus?.hasStoredKey
                    ? 'Update & Verify API Key'
                    : 'Save & Verify API Key'}
                </span>
              </button>
            </form>
          </div>

          {/* API Usage Dashboard */}
          <div className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#722F45]" />
                <h3 className="text-sm font-bold text-[#722F45]">API Usage Dashboard</h3>
              </div>
              <span className="text-[11px] font-semibold text-[#5A454C]">
                Provider: {byokStatus?.providerLabel || 'Google Gemini'}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
              <div className="p-2.5 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/50">
                <span className="block text-lg font-extrabold text-[#722F45]">
                  {byokStatus?.usage?.totalRequests ?? 0}
                </span>
                <span className="text-[10px] font-semibold text-[#5A454C]">Total Calls</span>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <span className="block text-lg font-extrabold text-emerald-800">
                  {byokStatus?.usage?.successfulRequests ?? 0}
                </span>
                <span className="text-[10px] font-semibold text-emerald-900">Successful</span>
              </div>
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">
                <span className="block text-lg font-extrabold text-amber-800">
                  {byokStatus?.usage?.quotaExceededCount ?? 0}
                </span>
                <span className="text-[10px] font-semibold text-amber-900">Quota Hits</span>
              </div>
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200">
                <span className="block text-lg font-extrabold text-rose-800">
                  {byokStatus?.usage?.failedRequests ?? 0}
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
                  No AI requests logged yet under your key. Try AI Chat, Socratic Mentor, English Voice Coach, Aptitude Mock Generator, or Textbook Study Kit after connecting your key.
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
                <span>Supported Models Checked</span>
              </span>
              {byokStatus?.supportedModelsChecked && byokStatus.supportedModelsChecked.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {byokStatus.supportedModelsChecked.map((modelId) => (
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
                  Click <strong>Test Connection</strong> after saving your key to inspect available Gemini models on your project.
                </p>
              )}
            </div>

            {/* Sanitized Recent Errors */}
            {byokStatus?.recentErrors && byokStatus.recentErrors.length > 0 && (
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 block">
                  Recent Sanitized API Errors (Secrets Stripped)
                </span>
                <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                  {byokStatus.recentErrors.slice(0, 5).map((errEntry, idx) => (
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
      )}

      {/* Step 3: Built-in 10-Step Setup Guide & Quota/Billing Disclosure */}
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
                How to Get &amp; Connect Your Google Gemini API Key (10-Step Guide)
              </h3>
              <p className="text-[11px] text-[#5A454C]">
                Step-by-step instructions from Google AI Studio to PathFinder verification, plus quota &amp; billing details.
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
              {TEN_STEP_GUIDE.map((item) => (
                <div
                  key={item.step}
                  className="p-3 rounded-xl bg-white border border-[#D5A3AE]/50 flex items-start gap-2.5 text-xs"
                >
                  <span className="w-6 h-6 rounded-full bg-[#722F45] text-white font-bold text-[11px] flex items-center justify-center shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <p className="font-bold text-[#2D2226]">{item.title}</p>
                    <p className="text-[11px] text-[#5A454C] mt-0.5 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/60 text-xs">
              <div className="flex items-start gap-2 text-[11px] text-[#4A383E] max-w-3xl">
                <Info className="w-4 h-4 text-[#722F45] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold text-[#722F45]">
                    Quota, Billing &amp; Security Responsibility Disclosure
                  </p>
                  <p className="leading-relaxed">
                    PathFinder never routes your AI requests through a shared developer key or silently falls back to another account&apos;s key. Free-tier rate limits, token quotas, and any billing if enabled on your Google Cloud project belong strictly to your own Google account.
                  </p>
                  <p className="leading-relaxed text-[#6C555C]">
                    Your API key is encrypted on the server (AES-256-GCM bound to your student ID) and isolated behind signed HttpOnly cookies and rate limits. Keep your account passcode private and revoke your key in Google AI Studio if you ever suspect exposure.
                  </p>
                </div>
              </div>
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
              >
                <span>Open Google AI Studio</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
