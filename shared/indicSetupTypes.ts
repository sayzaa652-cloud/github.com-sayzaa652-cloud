export type ScheduledLanguageCode =
  | 'en'
  | 'hi'
  | 'ur'
  | 'te'
  | 'ta'
  | 'kn'
  | 'ml'
  | 'mr'
  | 'gu'
  | 'bn'
  | 'pa'
  | 'or'
  | 'as'
  | 'ks'
  | 'sd'
  | 'sa'
  | 'kok'
  | 'mni-Mtei'
  | 'ne'
  | 'brx'
  | 'doi'
  | 'sat';

export interface ScheduledLanguageMeta {
  code: ScheduledLanguageCode;
  englishName: string;
  nativeName: string;
  scriptName: string;
  dir: 'ltr' | 'rtl';
}

export const SCHEDULED_LANGUAGES: ScheduledLanguageMeta[] = [
  { code: 'en', englishName: 'English', nativeName: 'English', scriptName: 'Latin', dir: 'ltr' },
  { code: 'hi', englishName: 'Hindi', nativeName: 'हिन्दी', scriptName: 'Devanagari', dir: 'ltr' },
  { code: 'ur', englishName: 'Urdu', nativeName: 'اردو', scriptName: 'Perso-Arabic', dir: 'rtl' },
  { code: 'te', englishName: 'Telugu', nativeName: 'తెలుగు', scriptName: 'Telugu', dir: 'ltr' },
  { code: 'ta', englishName: 'Tamil', nativeName: 'தமிழ்', scriptName: 'Tamil', dir: 'ltr' },
  { code: 'kn', englishName: 'Kannada', nativeName: 'ಕನ್ನಡ', scriptName: 'Kannada', dir: 'ltr' },
  { code: 'ml', englishName: 'Malayalam', nativeName: 'മലയാളം', scriptName: 'Malayalam', dir: 'ltr' },
  { code: 'mr', englishName: 'Marathi', nativeName: 'मराठी', scriptName: 'Devanagari', dir: 'ltr' },
  { code: 'gu', englishName: 'Gujarati', nativeName: 'ગુજરાતી', scriptName: 'Gujarati', dir: 'ltr' },
  { code: 'bn', englishName: 'Bengali', nativeName: 'বাংলা', scriptName: 'Bengali', dir: 'ltr' },
  { code: 'pa', englishName: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', scriptName: 'Gurmukhi', dir: 'ltr' },
  { code: 'or', englishName: 'Odia', nativeName: 'ଓଡ଼ିଆ', scriptName: 'Odia', dir: 'ltr' },
  { code: 'as', englishName: 'Assamese', nativeName: 'অসমীয়া', scriptName: 'Assamese', dir: 'ltr' },
  { code: 'ks', englishName: 'Kashmiri', nativeName: 'كٲشُر', scriptName: 'Perso-Arabic', dir: 'rtl' },
  { code: 'sd', englishName: 'Sindhi', nativeName: 'سنڌي', scriptName: 'Perso-Arabic', dir: 'rtl' },
  { code: 'sa', englishName: 'Sanskrit', nativeName: 'संस्कृतम्', scriptName: 'Devanagari', dir: 'ltr' },
  { code: 'kok', englishName: 'Konkani', nativeName: 'कोंकणी', scriptName: 'Devanagari', dir: 'ltr' },
  { code: 'mni-Mtei', englishName: 'Manipuri (Meitei)', nativeName: 'ꯃꯩꯇꯩꯂꯣꯟ', scriptName: 'Meetei Mayek', dir: 'ltr' },
  { code: 'ne', englishName: 'Nepali', nativeName: 'नेपाली', scriptName: 'Devanagari', dir: 'ltr' },
  { code: 'brx', englishName: 'Bodo', nativeName: 'बड़ो', scriptName: 'Devanagari', dir: 'ltr' },
  { code: 'doi', englishName: 'Dogri', nativeName: 'डोगरी', scriptName: 'Devanagari', dir: 'ltr' },
  { code: 'sat', englishName: 'Santali', nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ', scriptName: 'Ol Chiki', dir: 'ltr' },
];

export interface SetupGuideMessages {
  // Navigation & Toolbar Controls
  languageLabel: string;
  translateBtn: string;
  howToGetKeyBtn: string;
  closeGuideBtn: string;
  tabTutorial: string;
  tabWhatIsKey: string;
  tabTroubleshoot: string;
  officialWebsiteBtn: string;
  officialDocsBtn: string;
  billingCheckBtn: string;

  // Main Configuration Section Headings & Actions
  panelTitle: string;
  panelSubtitle: string;
  step1SelectProvider: string;
  step1Hint: string;
  step2EnterKey: string;
  step3VerifySave: string;
  step4ConnectionStatus: string;
  step5ChangeKey: string;
  showKeyBtn: string;
  hideKeyBtn: string;
  pasteKeyLabel: string;
  verifySaveBtn: string;
  verifyingBtn: string;
  testConnectionBtn: string;
  replaceKeyBtn: string;
  disconnectBtn: string;
  reconnectBtn: string;
  deleteKeyBtn: string;
  signInPrompt: string;
  localEngineNote: string;
  securityQuotaNote: string;

  // Illustrative Visual Diagram Disclaimer
  diagramCaption: string;

  // 11-Step Tutorial (tokens: {provider}, {console}, {website}, {menuPath}, {genBtn})
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  step4Title: string;
  step4Desc: string;
  step5Title: string;
  step5Desc: string;
  step6Title: string;
  step6Desc: string;
  step7Title: string;
  step7Desc: string;
  step8Title: string;
  step8Desc: string;
  step9Title: string;
  step9Desc: string;
  step10Title: string;
  step10Desc: string;
  step11Title: string;
  step11Desc: string;

  // "What is an API Key?" Beginner Section (8 points)
  whatIsTitle: string;
  whatIsSubtitle: string;
  faq1Q: string;
  faq1A: string;
  faq2Q: string;
  faq2A: string;
  faq3Q: string;
  faq3A: string;
  faq4Q: string;
  faq4A: string;
  faq5Q: string;
  faq5A: string;
  faq6Q: string;
  faq6A: string;
  faq7Q: string;
  faq7A: string;
  faq8Q: string;
  faq8A: string;

  // Common Error Solutions
  errInvalidTitle: string;
  errInvalidFix: string;
  errQuotaTitle: string;
  errQuotaFix: string;
  errAgeTitle: string;
  errAgeFix: string;
  errCopyTitle: string;
  errCopyFix: string;
}

export const ENGLISH_SETUP_MESSAGES: SetupGuideMessages = {
  languageLabel: 'Setup Guide Language',
  translateBtn: 'Translate',
  howToGetKeyBtn: 'How to Get API Key',
  closeGuideBtn: 'Hide Tutorial',
  tabTutorial: '11-Step Visual Guide',
  tabWhatIsKey: 'What is an API Key?',
  tabTroubleshoot: 'Common Errors & Help',
  officialWebsiteBtn: 'Official Console',
  officialDocsBtn: 'Official Docs',
  billingCheckBtn: 'Usage & Billing',

  panelTitle: 'Connect Your Own AI Key (Simple Setup)',
  panelSubtitle:
    'No API key is needed to create an account, log in, or use PathFinder non-AI study tools. Add your own key once to use live AI on your own provider quota.',
  step1SelectProvider: '1. Select AI Provider',
  step1Hint:
    'Choose your AI provider below. A provider shows as Active & Verified only after your own key passes a live connection test.',
  step2EnterKey: '2. Enter Your API Key',
  step3VerifySave: '3. Verify & Save',
  step4ConnectionStatus: '4. Connection Status',
  step5ChangeKey: '5. Change API Key',
  showKeyBtn: 'Show',
  hideKeyBtn: 'Hide',
  pasteKeyLabel: 'Paste your API Key',
  verifySaveBtn: 'Verify & Save',
  verifyingBtn: 'Verifying with Provider...',
  testConnectionBtn: 'Test Connection',
  replaceKeyBtn: 'Replace Key',
  disconnectBtn: 'Disconnect',
  reconnectBtn: 'Reconnect',
  deleteKeyBtn: 'Delete Key',
  signInPrompt: 'Sign in or create a free student account above first to encrypt and save your API key.',
  localEngineNote:
    'Local Academic Engine Active: Daily/Weekly Quizzes, Smart Notes, Syllabi, Career Explorer, and Roadmaps work anytime without any AI API key.',
  securityQuotaNote:
    'Your API key stays AES-256-GCM encrypted on the server for your account only, is never shared with other students or browser storage, and uses only your own provider quota.',

  diagramCaption:
    'Illustrative Diagram (Not an actual provider screenshot) — shows exact button names you will look for on the official site.',

  step1Title: 'Open the official {provider} website',
  step1Desc: 'Visit the official website {website} in Chrome or your mobile browser. Always check the web address starts with https://.',
  step2Title: 'Check age eligibility & create an account',
  step2Desc: 'Check {provider} age rules honestly. Only create a personal account if you meet the required age, or ask a parent/guardian where allowed.',
  step3Title: 'Open the developer API platform ({console})',
  step3Desc: 'Sign in to {console} so you reach the API dashboard rather than the consumer chat page.',
  step4Title: 'Locate the API Keys section',
  step4Desc: 'Open the navigation menu and select {menuPath}.',
  step5Title: 'Generate a new API Key',
  step5Desc: 'Click "{genBtn}" (Generate Key) to create a personal secret key for PathFinder.',
  step6Title: 'Copy the API Key securely',
  step6Desc: 'Tap Copy immediately. Copy only the key itself—do not add quotes, extra spaces, or share it in WhatsApp/chats.',
  step7Title: 'Return to PathFinder',
  step7Desc: 'Switch back to this PathFinder tab (Account Settings -> API Configuration).',
  step8Title: 'Select the same provider card',
  step8Desc: 'Tap "{provider}" under Step 1 (Select AI Provider) so it matches the website where you created your key.',
  step9Title: 'Paste the API Key into the secure box',
  step9Desc: 'Tap inside "Enter Your API Key", paste your copied key, and use Show/Hide only to quickly double-check.',
  step10Title: 'Click Verify & Save',
  step10Desc: 'Tap "Verify & Save". PathFinder tests your key directly with {provider} and encrypts it on the server.',
  step11Title: 'Confirm Active & Verified status',
  step11Desc: 'Wait for the green "Active & Verified" badge under Connection Status. You are ready to use AI Mentor & Study Studio!',

  whatIsTitle: 'What is an API Key? (Simple Student Guide)',
  whatIsSubtitle:
    'Think of an AI API Key like your own personal library card or prepaid mobile SIM balance for AI services.',
  faq1Q: '1. What is an API Key?',
  faq1A:
    'An API Key is a secret access code created inside an AI company website (like Google AI Studio or OpenAI Platform). It lets PathFinder ask that AI service to answer your study questions safely on your behalf.',
  faq2Q: '2. Why do students need their own key?',
  faq2A:
    'Using your own key keeps PathFinder fair, free from shared rate-limit blocks, and ensures your AI requests never hit someone else’s daily limit or expose another person’s account.',
  faq3Q: '3. Why must each student use their own eligible account?',
  faq3A:
    'Each student’s study usage, rate limits, and provider rules belong to their own verified account (or parent/guardian account where provider terms permit ages 13–17). Never borrow random keys online.',
  faq4Q: '4. How do provider quotas work?',
  faq4A:
    'Every AI provider sets limits such as requests per minute (RPM) or free/prepaid tokens per month. Once those limits are reached, the provider pauses requests until your quota resets or credits are topped up.',
  faq5Q: '5. Why may API usage have costs?',
  faq5A:
    'Running large AI models consumes cloud GPUs. While some providers offer free tiers or trial credits, paid tiers charge per word/token on the provider’s website—completely separate from PathFinder subscription plans.',
  faq6Q: '6. How do I check provider usage and billing?',
  faq6A:
    'Sign in to your provider console (e.g., platform.openai.com or console.anthropic.com) and open the Usage or Billing page to set monthly spending caps or view remaining credits.',
  faq7Q: '7. Why must API keys remain private?',
  faq7A:
    'Anyone who sees your API Key can spend your provider quota and credits. Never paste it in public forums, GitHub, group chats, or screenshots. PathFinder encrypts your key on the backend.',
  faq8Q: '8. What happens when a key is invalid or quota is exhausted?',
  faq8A:
    'PathFinder shows a clear Invalid Key (HTTP 400/401) or Quota Exceeded (HTTP 429) message without silently falling back to another user’s key. Non-AI quizzes, notes, and syllabi always keep working.',

  errInvalidTitle: 'Invalid or Rejected Key (HTTP 400 / 401)',
  errInvalidFix:
    'Create a fresh key in the official provider console, copy the whole key without spaces or quotes, paste it again, and click Verify & Save.',
  errQuotaTitle: 'Quota Exhausted / Credit Empty (HTTP 429)',
  errQuotaFix:
    'Your provider account limit or prepaid balance ran out. Check Usage & Billing on the provider website, wait for the free limit reset, or switch to another verified provider.',
  errAgeTitle: 'Provider Restricted by Age Policy',
  errAgeFix:
    'Gemini, xAI Grok, Anthropic, and Groq strictly require 18+ per official terms. Ages 13–17 can ask a parent/guardian to authorize OpenAI or Mistral, or use PathFinder Local Academic Engine tools freely.',
  errCopyTitle: 'Spaces, Line Breaks, or Extra Quotes Pasted',
  errCopyFix:
    'Make sure you copied only the key text itself—not quotes ("...") or prefixes like GEMINI_API_KEY=. Tap Show to verify visually before saving.',
};

export function isValidScheduledLanguageCode(code: unknown): code is ScheduledLanguageCode {
  return typeof code === 'string' && SCHEDULED_LANGUAGES.some((l) => l.code === code);
}

export function getLanguageMeta(code: ScheduledLanguageCode): ScheduledLanguageMeta {
  return SCHEDULED_LANGUAGES.find((l) => l.code === code) || SCHEDULED_LANGUAGES[0];
}

export function interpolateGuideTokens(
  template: string,
  tokens: Record<string, string>
): string {
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, key) =>
    key in tokens ? tokens[key] : match
  );
}
