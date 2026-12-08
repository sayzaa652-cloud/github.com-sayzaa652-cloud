import {
  SCHEDULED_LANGUAGES,
  getSetupMessagesForLanguage,
  isValidScheduledLanguageCode,
} from '../shared/indicSetupI18n.ts';
import type {
  ResolvedSetupLanguagePack,
  ScheduledLanguageCode,
  ScheduledLanguageMeta,
  SetupGuideMessages,
} from '../shared/indicSetupI18n.ts';

export interface TranslatedSetupResponse {
  ok: boolean;
  language: ScheduledLanguageMeta;
  availableLanguages: ScheduledLanguageMeta[];
  messages: SetupGuideMessages;
  isPartialFallback: boolean;
  translatedError?: {
    category: 'invalid_key' | 'quota_exceeded' | 'age_restricted' | 'copy_whitespace' | 'network_timeout' | 'general';
    localizedTitle: string;
    localizedGuidance: string;
    originalTechnicalDetail: string;
  } | null;
}

export function getAvailableScheduledLanguages(): ScheduledLanguageMeta[] {
  return SCHEDULED_LANGUAGES;
}

export function classifyAndTranslateProviderError(
  rawErrorText: string,
  messages: SetupGuideMessages,
  langCode: ScheduledLanguageCode
): TranslatedSetupResponse['translatedError'] {
  const cleanOriginal = String(rawErrorText || '').trim().slice(0, 600);
  if (!cleanOriginal) return null;

  const isInvalidKey =
    /\b(400|401|403)\b|invalid[_\s-]*api[_\s-]*key|api[_\s-]*key[_\s-]*(not[_\s-]*valid|invalid|rejected|expired|incorrect)|unauthorized|authentication_error|permission_denied|incorrect api key/i.test(
      cleanOriginal
    );

  const isQuota =
    /\b429\b|quota|rate[\s-]*limit|resource_exhausted|insufficient_quota|credit|billing|exhausted|balance|too many requests|503|overloaded/i.test(
      cleanOriginal
    );

  const isAgeRestricted =
    /18\+|under[\s-]*13|under[\s-]*18|guardian|age[\s-]*(limit|restrict|policy|eligibility|terms)/i.test(
      cleanOriginal
    );

  const isCopyWhitespace =
    /whitespace|quotes|line break|empty|too short|invalid format|prefix|GEMINI_API_KEY/i.test(
      cleanOriginal
    );

  const isNetwork =
    /timeout|timed out|network|ECONNREFUSED|ENOTFOUND|fetch failed|unreachable/i.test(cleanOriginal);

  if (isAgeRestricted) {
    return {
      category: 'age_restricted',
      localizedTitle: messages.errAgeTitle,
      localizedGuidance: messages.errAgeFix,
      originalTechnicalDetail: cleanOriginal,
    };
  }

  if (isQuota) {
    return {
      category: 'quota_exceeded',
      localizedTitle: messages.errQuotaTitle,
      localizedGuidance: messages.errQuotaFix,
      originalTechnicalDetail: cleanOriginal,
    };
  }

  if (isCopyWhitespace) {
    return {
      category: 'copy_whitespace',
      localizedTitle: messages.errCopyTitle,
      localizedGuidance: messages.errCopyFix,
      originalTechnicalDetail: cleanOriginal,
    };
  }

  if (isInvalidKey) {
    return {
      category: 'invalid_key',
      localizedTitle: messages.errInvalidTitle,
      localizedGuidance: messages.errInvalidFix,
      originalTechnicalDetail: cleanOriginal,
    };
  }

  if (isNetwork) {
    return {
      category: 'network_timeout',
      localizedTitle: langCode === 'en' ? 'Connection Timeout or Network Issue' : `${messages.errInvalidTitle} / Network`,
      localizedGuidance: `${messages.localEngineNote}`,
      originalTechnicalDetail: cleanOriginal,
    };
  }

  return {
    category: 'general',
    localizedTitle: messages.step4ConnectionStatus,
    localizedGuidance: `${messages.errInvalidFix} ${messages.localEngineNote}`,
    originalTechnicalDetail: cleanOriginal,
  };
}

export function translateSetupBundle(params: {
  languageCode?: unknown;
  errorText?: unknown;
}): TranslatedSetupResponse {
  const pack: ResolvedSetupLanguagePack = getSetupMessagesForLanguage(params.languageCode);
  const langCode: ScheduledLanguageCode = isValidScheduledLanguageCode(pack.language.code)
    ? pack.language.code
    : 'en';

  const rawError = typeof params.errorText === 'string' ? params.errorText.trim() : '';
  const translatedError = rawError
    ? classifyAndTranslateProviderError(rawError, pack.messages, langCode)
    : null;

  return {
    ok: true,
    language: pack.language,
    availableLanguages: SCHEDULED_LANGUAGES,
    messages: pack.messages,
    isPartialFallback: pack.isPartialFallback,
    translatedError,
  };
}
