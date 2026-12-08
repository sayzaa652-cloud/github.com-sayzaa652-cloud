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
 * pending verification, age-restricted under provider terms, or disconnected.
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
  const isUnder13 = typeof declaredAge === 'number' && declaredAge < 13;
  const isUnder18 =
    comp?.ageGroup === 'under_18' ||
    (typeof declaredAge === 'number' && declaredAge < 18);
  const isMinor13To17 = isUnder18 && !isUnder13;
  const isGuardianAuthorizedMinor = Boolean(
    isMinor13To17 && comp?.parentalConsentConfirmed && comp?.guardianByokAuthorized
  );
  const isUnverified = session.authenticated && comp?.ageGroup === 'unverified';
  const hasCompliantPlatformAi = Boolean(providerStatus?.hasAnyLiveAiReady);
  const activeIsMinorEligibleProvider =
    byok?.activeProvider === 'openai' || byok?.activeProvider === 'mistral';

  if (session.authenticated && hasCompliantPlatformAi) return null;
  if (
    session.authenticated &&
    !isUnverified &&
    (!isUnder18 || (isGuardianAuthorizedMinor && activeIsMinorEligibleProvider)) &&
    byok?.connected &&
    byok?.lastTestOk === true
  ) {
    return null;
  }

  const activeProviderShortName = byok?.providerLabel || 'selected AI provider';

  let title =
    byok?.activeProvider && byok.activeProvider !== 'google_gemini'
      ? `${activeProviderShortName} API Key Not Connected (${isGuardianAuthorizedMinor ? 'Guardian-Managed BYOK' : '18+ Student BYOK'})`
      : isGuardianAuthorizedMinor
      ? 'Parent/Guardian-Managed API Key Not Connected Yet (Ages 13–17)'
      : 'Connect Your Own AI API Key (Student BYOK)';
  let body = isGuardianAuthorizedMinor
    ? 'Parent/guardian authorization is active for ages 13–17. Have your parent or guardian verify and save an OpenAI or Mistral AI key in Account Settings -> API Configuration (provider usage quotas belong solely to their account and stay separate from PathFinder AI fees).'
    : 'PathFinder AI never uses a shared developer API key. Verified 18+ students can connect any supported provider (Gemini, xAI Grok, OpenAI, Anthropic, Mistral, or Groq), and ages 13–17 with parent/guardian permission can use OpenAI or Mistral.';
  let buttonLabel = 'Open AI Setup Settings';
  let minorProtectedBanner = false;

  if (!session.authenticated) {
    title = 'Sign In to Connect Your Own AI Provider Key';
    body =
      'Registration and login never require an API key. Sign in first, then add and verify your own API key in Account Settings so AI requests use only your own provider quota. Non-AI study tools remain available.';
  } else if (isUnder13) {
    minorProtectedBanner = true;
    title = 'Protected Student Mode Active (Under Age 13)';
    body =
      'Third-party developer API keys remain disabled under age 13. Quizzes, Smart Notes, Syllabi, Roadmaps, Career Explorer, and Study Planner remain fully available.';
    buttonLabel = 'View Safety & Privacy Settings';
  } else if (isMinor13To17 && !isGuardianAuthorizedMinor) {
    minorProtectedBanner = true;
    title = 'Under-18 Safety Mode — Parent/Guardian Can Authorize OpenAI or Mistral (Ages 13–17)';
    body =
      'Google Gemini, xAI Grok, Anthropic, and Groq require users to be 18+ under provider terms. Students aged 13–17 can use OpenAI or Mistral AI with confirmed parent/guardian consent in Account Settings, or use all built-in non-AI study tools freely.';
    buttonLabel = 'Parent / Guardian Setup & Settings';
  } else if (isGuardianAuthorizedMinor && !activeIsMinorEligibleProvider) {
    minorProtectedBanner = true;
    title = `${activeProviderShortName} Requires 18+ Under Provider Terms`;
    body =
      'Per provider terms, Gemini, xAI Grok, Anthropic, and Groq are 18+ only. Switch your provider to OpenAI or Mistral AI in Account Settings -> API Configuration to connect your guardian-authorized key.';
    buttonLabel = 'Switch to OpenAI or Mistral';
  } else if (isUnverified) {
    title = 'Confirm Your Age Bracket in Privacy Settings';
    body =
      'Select Ages 13–17 (with parent/guardian) or 18+ Verified Mode in Privacy & Age Settings before connecting an AI provider key. Non-AI academic tools work without age verification.';
    buttonLabel = 'Open Privacy & Age Settings';
  } else if (byok?.status === 'untested') {
    title = `Verify Your ${activeProviderShortName} API Key`;
    body =
      'Your saved API key has not passed live verification yet. Open Account Settings -> API Configuration and click Test Connection before using AI features.';
  } else if (byok?.status === 'disconnected') {
    title = `Your ${activeProviderShortName} API Key Is Disconnected`;
    body =
      'Reconnect your saved key, switch to another verified provider, or save a new key in Account Settings -> API Configuration to resume live AI tools.';
  } else if (byok?.status === 'invalid') {
    title = `Saved ${activeProviderShortName} Key Needs Attention`;
    body =
      byok.lastTestMessage ||
      'Your saved API key failed verification or authorization. Update and verify it in Account Settings -> API Configuration.';
  } else if ((byok?.totalConnectedProviders ?? 0) > 0) {
    title = `${activeProviderShortName} Key Not Connected`;
    body = `Your selected provider (${activeProviderShortName}) has no verified key yet. Verify and save a key or switch to a verified provider in Account Settings -> API Configuration.`;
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
