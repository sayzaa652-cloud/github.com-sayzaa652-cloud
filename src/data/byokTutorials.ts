import type { ByokProviderId } from '../utils/geminiKeyValidation';

export interface ProviderErrorFixItem {
  id: 'invalid_key' | 'quota_limit' | 'age_restricted' | 'whitespace_quotes' | 'disconnected';
  errorCodeLabel: string;
  titleKey: string;
  solutionKey: string;
}

export interface ProviderTutorialSpec {
  id: ByokProviderId;
  providerName: string;
  consoleName: string;
  websiteUrl: string;
  websiteHost: string;
  apiKeysUrl: string;
  docsUrl: string;
  billingUrl: string;
  minAge: number;
  guardianEligible13To17: boolean;
  /** Exact UI navigation path students click inside the official provider website */
  consoleMenuPath: string;
  /** Exact official button label clicked to generate a key */
  generateButtonLabel: string;
  /** Official prerequisite step (e.g. Google Cloud project selection or org/credits setup) */
  accountSetupDetail: string;
  eligibilitySummary: string;
  billingCheckDetail: string;
}

export const PROVIDER_TUTORIAL_SPECS: Record<ByokProviderId, ProviderTutorialSpec> = {
  google_gemini: {
    id: 'google_gemini',
    providerName: 'Google Gemini',
    consoleName: 'Google AI Studio',
    websiteUrl: 'https://aistudio.google.com',
    websiteHost: 'aistudio.google.com',
    apiKeysUrl: 'https://aistudio.google.com/apikey',
    docsUrl: 'https://aistudio.google.com/docs/api-key',
    billingUrl: 'https://aistudio.google.com/spend',
    minAge: 18,
    guardianEligible13To17: false,
    consoleMenuPath: 'Left menu -> "Get API key" (API Keys)',
    generateButtonLabel: 'Create API key',
    accountSetupDetail:
      'Sign in with a verified 18+ Google account and accept the Google AI Studio / Gemini API Additional Terms when prompted.',
    eligibilitySummary:
      '18+ only: Google Gemini API Additional Terms strictly require users to be 18 years or older (under-18 access is not permitted).',
    billingCheckDetail:
      'Open Google AI Studio Spend / Google Cloud Billing to check free tier rate limits or paid project usage.',
  },
  openai: {
    id: 'openai',
    providerName: 'OpenAI',
    consoleName: 'OpenAI Platform',
    websiteUrl: 'https://platform.openai.com',
    websiteHost: 'platform.openai.com',
    apiKeysUrl: 'https://platform.openai.com/api-keys',
    docsUrl: 'https://developers.openai.com/api/docs/quickstart',
    billingUrl: 'https://platform.openai.com/settings/organization/billing/overview',
    minAge: 13,
    guardianEligible13To17: true,
    consoleMenuPath: 'Dashboard -> "API keys" (or Profile -> View API keys)',
    generateButtonLabel: 'Create new secret key',
    accountSetupDetail:
      'Sign in with your 18+ OpenAI account, or for ages 13–17 use a parent/legal guardian-managed account where OpenAI Terms apply.',
    eligibilitySummary:
      '18+ self-serve, or ages 13–17 with confirmed parent/legal guardian permission and a guardian-managed OpenAI billing account.',
    billingCheckDetail:
      'OpenAI API billing is separate from ChatGPT Plus. Check Settings -> Billing & Usage for prepaid API credit balance.',
  },
  xai_grok: {
    id: 'xai_grok',
    providerName: 'xAI Grok',
    consoleName: 'xAI Console',
    websiteUrl: 'https://console.x.ai',
    websiteHost: 'console.x.ai',
    apiKeysUrl: 'https://console.x.ai',
    docsUrl: 'https://docs.grok.com/overview',
    billingUrl: 'https://console.x.ai',
    minAge: 18,
    guardianEligible13To17: false,
    consoleMenuPath: 'Workspace sidebar -> "API Keys"',
    generateButtonLabel: 'Create API key',
    accountSetupDetail:
      'Sign in on xAI Console with an 18+ adult developer account and complete team/workspace initialization.',
    eligibilitySummary:
      '18+ only: xAI Console & Enterprise Terms strictly require users to be 18+ (guardian consent does not override API age rules).',
    billingCheckDetail:
      'Check xAI Console -> Billing & Credits to confirm prepaid API credits before sending requests.',
  },
  anthropic: {
    id: 'anthropic',
    providerName: 'Anthropic Claude',
    consoleName: 'Claude Platform (Anthropic)',
    websiteUrl: 'https://platform.claude.com',
    websiteHost: 'platform.claude.com',
    apiKeysUrl: 'https://platform.claude.com/keys/api-keys',
    docsUrl: 'https://platform.claude.com/docs/en/api/overview',
    billingUrl: 'https://platform.claude.com/settings/billing',
    minAge: 18,
    guardianEligible13To17: false,
    consoleMenuPath: 'Settings -> "API Keys"',
    generateButtonLabel: 'Create Key',
    accountSetupDetail:
      'Sign in to Anthropic Claude Platform with a verified 18+ account (console API credits are separate from Claude.ai chat subscriptions).',
    eligibilitySummary:
      '18+ only: Anthropic Terms strictly require users to be 18 years or older.',
    billingCheckDetail:
      'Check Settings -> Billing inside Claude Platform for available API credit balance and rate limits.',
  },
  mistral: {
    id: 'mistral',
    providerName: 'Mistral AI',
    consoleName: 'Mistral Console (La Plateforme)',
    websiteUrl: 'https://console.mistral.ai',
    websiteHost: 'console.mistral.ai',
    apiKeysUrl: 'https://console.mistral.ai/api-keys',
    docsUrl: 'https://docs.mistral.ai/',
    billingUrl: 'https://console.mistral.ai/billing',
    minAge: 13,
    guardianEligible13To17: true,
    consoleMenuPath: 'Left navigation -> "API Keys"',
    generateButtonLabel: 'Create new key',
    accountSetupDetail:
      'Sign in to Mistral La Plateforme (18+ account, or parent/guardian-managed account for ages 13–17) and select an API plan or Experiment tier.',
    eligibilitySummary:
      '18+ self-serve, or ages 13–17 with confirmed parent/legal guardian permission and a guardian-managed Mistral account.',
    billingCheckDetail:
      'Open Mistral Console -> Billing / Limits to verify active Experiment free tier or paid plan quotas.',
  },
  groq: {
    id: 'groq',
    providerName: 'GroqCloud',
    consoleName: 'GroqCloud Console',
    websiteUrl: 'https://console.groq.com',
    websiteHost: 'console.groq.com',
    apiKeysUrl: 'https://console.groq.com/keys',
    docsUrl: 'https://console.groq.com/docs/quickstart',
    billingUrl: 'https://console.groq.com/settings/billing',
    minAge: 18,
    guardianEligible13To17: false,
    consoleMenuPath: 'Dashboard -> "API Keys"',
    generateButtonLabel: 'Create API Key',
    accountSetupDetail:
      'Sign in to GroqCloud Console using an 18+ adult developer account to unlock API key management.',
    eligibilitySummary:
      '18+ only: Groq Services Agreement requires adult contractual capacity (18 years or older).',
    billingCheckDetail:
      'Check GroqCloud Console -> Settings -> Limits & Billing to inspect free RPM/TPM limits or Developer plan quotas.',
  },
};
