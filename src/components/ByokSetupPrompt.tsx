import React, { useEffect, useState } from 'react';
import { KeyRound, AlertCircle } from 'lucide-react';
import {
  authService,
  AuthSessionState,
  PublicByokStatusPayload,
} from '../services/authService';

interface ByokSetupPromptProps {
  onOpenApiSettings?: () => void;
  className?: string;
}

/**
 * Displays a concise pre-flight notice inside AI views when the student
 * has not yet signed in or connected their personal Google Gemini API key.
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
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const unsub = authService.subscribe(({ session: s, byokStatus: b }) => {
      setSession(s);
      setByok(b);
    });
    authService.refreshSessionAndByok().finally(() => setLoaded(true));
    return unsub;
  }, []);

  if (!loaded && !session.authenticated && !byok) return null;
  if (session.authenticated && byok?.status === 'connected') return null;

  let title = 'Personal Google Gemini API Key Not Configured';
  let body =
    'Every student uses their own Google Gemini API key in Account Settings → API Configuration. No shared developer key is used.';

  if (!session.authenticated) {
    title = 'Sign In & Connect Your Personal Gemini API Key';
    body =
      'AI features run strictly with your own authenticated student account and encrypted Google Gemini API key.';
  } else if (byok?.status === 'disconnected') {
    title = 'Your Google Gemini API Key Is Disconnected';
    body =
      'Reconnect your saved Gemini key (or save a new one) in Account Settings → API Configuration to resume AI features.';
  } else if (byok?.status === 'invalid') {
    title = 'Saved Gemini API Key Needs Attention';
    body =
      byok.lastTestMessage ||
      'Your saved Gemini key could not be verified. Update or test it in Account Settings → API Configuration.';
  }

  return (
    <div
      className={`p-3.5 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 text-[#722F45] shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-[#722F45]">{title}</p>
          <p className="text-[11px] text-[#5A454C] mt-0.5 leading-snug">{body}</p>
        </div>
      </div>

      {onOpenApiSettings && (
        <button
          type="button"
          onClick={onOpenApiSettings}
          className="px-3.5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-[11px] font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer self-start sm:self-center"
        >
          <KeyRound className="w-3.5 h-3.5" />
          <span>Open API Configuration</span>
        </button>
      )}
    </div>
  );
};
