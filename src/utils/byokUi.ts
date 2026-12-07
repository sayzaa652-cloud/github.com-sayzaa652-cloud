export interface ParsedAiError {
  message: string;
  needsApiSetup: boolean;
  isAgeRestricted?: boolean;
  isProviderUnavailable?: boolean;
  nonAiToolsAvailable?: boolean;
}

export function extractAiErrorInfo(
  status: number,
  data: any,
  fallbackMessage: string
): ParsedAiError {
  const isAgeRestricted = Boolean(data?.isAgeRestricted);
  const needsApiSetup =
    !isAgeRestricted &&
    Boolean(
      status === 401 ||
        status === 403 ||
        data?.requiresAuth ||
        data?.isApiKeyMissing ||
        data?.isApiKeyInvalid
    );

  const rawMsg =
    typeof data?.error === 'string' && data.error.trim()
      ? data.error.trim()
      : fallbackMessage;

  return {
    message: rawMsg,
    needsApiSetup,
    isAgeRestricted,
    isProviderUnavailable: Boolean(data?.isProviderUnavailable || status === 429 || status === 503),
    nonAiToolsAvailable: Boolean(data?.nonAiToolsAvailable ?? true),
  };
}

export function messageIndicatesApiSetup(message: string | null | undefined): boolean {
  if (!message) return false;
  if (
    /under-18|ages 13|minor|requires users to be 18\+|18\+ age eligibility|age verification|restricted for under-18/i.test(
      message
    )
  ) {
    return false;
  }
  return /api key|sign in|account settings|api configuration|byok|disconnected|gemini|grok|openai|anthropic|mistral|groq/i.test(
    message
  );
}
