import {
  ENGLISH_SETUP_MESSAGES,
  SCHEDULED_LANGUAGES,
  getLanguageMeta,
  isValidScheduledLanguageCode,
} from './indicSetupTypes.ts';
import type { ScheduledLanguageCode, ScheduledLanguageMeta, SetupGuideMessages } from './indicSetupTypes.ts';
import { INDIC_TRANSLATIONS_PART1 } from './indicTranslationsPart1.ts';
import { INDIC_TRANSLATIONS_PART2 } from './indicTranslationsPart2.ts';
import { INDIC_TRANSLATIONS_PART3 } from './indicTranslationsPart3.ts';

export type { ScheduledLanguageCode, ScheduledLanguageMeta, SetupGuideMessages };
export {
  ENGLISH_SETUP_MESSAGES,
  SCHEDULED_LANGUAGES,
  getLanguageMeta,
  isValidScheduledLanguageCode,
  interpolateGuideTokens,
} from './indicSetupTypes.ts';

const ALL_INDIC_DICTIONARIES: Partial<Record<string, Partial<SetupGuideMessages>>> = {
  ...INDIC_TRANSLATIONS_PART1,
  ...INDIC_TRANSLATIONS_PART2,
  ...INDIC_TRANSLATIONS_PART3,
};

export interface ResolvedSetupLanguagePack {
  requestedCode: string;
  language: ScheduledLanguageMeta;
  messages: SetupGuideMessages;
  isPartialFallback: boolean;
  missingKeys: string[];
}

/**
 * Resolves a complete `SetupGuideMessages` bundle for any of India's 22 Eighth Schedule
 * languages, preserving exact English technical terms (`API Key`, `Verify & Save`, URLs)
 * and falling back per-key to English if any key is missing or an unknown code is requested.
 */
export function getSetupMessagesForLanguage(rawCode: unknown): ResolvedSetupLanguagePack {
  const requestedCode = typeof rawCode === 'string' ? rawCode.trim() : 'en';
  const validCode: ScheduledLanguageCode = isValidScheduledLanguageCode(requestedCode)
    ? requestedCode
    : 'en';
  const language = getLanguageMeta(validCode);

  if (validCode === 'en') {
    return {
      requestedCode,
      language,
      messages: { ...ENGLISH_SETUP_MESSAGES },
      isPartialFallback: requestedCode !== '' && requestedCode !== 'en',
      missingKeys: [],
    };
  }

  const regionalPack = ALL_INDIC_DICTIONARIES[validCode] || {};
  const merged = { ...ENGLISH_SETUP_MESSAGES };
  const missingKeys: string[] = [];

  (Object.keys(ENGLISH_SETUP_MESSAGES) as Array<keyof SetupGuideMessages>).forEach((key) => {
    const val = regionalPack[key];
    if (typeof val === 'string' && val.trim().length > 0) {
      merged[key] = val;
    } else {
      missingKeys.push(String(key));
    }
  });

  return {
    requestedCode,
    language,
    messages: merged,
    isPartialFallback: !isValidScheduledLanguageCode(requestedCode) || missingKeys.length > 0,
    missingKeys,
  };
}
