import React, { useEffect, useState } from 'react';
import { KeyRound, AlertCircle, ShieldCheck } from 'lucide-react';
import {
  authService,
  AuthSessionState,
  PublicByokStatusPayload,
  StudentProviderStatusResponse,
} from '../services/authService';

interface ByokSetupPromptProps {
  onOpenApiSettings?: () => void;
  className?: string;
}

/**
 * Displays an age-appropriate pre-flight notice inside AI views when live AI is
 * pending setup, age-protected (under 18), or temporarily unavailable.
 * Never prompts under-18 students to create or submit personal Gemini API keys.
 */
export const ByokSetupPrompt: React.FC<ByokSetupPromptProps> = ({
  onOpenApiSettings,
  className = '',
}) => {
  const [session, setSession] = useState<AuthSessionState>(() =>
    authService.getCachedSession()
  );
  const [byok, setByok] = useState<PublicByokStatusPayload | null>(() =>
    authService.getCachedByokStatus()
  );
  const [providerStatus, setProviderStatus] = useState<StudentProviderStatusResponse | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const unsub = authService.subscribe(({ session: s, byokStatus: b }) => {
      setSession(s);
      setByok(b);
    });
    Promise.all([
      authService.refreshSessionAndByok(),
      authService.fetchProviderStatus().then((m) => setProviderStatus(m)),
    ]).finally(() => setLoaded(true));
    return unsub;
  }, []);

  if (!loaded && !session.authenticated && !byok) return null;

  const comp = session.student?.compliance;
  const declaredAge = comp?.declaredAge;
  const isUnder15 = typeof declaredAge === 'number' && declaredAge < 15;
  const isUnder18 =
    comp?.ageGroup === 'under_18' ||
    (typeof declaredAge === 'number' && declaredAge < 18);
  const isMinor15To17 = isUnder18 && !isUnder15;
  const isGuardianAuthorizedMinor = Boolean(
    isMinor15To17 && comp?.parentalConsentConfirmed && comp?.guardianByokAuthorized
  );
  const isUnverified = session.authenticated && comp?.ageGroup === 'unverified';
  const hasCompliantPlatformAi = Boolean(providerStatus?.hasAnyLiveAiReady);
  const activeIsMinorEligibleProvider =
    byok?.activeProvider === 'google_gemini' || byok?.activeProvider === 'xai_grok';

  if (session.authenticated && hasCompliantPlatformAi) return null;
  if (
    session.authenticated &&
    !isUnverified &&
    (!isUnder18 || (isGuardianAuthorizedMinor && activeIsMinorEligibleProvider)) &&
    byok?.connected
  ) {
    return null;
  }

  const activeProviderShortName =
    byok?.providerLabel || 'selected AI provider';

  let title =
    byok?.activeProvider && byok.activeProvider !== 'google_gemini'
      ? `${activeProviderShortName} API Key Not Connected (${isGuardianAuthorizedMinor ? 'Guardian-Managed BYOK' : '18+ Student BYOK'})`
      : isGuardianAuthorizedMinor
      ? 'Parent/Guardian-Managed API Key Not Connected Yet (Ages 15–17)'
      : 'Student BYOK API Key Not Connected (18+ Eligible)';
  let body = isGuardianAuthorizedMinor
    ? 'Parent/guardian authorization is active for ages 15–17. Have your parent or guardian enter their Google Gemini or xAI Grok API key in Account Settings -> API Configuration (provider usage quotas and billing belong to their account and are separate from PathFinder AI subscription fees).'
    : 'PathFinder AI follows standard subscription and access rules and never uses a developer personal API key. Verified 18+ students (or ages 15–17 with parent/guardian authorization for Gemini or Grok) connect their own encrypted API key in Account Settings -> API Configuration (provider API billing/quotas are separate from PathFinder fees).';
  let buttonLabel = 'Open Account & AI Settings';
  let minorProtectedBanner = false;

  if (!session.authenticated) {
    title = 'Sign In for Isolated Student Account & BYOK AI Setup';
    body =
      'AI features require your own connected Gemini or Grok key (or eligible 18+ provider key) with isolated accounts and age compliance checks. Daily/Weekly Quizzes, Smart Notes, Syllabi, Career Explorer, and Study Planner remain available under your PathFinder account access rules.';
  } else if (isUnder15) {
    minorProtectedBanner = true;
    title = 'Protected Student Mode Active (Ages Under 15)';
    body =
      'Third-party developer API keys remain disabled under age 15. Daily Quizzes, Weekly Quizzes, Smart Notes, All-28-State Syllabi, Roadmaps, Career Explorer, and Study Planner remain available under your PathFinder account access rules.';
    buttonLabel = 'View Safety & Privacy Settings';
  } else if (isMinor15To17 && !isGuardianAuthorizedMinor) {
    minorProtectedBanner = true;
    title = 'Under-18 Safety Mode Active — Parent/Guardian Can Authorize Gemini or Grok';
    body =
      'Students aged 15–17 can use Google Gemini or xAI Grok through an API account managed by their parent or guardian (never a developer personal key). Ask a parent or guardian to review terms and authorize setup in Account Settings, or use built-in Quizzes, Notes, Syllabi, and Roadmaps under your PathFinder access rules.';
    buttonLabel = 'Parent / Guardian Setup & Settings';
  } else if (isUnverified) {
    title = 'Confirm Your Age Bracket in Privacy Settings';
    body =
      'Select Ages 15–17 (with parent/guardian) or 18+ Verified Mode in Privacy & Age Settings. Built-in Quizzes, Notes, Syllabi, Career Explorer, and Study Planner follow your standard PathFinder account access rules.';
    buttonLabel = 'Open Privacy & Age Settings';
  } else if (byok?.status === 'disconnected') {
    title = `Your ${activeProviderShortName} API Key Is Disconnected`;
    body =
      'Reconnect your saved key, switch to another connected provider, or save a new key in Account Settings -> API Configuration to resume live AI tools.';
  } else if (byok?.status === 'invalid') {
    title = `Saved ${activeProviderShortName} Key Needs Attention`;
    body =
      byok.lastTestMessage ||
      'Your saved API key could not be verified. Test or update it in Account Settings -> API Configuration.';
  } else if ((byok?.totalConnectedProviders ?? 0) > 0) {
    title = `${activeProviderShortName} Key Not Connected`;
    body = `Your active AI provider is set to ${activeProviderShortName}, which has no key connected yet. Add your ${activeProviderShortName} key or switch back to a connected provider in Account Settings -> API Configuration.`;
  }

  return (
    <div
      className={`p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
        minorProtectedBanner
          ? 'bg-emerald-50/70 border-emerald-200'
          : 'bg-[#FFF9F2] border-[#D5A3AE]'
      } ${className}`}
    >
      <div className="flex items-start gap-2.5">
        {minorProtectedBanner ? (
          <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
        ) : (
          <AlertCircle className="w-4 h-4 text-[#722F45] shrink-0 mt-0.5" />
        )}
        <div>
          <p className={`font-bold ${minorProtectedBanner ? 'text-emerald-900' : 'text-[#722F45]'}`}>
            {title}
          </p>
          <p className="text-[11px] text-[#5A454C] mt-0.5 leading-snug">{body}</p>
        </div>
      </div>

      {onOpenApiSettings && (
        <button
          type="button"
          onClick={onOpenApiSettings}
          className="px-3.5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-[11px] font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer self-start sm:self-center"
        >
          {minorProtectedBanner || isUnverified ? (
            <ShieldCheck className="w-3.5 h-3.5" />
          ) : (
            <KeyRound className="w-3.5 h-3.5" />
          )}
          <span>{buttonLabel}</span>
        </button>
      )}
    </div>
  );
};
