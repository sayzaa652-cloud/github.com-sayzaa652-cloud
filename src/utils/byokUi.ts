export interface ParsedAiError {
  message: string;
  needsApiSetup: boolean;
}

export function extractAiErrorInfo(
  status: number,
  data: any,
  fallbackMessage: string
): ParsedAiError {
  const needsApiSetup = Boolean(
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
  };
}

export function messageIndicatesApiSetup(message: string | null | undefined): boolean {
  if (!message) return false;
  return /api key|sign in|account settings|api configuration|byok|disconnected|gemini/i.test(
    message
  );
}
