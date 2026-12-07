export type ByokProviderId =
  | 'google_gemini'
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
    keyPrefixLabel: 'AIza...',
    placeholder: 'AIzaSy...',
    consoleName: 'Google AI Studio',
    consoleUrl: 'https://aistudio.google.com/apikey',
    minAge: 18,
    officialTermsSummary:
      'Gemini API Additional Terms require account holders and API clients to be 18 years of age or older and prohibit under-18 deployment.',
    freeTierAndBillingNote:
      'PathFinder never charges you. Google AI Studio offers a free tier with rate limits; paid Cloud billing applies only if enabled on your Google account.',
    setupSteps: [
      'Open Google AI Studio (aistudio.google.com) on an 18+ eligible Google account.',
      'Sign in and choose "Get API key" / "API Keys" from the navigation menu.',
      'Click "Create API key" and link or create a Google Cloud project.',
      'Copy the generated key starting with "AIza" (without quotes or spaces) and verify here.',
    ],
  },
  openai: {
    id: 'openai',
    name: 'OpenAI API (Platform Account)',
    shortName: 'OpenAI',
    keyPrefixLabel: 'sk-...',
    placeholder: 'sk-proj-...',
    consoleName: 'OpenAI Platform',
    consoleUrl: 'https://platform.openai.com/api-keys',
    minAge: 18,
    officialTermsSummary:
      'OpenAI general terms set a 13+ minimum with guardian consent, while self-serve platform.openai.com developer API accounts and billing credentials require adult legal contractual capacity (18+).',
    freeTierAndBillingNote:
      'PathFinder never charges you. Any OpenAI API token usage or prepaid credits are billed solely to your own OpenAI Platform account.',
    setupSteps: [
      'Open platform.openai.com and sign in to your own OpenAI developer account (18+).',
      'Navigate to Dashboard -> API keys in your organization or personal project.',
      'Click "Create new secret key", copy the key starting with "sk-", and store it securely.',
      'Paste the key here and click Save & Verify Key. Check your OpenAI usage limits separately.',
    ],
  },
  anthropic: {
    id: 'anthropic',
    name: 'Anthropic Claude API',
    shortName: 'Anthropic Claude',
    keyPrefixLabel: 'sk-ant-...',
    placeholder: 'sk-ant-api03-...',
    consoleName: 'Anthropic Console',
    consoleUrl: 'https://console.anthropic.com/settings/keys',
    minAge: 18,
    officialTermsSummary:
      'Anthropic Consumer Terms require 18+, and Commercial API Console accounts require full legal capacity (18+) to accept commercial agreements and billing.',
    freeTierAndBillingNote:
      'PathFinder never charges you. Any Claude API credit balance or usage fees belong exclusively to your own Anthropic Console account.',
    setupSteps: [
      'Open console.anthropic.com and sign in to your adult Anthropic Console account.',
      'Go to Settings -> API Keys and click "Create Key".',
      'Copy the key starting with "sk-ant-" once shown (Anthropic only shows full keys once).',
      'Paste the key here and click Save & Verify Key.',
    ],
  },
  mistral: {
    id: 'mistral',
    name: 'Mistral AI API (La Plateforme)',
    shortName: 'Mistral AI',
    keyPrefixLabel: 'Mistral key',
    placeholder: 'Paste your Mistral API key',
    consoleName: 'Mistral Console',
    consoleUrl: 'https://console.mistral.ai/api-keys',
    minAge: 18,
    officialTermsSummary:
      'Mistral Terms allow minors only with guardian permission on consumer products, while commercial La Plateforme API accounts & billing require adult legal capacity (18+).',
    freeTierAndBillingNote:
      'PathFinder never charges you. Any Mistral Experiment tier limits or La Plateforme API charges belong strictly to your own Mistral account.',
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
    keyPrefixLabel: 'gsk_...',
    placeholder: 'gsk_...',
    consoleName: 'GroqCloud Console',
    consoleUrl: 'https://console.groq.com/keys',
    minAge: 18,
    officialTermsSummary:
      'Groq Services Agreement states GroqCloud is not for consumer use and is not directed to individuals under 18 (18+ verified developer accounts only).',
    freeTierAndBillingNote:
      'PathFinder never charges you. Any GroqCloud rate limits or developer tier charges belong strictly to your own GroqCloud account.',
    setupSteps: [
      'Open console.groq.com and sign in with your 18+ account.',
      'Open API Keys and click "Create API Key".',
      'Copy the generated key starting with "gsk_".',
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
const STRICT_GEMINI_KEY_REGEX = /^AIza[0-9A-Za-z_-]{20,150}$/;
const STRICT_OPENAI_KEY_REGEX = /^sk-(?:proj-|svcacct-|live-|test-|[A-Za-z0-9])[0-9A-Za-z_-]{18,240}$/;
const STRICT_ANTHROPIC_KEY_REGEX = /^sk-ant-[0-9A-Za-z_-]{20,240}$/;
const STRICT_GROQ_KEY_REGEX = /^gsk_[0-9A-Za-z_-]{20,200}$/;
const STRICT_MISTRAL_KEY_REGEX = /^[0-9A-Za-z_-]{24,200}$/;

function validateCleanedProviderKey(
  providerId: ByokProviderId,
  candidate: string
): { ok: boolean; error?: string } {
  const desc = BYOK_PROVIDER_CATALOG[providerId];

  if (/\s/.test(candidate)) {
    return { ok: false, error: `${desc.shortName} API key must not contain spaces or line breaks.` };
  }

  switch (providerId) {
    case 'google_gemini': {
      if (!candidate.startsWith('AIza')) {
        return {
          ok: false,
          error:
            'Invalid Gemini API key format. Google Gemini keys from Google AI Studio begin with "AIza" followed by at least 20 characters.',
        };
      }
      if (candidate.length < 24) {
        return {
          ok: false,
          error:
            'Incomplete Gemini API key. Copy the complete key from Google AI Studio (starts with "AIza" and has at least 24 characters total).',
        };
      }
      if (!STRICT_GEMINI_KEY_REGEX.test(candidate)) {
        return {
          ok: false,
          error:
            'Invalid Gemini API key format. Only letters, numbers, underscores, and hyphens are valid after "AIza".',
        };
      }
      return { ok: true };
    }

    case 'openai': {
      if (candidate.startsWith('sk-ant-')) {
        return {
          ok: false,
          error:
            'That looks like an Anthropic key ("sk-ant-..."). Switch the provider selector to Anthropic Claude or paste an OpenAI key starting with "sk-".',
        };
      }
      if (!candidate.startsWith('sk-')) {
        return {
          ok: false,
          error: 'Invalid OpenAI API key format. OpenAI keys start with "sk-" (or "sk-proj-").',
        };
      }
      if (candidate.length < 24 || !STRICT_OPENAI_KEY_REGEX.test(candidate)) {
        return {
          ok: false,
          error:
            'Incomplete or malformed OpenAI API key. Copy the full key from platform.openai.com.',
        };
      }
      return { ok: true };
    }

    case 'anthropic': {
      if (!candidate.startsWith('sk-ant-')) {
        return {
          ok: false,
          error:
            'Invalid Anthropic API key format. Anthropic Claude API keys from console.anthropic.com begin with "sk-ant-".',
        };
      }
      if (candidate.length < 28 || !STRICT_ANTHROPIC_KEY_REGEX.test(candidate)) {
        return {
          ok: false,
          error:
            'Incomplete or malformed Anthropic API key. Copy the complete key starting with "sk-ant-".',
        };
      }
      return { ok: true };
    }

    case 'groq': {
      if (!candidate.startsWith('gsk_')) {
        return {
          ok: false,
          error:
            'Invalid GroqCloud API key format. GroqCloud keys from console.groq.com begin with "gsk_".',
        };
      }
      if (candidate.length < 24 || !STRICT_GROQ_KEY_REGEX.test(candidate)) {
        return {
          ok: false,
          error: 'Incomplete or malformed GroqCloud API key. Copy the complete key starting with "gsk_".',
        };
      }
      return { ok: true };
    }

    case 'mistral': {
      if (
        candidate.startsWith('AIza') ||
        candidate.startsWith('sk-') ||
        candidate.startsWith('gsk_')
      ) {
        return {
          ok: false,
          error:
            'This key belongs to another AI provider (Gemini/OpenAI/Anthropic/Groq). Select the matching provider or paste your Mistral AI key.',
        };
      }
      if (candidate.length < 24 || !STRICT_MISTRAL_KEY_REGEX.test(candidate)) {
        return {
          ok: false,
          error:
            'Invalid Mistral API key format. Paste the complete API key (at least 24 characters) from console.mistral.ai.',
        };
      }
      return { ok: true };
    }
  }
}

export function normalizeAndValidateProviderApiKey(
  providerId: ByokProviderId,
  raw: unknown
): GeminiKeyValidationResult {
  const desc = BYOK_PROVIDER_CATALOG[providerId] || BYOK_PROVIDER_CATALOG.google_gemini;

  if (typeof raw !== 'string') {
    return { valid: false, cleanKey: '', error: `Please paste your ${desc.shortName} API key.` };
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
        error: `Surrounding quotes or backticks were detected around an invalid key. Remove the quotes and paste a valid ${desc.shortName} key (${desc.keyPrefixLabel}).`,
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
      error: formatCheck.error || `Invalid ${desc.shortName} API key format.`,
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
 * Shared client + server Gemini API key normalizer and strict format validator.
 * Preserved for full backward compatibility.
 */
export function normalizeAndValidateGeminiApiKey(raw: unknown): GeminiKeyValidationResult {
  return normalizeAndValidateProviderApiKey('google_gemini', raw);
}

export function isValidByokProviderId(value: unknown): value is ByokProviderId {
  return typeof value === 'string' && value in BYOK_PROVIDER_CATALOG;
}
