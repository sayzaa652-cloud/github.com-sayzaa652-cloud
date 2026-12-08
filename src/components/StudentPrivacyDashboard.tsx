import React, { useEffect, useMemo, useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Lock,
  Database,
  CheckCircle2,
  AlertCircle,
  Trash2,
  KeyRound,
  Cpu,
  UserCheck,
  Sliders,
  RefreshCw,
  HardDrive,
  Server,
} from 'lucide-react';
import {
  authService,
  AuthSessionState,
  StudentAgeGroup,
  StudentPrivacyOverviewPayload,
  StudentProviderStatusResponse,
} from '../services/authService';
import { storageService, validateStudentAge } from '../services/storageService';
import { StudentProfile } from '../types';

interface StudentPrivacyDashboardProps {
  profile: StudentProfile | null;
  activeStudentId: string;
  onOpenAccountSettings: () => void;
  onWorkspaceUpdated?: () => void;
}

export const StudentPrivacyDashboard: React.FC<StudentPrivacyDashboardProps> = ({
  profile,
  activeStudentId,
  onOpenAccountSettings,
  onWorkspaceUpdated,
}) => {
  const [session, setSession] = useState<AuthSessionState>(() =>
    authService.getCachedSession()
  );
  const [overview, setOverview] = useState<StudentPrivacyOverviewPayload | null>(null);
  const [guestProviders, setGuestProviders] = useState<StudentProviderStatusResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(false);

  // Editable compliance & privacy form state
  const [ageGroupInput, setAgeGroupInput] = useState<StudentAgeGroup>('under_18');
  const [declaredAgeInput, setDeclaredAgeInput] = useState<string>('');
  const [parentalConsentInput, setParentalConsentInput] = useState<boolean>(false);
  const [guardianByokAuthInput, setGuardianByokAuthInput] = useState<boolean>(false);
  const [minimizeContextInput, setMinimizeContextInput] = useState<boolean>(true);
  const [allowPersonalizationInput, setAllowPersonalizationInput] = useState<boolean>(true);

  // Deletion confirmation state
  const [showDeleteBox, setShowDeleteBox] = useState(false);
  const [deleteConfirmPhrase, setDeleteConfirmPhrase] = useState('');
  const [alsoDeleteLocal, setAlsoDeleteLocal] = useState(true);

  const [feedback, setFeedback] = useState<{
    type: 'success' | 'warning' | 'error';
    text: string;
  } | null>(null);

  const localInventory = useMemo(
    () => storageService.getStoredDataInventory(activeStudentId),
    [activeStudentId, profile, deletingAccount]
  );

  const syncFormFromCompliance = (
    comp?: StudentPrivacyOverviewPayload['compliance'] | null
  ) => {
    if (!comp) return;
    setAgeGroupInput(comp.ageGroup === 'adult_18_plus' ? 'adult_18_plus' : comp.ageGroup === 'under_18' ? 'under_18' : 'unverified');
    setDeclaredAgeInput(typeof comp.declaredAge === 'number' ? String(comp.declaredAge) : '');
    setParentalConsentInput(Boolean(comp.parentalConsentConfirmed));
    setGuardianByokAuthInput(Boolean(comp.guardianByokAuthorized));
    setMinimizeContextInput(Boolean(comp.privacySettings?.minimizeAiContext));
    setAllowPersonalizationInput(comp.privacySettings?.allowPersonalization ?? true);
  };

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const currentSession = await authService.fetchSession();
      setSession(currentSession);
      if (currentSession.authenticated) {
        const res = await authService.fetchPrivacyOverview();
        if (res.ok && res.data) {
          setOverview(res.data);
          syncFormFromCompliance(res.data.compliance);
        } else {
          const prov = await authService.fetchProviderStatus();
          setGuestProviders(prov);
        }
      } else {
        setOverview(null);
        const prov = await authService.fetchProviderStatus();
        setGuestProviders(prov);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsub = authService.subscribe(({ session: s }) => {
      setSession(s);
    });
    void loadDashboard();
    return unsub;
  }, [activeStudentId]);

  const handleSavePrivacySettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!session.authenticated) {
      setFeedback({
        type: 'warning',
        text: 'Sign in to your student account first to persist server privacy and age settings.',
      });
      return;
    }

    let parsedAge: number | null = null;
    if (declaredAgeInput.trim() !== '') {
      const ageVal = validateStudentAge(declaredAgeInput);
      if (!ageVal.valid || typeof ageVal.age !== 'number') {
        setFeedback({
          type: 'error',
          text: ageVal.error || 'Enter a valid whole number age between 5 and 100.',
        });
        return;
      }
      parsedAge = ageVal.age;
    }

    // Align ageGroup if declaredAge clearly indicates under 18 or 18+
    let resolvedAgeGroup = ageGroupInput;
    if (typeof parsedAge === 'number') {
      resolvedAgeGroup = parsedAge < 18 ? 'under_18' : 'adult_18_plus';
    }

    const isMinor13To17Save =
      resolvedAgeGroup === 'under_18' && (parsedAge === null || parsedAge >= 13);
    const guardianByokFlag = isMinor13To17Save && guardianByokAuthInput;

    setSavingSettings(true);
    try {
      const res = await authService.updateComplianceSettings({
        declaredAge: parsedAge,
        ageGroup: resolvedAgeGroup,
        parentalConsentConfirmed:
          resolvedAgeGroup === 'under_18' ? (parentalConsentInput || guardianByokFlag) : false,
        guardianByokAuthorized: guardianByokFlag,
        minimizeAiContext: minimizeContextInput,
        allowPersonalization: allowPersonalizationInput,
      });

      if (!res.ok || !res.student) {
        setFeedback({
          type: 'error',
          text: res.error || 'Could not update privacy preferences.',
        });
        return;
      }

      // Sync optional declared age into local profile cleanly if a local profile exists
      if (profile) {
        storageService.saveProfile({
          ...profile,
          age: res.student.compliance.declaredAge,
          updatedAt: new Date().toISOString(),
        });
      }

      await loadDashboard();
      onWorkspaceUpdated?.();
      setFeedback({
        type: 'success',
        text:
          res.student.compliance.ageGroup === 'under_18'
            ? res.student.compliance.guardianByokAuthorized
              ? 'Privacy settings saved. Parent/guardian-managed OpenAI & Mistral BYOK setup is authorized for ages 13–17 (Gemini, xAI Grok, Anthropic, and Groq remain 18+ only per provider terms).'
              : 'Privacy settings saved. Under-18 safety protections are active and personal BYOK API keys remain disabled.'
            : res.student.compliance.ageGroup === 'adult_18_plus'
            ? 'Privacy settings saved for your 18+ verified student account (eligible for optional free encrypted BYOK).'
            : 'Privacy preferences saved.',
      });
    } finally {
      setSavingSettings(false);
    }
  };

  const handlePermanentAccountDelete = async () => {
    setFeedback(null);
    if (deleteConfirmPhrase.trim().toUpperCase() !== 'DELETE') {
      setFeedback({
        type: 'error',
        text: 'Type DELETE in uppercase to confirm permanent account and data removal.',
      });
      return;
    }

    setDeletingAccount(true);
    try {
      if (session.authenticated) {
        const res = await authService.deleteAccountAndServerData();
        if (!res.ok) {
          setFeedback({
            type: 'error',
            text: res.error || 'Failed to delete server student account.',
          });
          return;
        }
      }

      if (alsoDeleteLocal) {
        storageService.deleteStudentData(activeStudentId, 'all');
      }

      setShowDeleteBox(false);
      setDeleteConfirmPhrase('');
      setOverview(null);
      await loadDashboard();
      onWorkspaceUpdated?.();
      setFeedback({
        type: 'success',
        text: alsoDeleteLocal
          ? 'Your student account, encrypted API key, server progress, and local workspace data have been permanently deleted.'
          : 'Your server student account, encrypted API key, and server-side records have been permanently deleted.',
      });
    } finally {
      setDeletingAccount(false);
    }
  };

  const providersList = overview?.providers || guestProviders?.providers || [];
  const effectiveCompliance = overview?.compliance || guestProviders?.compliance;
  const isUnder18Effective =
    localInventory.isMinor ||
    effectiveCompliance?.ageGroup === 'under_18' ||
    (typeof effectiveCompliance?.declaredAge === 'number' &&
      effectiveCompliance.declaredAge < 18);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Header Banner */}
      <div className="bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/70 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#722F45]" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C4057]">
                Student Safety, Compliance &amp; Data Control
              </span>
              {isUnder18Effective ? (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  Under-18 Protections Active
                </span>
              ) : effectiveCompliance?.ageGroup === 'adult_18_plus' ? (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#F9ECE0] text-[#722F45] border border-[#D5A3AE]">
                  18+ Account Verified
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                  Age Verification Pending
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#722F45] font-serif-accent">
              Student Privacy Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-[#5A454C] max-w-2xl">
              Review exactly what study data PathFinder stores, see which AI services are active or restricted for your age group, manage privacy controls, or permanently delete your account.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void loadDashboard()}
              disabled={loading}
              className="px-3.5 py-2 rounded-xl border border-[#D5A3AE] bg-white hover:bg-[#F9ECE0] text-[#722F45] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={onOpenAccountSettings}
              className="px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Account Settings</span>
            </button>
          </div>
        </div>
      </div>

      {/* Inline Feedback */}
      {feedback && (
        <div
          role="status"
          className={`p-4 rounded-2xl border text-xs font-semibold flex items-start justify-between gap-3 ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : feedback.type === 'warning'
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="flex items-start gap-2">
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <span>{feedback.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-[11px] font-bold opacity-75 hover:opacity-100 cursor-pointer shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Sign-in Prompt when unauthenticated */}
      {!loading && !session.authenticated && (
        <div className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-[#722F45] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm text-[#722F45]">
                Sign In to Manage Account-Level Privacy &amp; Age Controls
              </p>
              <p className="text-[#5A454C] mt-0.5">
                You can already inspect your browser-local data inventory and active AI compliance rules below. Sign in on Account Settings to change age verification, parental consent, or delete a server account.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenAccountSettings}
            className="px-4 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold shrink-0 cursor-pointer"
          >
            Sign In / Create Student Account
          </button>
        </div>
      )}

      {/* Row 1: Privacy Controls & Security Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Age Bracket, Parental Consent & Minimization Controls */}
        <div className="bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/70 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-[#D5A3AE]/40">
            <Sliders className="w-4 h-4 text-[#722F45]" />
            <div>
              <h2 className="text-base font-bold text-[#722F45] font-serif-accent">
                Age Compliance &amp; Privacy Controls
              </h2>
              <p className="text-[11px] text-[#5A454C]">
                Controls minor safety rules, parental consent, and what academic context is shared with AI tools.
              </p>
            </div>
          </div>

          <form onSubmit={handleSavePrivacySettings} className="space-y-4 text-xs">
            <div className="space-y-2">
              <label className="block font-bold text-[#2D2226]">
                Student Age Bracket
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label
                  className={`p-3 rounded-xl border flex items-start gap-2 cursor-pointer ${
                    ageGroupInput === 'under_18'
                      ? 'bg-[#F9ECE0] border-[#722F45]'
                      : 'bg-white border-[#D5A3AE]/60'
                  }`}
                >
                  <input
                    type="radio"
                    name="privacyAgeGroup"
                    checked={ageGroupInput === 'under_18'}
                    onChange={() => setAgeGroupInput('under_18')}
                    className="mt-0.5 accent-[#722F45]"
                  />
                  <div>
                    <span className="font-bold text-[#722F45] block">Under 18 (Ages 13–17)</span>
                    <span className="text-[11px] text-[#5A454C]">
                      Ages 13–17 may use OpenAI or Mistral AI via a parent/guardian-managed API account. Gemini, xAI Grok, Anthropic, and Groq require 18+.
                    </span>
                  </div>
                </label>

                <label
                  className={`p-3 rounded-xl border flex items-start gap-2 cursor-pointer ${
                    ageGroupInput === 'adult_18_plus'
                      ? 'bg-[#F9ECE0] border-[#722F45]'
                      : 'bg-white border-[#D5A3AE]/60'
                  }`}
                >
                  <input
                    type="radio"
                    name="privacyAgeGroup"
                    checked={ageGroupInput === 'adult_18_plus'}
                    onChange={() => setAgeGroupInput('adult_18_plus')}
                    className="mt-0.5 accent-[#722F45]"
                  />
                  <div>
                    <span className="font-bold text-[#722F45] block">18 Years or Older</span>
                    <span className="text-[11px] text-[#5A454C]">
                      Eligible to connect your own BYOK API key (Gemini, xAI Grok, OpenAI, Anthropic, Mistral, Groq) separately from PathFinder plans.
                    </span>
                  </div>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
              <div>
                <label
                  htmlFor="privacy-declared-age"
                  className="block font-bold text-[#2D2226] mb-1"
                >
                  Declared Age (Optional)
                </label>
                <input
                  id="privacy-declared-age"
                  type="number"
                  min={5}
                  max={100}
                  step={1}
                  value={declaredAgeInput}
                  onChange={(e) => {
                    setDeclaredAgeInput(e.target.value);
                    const n = Number.parseInt(e.target.value, 10);
                    if (Number.isFinite(n) && n >= 5 && n <= 100) {
                      setAgeGroupInput(n < 18 ? 'under_18' : 'adult_18_plus');
                      if (n < 13) setGuardianByokAuthInput(false);
                    }
                  }}
                  placeholder="e.g. 16"
                  className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE] bg-white text-xs text-[#2D2226]"
                />
                <p className="text-[10px] text-[#6C555C] mt-1">
                  Never sent to external AI providers. Used only for age-gating checks.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/50 space-y-2">
                <span className="block font-bold text-[#722F45]">
                  Parental / Guardian Consent &amp; API Authorization
                </span>
                <label className="flex items-start gap-2 cursor-pointer text-[11px] text-[#4A383E]">
                  <input
                    type="checkbox"
                    disabled={ageGroupInput !== 'under_18'}
                    checked={ageGroupInput === 'under_18' ? (parentalConsentInput || guardianByokAuthInput) : false}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      setParentalConsentInput(checked);
                      if (!checked) setGuardianByokAuthInput(false);
                    }}
                    className="mt-0.5 accent-[#722F45]"
                  />
                  <span>
                    {ageGroupInput === 'under_18'
                      ? 'Parent or guardian approves under-18 study mode and minor privacy safeguards.'
                      : 'Optional confirmation (required only for under-18 student accounts).'}
                  </span>
                </label>

                {ageGroupInput === 'under_18' && (
                  (() => {
                    const parsedVal = Number.parseInt(declaredAgeInput, 10);
                    const blockedUnder13 = Number.isFinite(parsedVal) && parsedVal < 13;
                    return blockedUnder13 ? (
                      <p className="text-[10px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1">
                        Students under age 13 remain protected with all third-party BYOK keys disabled.
                      </p>
                    ) : (
                      <label className="flex items-start gap-2 cursor-pointer text-[11px] text-[#4A383E] pt-1 border-t border-[#D5A3AE]/40">
                        <input
                          type="checkbox"
                          checked={guardianByokAuthInput}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setGuardianByokAuthInput(checked);
                            if (checked) setParentalConsentInput(true);
                          }}
                          className="mt-0.5 accent-[#722F45]"
                        />
                        <span>
                          <strong>Guardian BYOK Setup (Ages 13–17):</strong> Parent or guardian authorizes connecting a parent/guardian-managed OpenAI or Mistral API key (third-party API quotas and billing belong strictly to the guardian account and are separate from PathFinder AI fees; Gemini, xAI Grok, Anthropic, and Groq remain 18+ only per provider terms).
                        </span>
                      </label>
                    );
                  })()
                )}
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#D5A3AE]/40">
              <label className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-[#D5A3AE]/60 cursor-pointer">
                <input
                  type="checkbox"
                  checked={minimizeContextInput}
                  onChange={(e) => setMinimizeContextInput(e.target.checked)}
                  className="mt-0.5 accent-[#722F45]"
                />
                <div>
                  <span className="font-bold text-[#2D2226] block">
                    Minimize Student Context Sent to AI Requests
                  </span>
                  <span className="text-[11px] text-[#5A454C]">
                    Omits personal name and sends only subject/course keywords (enforced automatically for all under-18 students).
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-[#D5A3AE]/60 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowPersonalizationInput}
                  onChange={(e) => setAllowPersonalizationInput(e.target.checked)}
                  className="mt-0.5 accent-[#722F45]"
                />
                <div>
                  <span className="font-bold text-[#2D2226] block">
                    Allow Academic Goal &amp; Subject Tailoring
                  </span>
                  <span className="text-[11px] text-[#5A454C]">
                    Uses your selected stream, career goals, and recent scores to tailor study hints. Uncheck to share no goal/score context.
                  </span>
                </div>
              </label>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={savingSettings || !session.authenticated}
                className="px-5 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
              >
                {savingSettings ? 'Saving Settings...' : 'Save Privacy & Age Settings'}
              </button>
            </div>
          </form>
        </div>

        {/* Security & Encryption Protections */}
        <div className="bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/70 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-[#D5A3AE]/40">
            <UserCheck className="w-4 h-4 text-[#722F45]" />
            <div>
              <h2 className="text-base font-bold text-[#722F45] font-serif-accent">
                Account Security Protection Status
              </h2>
              <p className="text-[11px] text-[#5A454C]">
                How your PathFinder login, workspace, and credentials stay protected from other students.
              </p>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            {[
              {
                title: 'Passcode Protection',
                detail:
                  overview?.securityStatus?.passwordHashing ||
                  'Salted scrypt cryptographic hashing with random per-user salts.',
              },
              {
                title: 'Signed Private Session',
                detail:
                  overview?.securityStatus?.sessionCookie ||
                  'HMAC-SHA256 signed HttpOnly SameSite=Lax cookie inaccessible to client JavaScript.',
              },
              {
                title: 'API Key Vault Protection',
                detail:
                  overview?.securityStatus?.apiKeyEncryption ||
                  'AES-256-GCM authenticated encryption bound strictly to your studentId (disabled for under-18 accounts).',
              },
              {
                title: 'Strict Account Isolation',
                detail:
                  overview?.securityStatus?.accountIsolation ||
                  'Every API endpoint validates your signed session so no other student can view or alter your keys or progress.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-3 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/50 flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#722F45]">{item.title}</p>
                  <p className="text-[11px] text-[#4A383E] mt-0.5 leading-snug">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {overview?.student && (
            <div className="p-3 rounded-xl bg-white border border-[#D5A3AE]/60 text-[11px] text-[#5A454C] flex flex-wrap items-center justify-between gap-2">
              <span>
                Signed in as <strong className="text-[#722F45]">@{overview.student.username}</strong>
              </span>
              {overview.securityStatus.accountCreatedAt && (
                <span>
                  Created: {new Date(overview.securityStatus.accountCreatedAt).toLocaleDateString()}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Row 2: Active vs Blocked AI Services & Compliance Reasons */}
      <div className="bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/70 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#D5A3AE]/40">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#722F45]" />
            <div>
              <h2 className="text-base font-bold text-[#722F45] font-serif-accent">
                Active vs. Blocked AI Services for Your Account
              </h2>
              <p className="text-[11px] text-[#5A454C]">
                Built-in study modules remain active at all times. External AI services follow strict age &amp; provider terms.
              </p>
            </div>
          </div>
          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#F9ECE0] text-[#722F45] border border-[#D5A3AE]">
            Fallback: {overview?.activeFallbackName || guestProviders?.activeFallbackName || 'PathFinder Local Academic Engine'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {providersList.map((prov) => (
            <div
              key={prov.id}
              className={`p-4 rounded-xl border text-xs flex flex-col justify-between space-y-2.5 ${
                prov.activeAndReady
                  ? 'bg-emerald-50/40 border-emerald-200'
                  : prov.permittedForStudent
                  ? 'bg-white border-[#D5A3AE]/60'
                  : 'bg-[#FAF4EE] border-[#D5A3AE]/50'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-bold text-[#2D2226]">{prov.name}</p>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 border ${
                      prov.activeAndReady
                        ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                        : !prov.permittedForStudent
                        ? 'bg-rose-50 text-rose-800 border-rose-200'
                        : 'bg-[#F9ECE0] text-[#722F45] border-[#D5A3AE]'
                    }`}
                  >
                    {prov.statusLabel}
                  </span>
                </div>
                <p className="text-[11px] text-[#4A383E] leading-relaxed">{prov.reason}</p>
              </div>
              <p className="text-[10px] text-[#6C555C] pt-2 border-t border-[#D5A3AE]/30">
                <strong>Policy:</strong> {prov.under18PolicySummary}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Row 3: Stored Personal Data & Reasons Collected */}
      <div className="bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/70 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#D5A3AE]/40">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-[#722F45]" />
            <div>
              <h2 className="text-base font-bold text-[#722F45] font-serif-accent">
                Stored Data Inventory &amp; Why We Collect It
              </h2>
              <p className="text-[11px] text-[#5A454C]">
                Exact breakdown of records stored for your student workspace ({localInventory.profileName}).
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-semibold text-[#5A454C]">
            <span className="inline-flex items-center gap-1">
              <HardDrive className="w-3.5 h-3.5 text-[#722F45]" />
              Browser: ~{(localInventory.estimatedLocalBytes / 1024).toFixed(1)} KB
            </span>
            {overview && (
              <span className="inline-flex items-center gap-1">
                <Server className="w-3.5 h-3.5 text-[#722F45]" />
                Server Tests: {overview.serverDataCounts.aptitudeAttempts + overview.serverDataCounts.weeklyQuizAttempts}
              </span>
            )}
          </div>
        </div>

        {/* Purposes Table */}
        <div className="overflow-x-auto rounded-xl border border-[#D5A3AE]/50">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-[#F9ECE0] text-[#722F45]">
              <tr>
                <th className="px-3.5 py-2.5 font-bold">Data Category</th>
                <th className="px-3.5 py-2.5 font-bold">Fields Stored</th>
                <th className="px-3.5 py-2.5 font-bold">Why It Is Collected</th>
                <th className="px-3.5 py-2.5 font-bold">Storage Location</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D5A3AE]/30 bg-white text-[11px] text-[#4A383E]">
              {(overview?.dataCollectionPurposes || [
                {
                  category: 'Local Academic Profile',
                  fields: 'Name, Class/Degree, Stream, Subjects, Goals, Optional Age',
                  purpose: 'Tailors syllabi, roadmaps, and assessments on this device.',
                  whereStored: 'Browser Local Storage (Student-Scoped Bucket)',
                },
                {
                  category: 'Practice Quizzes & Study Notes',
                  fields: 'Assessment scores, Skill Gaps, Smart Notes, Bookmarks, Study Plan',
                  purpose: 'Tracks your study mastery and saves revision schedules.',
                  whereStored: 'Browser Local Storage & Authenticated Student Server Store',
                },
                {
                  category: 'Age & Safety Compliance',
                  fields: 'Age Bracket (Under 18 / 18+), Guardian Consent Flag',
                  purpose: 'Enforces Under-18 AI provider restrictions and minor privacy.',
                  whereStored: 'Authenticated Server Account Store',
                },
              ]).map((row) => (
                <tr key={row.category}>
                  <td className="px-3.5 py-2.5 font-bold text-[#2D2226] whitespace-nowrap">
                    {row.category}
                  </td>
                  <td className="px-3.5 py-2.5">{row.fields}</td>
                  <td className="px-3.5 py-2.5">{row.purpose}</td>
                  <td className="px-3.5 py-2.5 font-semibold text-[#722F45]">
                    {row.whereStored}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Live Counts */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5 text-xs">
          {[
            { label: 'Local Subject Tests', val: localInventory.counts.assessments },
            { label: 'Local Aptitude Logs', val: localInventory.counts.aptitudeAttempts },
            { label: 'Local Weekly Quizzes', val: localInventory.counts.weeklyQuizResults },
            { label: 'Notes & Bookmarks', val: localInventory.counts.smartNotes + localInventory.counts.studyPlanetNotes + localInventory.counts.bookmarks },
            { label: 'Server Aptitude Logs', val: overview?.serverDataCounts.aptitudeAttempts ?? 0 },
            { label: 'Server Weekly Quizzes', val: overview?.serverDataCounts.weeklyQuizAttempts ?? 0 },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-2.5 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/50 text-center"
            >
              <span className="block text-base font-extrabold text-[#722F45]">{stat.val}</span>
              <span className="text-[10px] font-semibold text-[#5A454C]">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 4: Account & Data Deletion */}
      <div className="bg-[#FFF9F2] rounded-2xl border border-rose-200 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-base font-bold text-rose-900 font-serif-accent">
                Permanent Account &amp; Data Deletion
              </h2>
              <p className="text-xs text-[#5A454C] mt-0.5">
                Permanently erase your student account, server progress, encrypted API key (if any), and local browser workspace without affecting other student accounts.
              </p>
            </div>
          </div>

          {!showDeleteBox && (
            <button
              type="button"
              onClick={() => setShowDeleteBox(true)}
              className="px-4 py-2 rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Account &amp; Data</span>
            </button>
          )}
        </div>

        {showDeleteBox && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-3 text-xs">
            <p className="font-bold text-rose-900">
              Confirm Permanent Removal ({session.authenticated ? `@${session.student?.username}` : localInventory.profileName})
            </p>
            <label className="flex items-center gap-2 text-[#2D2226] font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={alsoDeleteLocal}
                onChange={(e) => setAlsoDeleteLocal(e.target.checked)}
                className="accent-rose-700"
              />
              <span>Also erase local browser profile, notes, roadmaps, and study plans for this workspace</span>
            </label>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <input
                type="text"
                value={deleteConfirmPhrase}
                onChange={(e) => setDeleteConfirmPhrase(e.target.value)}
                placeholder='Type "DELETE" to confirm'
                className="px-3 py-2 rounded-lg border border-rose-300 bg-white text-xs font-mono text-[#2D2226] sm:w-56"
              />
              <button
                type="button"
                disabled={deletingAccount}
                onClick={handlePermanentAccountDelete}
                className="px-4 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
              >
                {deletingAccount ? 'Deleting...' : 'Permanently Delete Everything'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowDeleteBox(false);
                  setDeleteConfirmPhrase('');
                }}
                className="px-3 py-2 rounded-lg border border-[#D5A3AE] bg-white text-[#5A454C] text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
