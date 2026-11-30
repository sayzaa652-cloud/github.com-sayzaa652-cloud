export type MentorChatMode = 'explain' | 'socratic_hint' | 'concept_explainer';

const EXPLICIT_HINTS_ONLY_PATTERN =
  /\b(hints?\s+only|only\s+(a\s+)?hints?|just\s+(give\s+me\s+)?(a\s+)?hints?|don'?t\s+(tell|give)\s+(me\s+)?(the\s+)?answer|without\s+(telling|giving)\s+(me\s+)?(the\s+)?answer|give\s+me\s+a\s+hint|need\s+a\s+hint|clue\s+only|guide\s+me\s+without)\b/i;

const EXPLICIT_STEP_BY_STEP_PATTERN =
  /\b(step[\s-]+by[\s-]+step|walk\s+me\s+through|solve\s+(this|it)\s+step\s+by\s+step|numbered\s+steps)\b/i;

const DIRECT_EXPLAIN_PATTERN =
  /\b(explain|tell\s+me\s+about|define|definition\s+of|what\s+is|what\s+are|what\s+does|give\s+(me\s+)?notes|notes\s+on|summarize|summary\s+of|overview\s+of|meaning\s+of|difference\s+between|how\s+does|how\s+do|why\s+does|why\s+is|describe|elaborate)\b/i;

export interface MentorIntentResolution {
  resolvedMode: MentorChatMode;
  overrodeHintsForDirectQuestion: boolean;
}

/**
 * Resolves which response mode the AI Study Mentor should use based on
 * the student's selected style and explicit prompt intent.
 *
 * Rules:
 * - If the student explicitly asks for hints only ("hint only", "give me a hint", etc.) -> 'socratic_hint'
 * - If the student explicitly asks for "step by step" -> 'concept_explainer'
 * - If the student asks a direct informational request ("explain", "tell me about",
 *   "define", "what is", "give notes", "summarize", etc.), answer directly first:
 *   keep 'concept_explainer' if Step-by-Step is selected (so it gives numbered teaching steps),
 *   otherwise use 'explain' even if Hints is currently selected.
 */
export function resolveMentorResponseMode(
  userMessage: string,
  selectedMode: MentorChatMode
): MentorIntentResolution {
  const text = (userMessage || '').trim();

  if (EXPLICIT_HINTS_ONLY_PATTERN.test(text)) {
    return {
      resolvedMode: 'socratic_hint',
      overrodeHintsForDirectQuestion: false,
    };
  }

  if (EXPLICIT_STEP_BY_STEP_PATTERN.test(text)) {
    return {
      resolvedMode: 'concept_explainer',
      overrodeHintsForDirectQuestion: false,
    };
  }

  if (DIRECT_EXPLAIN_PATTERN.test(text)) {
    if (selectedMode === 'concept_explainer') {
      return {
        resolvedMode: 'concept_explainer',
        overrodeHintsForDirectQuestion: false,
      };
    }
    return {
      resolvedMode: 'explain',
      overrodeHintsForDirectQuestion: selectedMode === 'socratic_hint',
    };
  }

  return {
    resolvedMode: selectedMode,
    overrodeHintsForDirectQuestion: false,
  };
}
