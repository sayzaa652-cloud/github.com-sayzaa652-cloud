export type ByokProviderId =
  | 'google_gemini'
  | 'xai_grok'
  | 'openai'
  | 'anthropic'
  | 'mistral'
  | 'groq';

export interface ByokProviderDescriptor {
  id: ByokProviderId;
  name: string;
  shortName: string;
  keyPrefixLabel: string;
  placeholder: string;
  consoleName: string;
  consoleUrl: string;
  minAge: number;
  officialTermsSummary: string;
  freeTierAndBillingNote: string;
  setupSteps: string[];
}

export const BYOK_PROVIDER_ORDER: ByokProviderId[] = [
  'google_gemini',
  'xai_grok',
  'openai',
  'anthropic',
  'mistral',
  'groq',
];

export const BYOK_PROVIDER_CATALOG: Record<ByokProviderId, ByokProviderDescriptor> = {
  google_gemini: {
    id: 'google_gemini',
    name: 'Google Gemini (Google AI Studio)',
    shortName: 'Google Gemini',
    keyPrefixLabel: 'Gemini API key',
    placeholder: 'Paste your Google Gemini API key',
    consoleName: 'Google AI Studio',
    consoleUrl: 'https://aistudio.google.com/apikey',
    minAge: 18,
    officialTermsSummary:
      'Gemini API Additional Terms require account holders and API clients to be 18 years of age or older and prohibit under-18 deployment.',
    freeTierAndBillingNote:
      'Third-party Google Gemini API usage fees and quotas belong strictly to the Google AI Studio / Cloud account holder and are separate from PathFinder AI subscription fees.',
    setupSteps: [
      'Open Google AI Studio (aistudio.google.com) on an 18+ eligible Google account (or a parent/guardian-managed Google account for ages 15–17).',
      'Sign in and choose "Get API key" / "API Keys" from the navigation menu.',
      'Click "Create API key" and link or create a Google Cloud project.',
      'Copy the generated key (without surrounding quotes or spaces) and verify here against the Gemini API.',
    ],
  },
  xai_grok: {
    id: 'xai_grok',
    name: 'xAI Grok API (xAI Console)',
    shortName: 'xAI Grok',
    keyPrefixLabel: 'xAI Grok API key',
    placeholder: 'Paste your xAI Grok API key',
    consoleName: 'xAI Console',
    consoleUrl: 'https://console.x.ai',
    minAge: 18,
    officialTermsSummary:
      'xAI Terms set a 13+ consumer floor with parental permission and require adult legal capacity (18+) for self-serve xAI Console developer API accounts & billing.',
    freeTierAndBillingNote:
      'Third-party xAI Grok API token usage, quotas, and prepaid credits belong strictly to the xAI Console account holder and are separate from PathFinder AI subscription fees.',
    setupSteps: [
      'Open console.x.ai and sign in with an 18+ xAI developer account (or a parent/guardian-managed xAI Console account for ages 15–17).',
      'Navigate to API Keys in your xAI Console workspace.',
      'Click "Create API key" and copy your key (without quotes or spaces).',
      'Paste the key here and click Save & Verify Key to connect xAI Grok independently.',
    ],
  },
  openai: {
    id: 'openai',
    name: 'OpenAI API (Platform Account)',
    shortName: 'OpenAI',
    keyPrefixLabel: 'OpenAI API key',
    placeholder: 'Paste your OpenAI API key',
    consoleName: 'OpenAI Platform',
    consoleUrl: 'https://platform.openai.com/api-keys',
    minAge: 18,
    officialTermsSummary:
      'OpenAI general terms set a 13+ minimum with guardian consent, while self-serve platform.openai.com developer API accounts and billing credentials require adult legal contractual capacity (18+).',
    freeTierAndBillingNote:
      'Third-party OpenAI API token usage, quotas, and prepaid credits are billed solely to your own OpenAI Platform account and are separate from PathFinder AI subscription fees.',
    setupSteps: [
      'Open platform.openai.com and sign in to your own OpenAI developer account (18+).',
      'Navigate to Dashboard -> API keys in your organization or personal project.',
      'Click "Create new secret key", copy the key cleanly, and store it securely.',
      'Paste the key here and click Save & Verify Key. Check your OpenAI usage limits separately.',
    ],
  },
  anthropic: {
    id: 'anthropic',
    name: 'Anthropic Claude API',
    shortName: 'Anthropic Claude',
    keyPrefixLabel: 'Anthropic API key',
    placeholder: 'Paste your Anthropic API key',
    consoleName: 'Anthropic Console',
    consoleUrl: 'https://console.anthropic.com/settings/keys',
    minAge: 18,
    officialTermsSummary:
      'Anthropic Consumer Terms require 18+, and Commercial API Console accounts require full legal capacity (18+) to accept commercial agreements and billing.',
    freeTierAndBillingNote:
      'Third-party Claude API credit balance and usage fees belong exclusively to your own Anthropic Console account and are separate from PathFinder AI subscription fees.',
    setupSteps: [
      'Open console.anthropic.com and sign in to your adult Anthropic Console account.',
      'Go to Settings -> API Keys and click "Create Key".',
      'Copy the generated key once shown (Anthropic only shows full keys once).',
      'Paste the key here and click Save & Verify Key.',
    ],
  },
  mistral: {
    id: 'mistral',
    name: 'Mistral AI API (La Plateforme)',
    shortName: 'Mistral AI',
    keyPrefixLabel: 'Mistral API key',
    placeholder: 'Paste your Mistral API key',
    consoleName: 'Mistral Console',
    consoleUrl: 'https://console.mistral.ai/api-keys',
    minAge: 18,
    officialTermsSummary:
      'Mistral Terms allow minors only with guardian permission on consumer products, while commercial La Plateforme API accounts & billing require adult legal capacity (18+).',
    freeTierAndBillingNote:
      'Third-party Mistral Experiment limits and La Plateforme API charges belong strictly to your own Mistral account and are separate from PathFinder AI subscription fees.',
    setupSteps: [
      'Open console.mistral.ai and sign in to your verified 18+ account.',
      'Open API Keys -> "Create new key".',
      'Copy the generated API key without spaces or surrounding quotes.',
      'Paste the key here and click Save & Verify Key.',
    ],
  },
  groq: {
    id: 'groq',
    name: 'GroqCloud API',
    shortName: 'GroqCloud',
    keyPrefixLabel: 'GroqCloud API key',
    placeholder: 'Paste your GroqCloud API key',
    consoleName: 'GroqCloud Console',
    consoleUrl: 'https://console.groq.com/keys',
    minAge: 18,
    officialTermsSummary:
      'Groq Services Agreement states GroqCloud is not for consumer use and is not directed to individuals under 18 (18+ verified developer accounts only).',
    freeTierAndBillingNote:
      'Third-party GroqCloud rate limits and developer tier charges belong strictly to your own GroqCloud account and are separate from PathFinder AI subscription fees.',
    setupSteps: [
      'Open console.groq.com and sign in with your 18+ account.',
      'Open API Keys and click "Create API Key".',
      'Copy the generated key without spaces or quotes.',
      'Paste the key here and click Save & Verify Key.',
    ],
  },
};

export interface GeminiKeyValidationResult {
  valid: boolean;
  cleanKey: string;
  error?: string;
  normalizedNotice?: string;
  hadInvisibleChars?: boolean;
  hadSurroundingQuotes?: boolean;
}

const INVISIBLE_UNICODE_REGEX = /[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF\u00AD]/g;

function validateCleanedProviderKey(
  providerId: ByokProviderId,
  candidate: string
): { ok: boolean; error?: string } {
  const desc = BYOK_PROVIDER_CATALOG[providerId];

  if (!candidate) {
    return { ok: false, error: `${desc.shortName} API key cannot be empty.` };
  }

  if (/\s/.test(candidate)) {
    return { ok: false, error: `${desc.shortName} API key must not contain spaces or line breaks.` };
  }

  if (candidate.length > 512) {
    return { ok: false, error: `${desc.shortName} API key exceeds maximum allowed length.` };
  }

  return { ok: true };
}

export function normalizeAndValidateProviderApiKey(
  providerId: ByokProviderId,
  raw: unknown
): GeminiKeyValidationResult {
  const desc = BYOK_PROVIDER_CATALOG[providerId] || BYOK_PROVIDER_CATALOG.google_gemini;

  if (typeof raw !== 'string') {
    return { valid: false, cleanKey: '', error: `Please enter your ${desc.shortName} API key.` };
  }

  const withoutInvisible = raw.replace(INVISIBLE_UNICODE_REGEX, '');
  const hadInvisibleChars = withoutInvisible !== raw;
  let candidate = withoutInvisible.trim();

  if (!candidate) {
    return { valid: false, cleanKey: '', error: `${desc.shortName} API key cannot be empty.` };
  }

  if (/^[A-Z0-9_]+\s*=/.test(candidate)) {
    return {
      valid: false,
      cleanKey: '',
      error: `Paste only the API key value, not an environment variable assignment (remove prefixes like ${providerId.toUpperCase()}_API_KEY=).`,
    };
  }

  let hadSurroundingQuotes = false;
  const firstChar = candidate.charAt(0);
  const lastChar = candidate.charAt(candidate.length - 1);
  const isQuoteOrBacktick = (ch: string) => ch === '"' || ch === "'" || ch === '`';

  if (candidate.length >= 2 && isQuoteOrBacktick(firstChar) && firstChar === lastChar) {
    const inner = candidate.slice(1, -1).trim();
    const innerCheck = validateCleanedProviderKey(providerId, inner);
    if (!innerCheck.ok) {
      return {
        valid: false,
        cleanKey: '',
        error: innerCheck.error || `${desc.shortName} API key cannot be empty.`,
      };
    }
    candidate = inner;
    hadSurroundingQuotes = true;
  } else if (isQuoteOrBacktick(firstChar) || isQuoteOrBacktick(lastChar) || /["'`]/.test(candidate)) {
    return {
      valid: false,
      cleanKey: '',
      error: `Remove any quotes or backticks around your ${desc.shortName} API key and paste only the key itself.`,
    };
  }

  const formatCheck = validateCleanedProviderKey(providerId, candidate);
  if (!formatCheck.ok) {
    return {
      valid: false,
      cleanKey: '',
      error: formatCheck.error || `Please enter a valid ${desc.shortName} API key.`,
    };
  }

  const notices: string[] = [];
  if (hadInvisibleChars) notices.push('stripped invisible copy-paste characters');
  if (hadSurroundingQuotes) notices.push('removed matching outer quotes/backticks');

  return {
    valid: true,
    cleanKey: candidate,
    hadInvisibleChars,
    hadSurroundingQuotes,
    normalizedNotice: notices.length > 0 ? `Automatically ${notices.join(' and ')}.` : undefined,
  };
}

/**
 * Shared client + server Gemini API key normalizer (accepts any non-empty key;
 * authenticity is verified live against the Gemini API).
 */
export function normalizeAndValidateGeminiApiKey(raw: unknown): GeminiKeyValidationResult {
  return normalizeAndValidateProviderApiKey('google_gemini', raw);
}

export function isValidByokProviderId(value: unknown): value is ByokProviderId {
  return typeof value === 'string' && value in BYOK_PROVIDER_CATALOG;
}
