# Project memory

## Product intent & audience

- App includes a student onboarding flow with age verification (minor detection).
- Integrates Gemini AI (model names referenced; some invalid — open issue).

## Brand personality & voice

- Not yet inferred from project context.

## Visual design & UX direction

- Modal components use an `if (!isOpen) return null;` early-return pattern.
- All React hooks must be called before that early return to avoid Rules of Hooks violations.
- Student onboarding modal is opened via a "Student Onboarding" button.

## Decisions, constraints & rationale

- Tech stack: Vite + React + TypeScript.
- Fix scope: single-file, surgical changes only; no unrelated refactoring.
- `src/components/StudentOnboardingModal.tsx` — moved `parsedAgeCheck` useMemo and `isEnteredMinor` calculation above the `if (!isOpen) return null;` early return (now ~line 731) to fix a Rules of Hooks violation that caused a blank-screen crash when the modal opened/closed.
- Verification approach: TypeScript check + production build; no browser available in environment, so runtime behavior confirmed via code inspection and compilation only.

## Open questions & assumptions

- Open audit findings (not yet addressed): invalid Gemini model names, profile-ID data migration, unauthenticated server endpoints.
- Backend/server architecture details not yet explored — presence inferred from endpoint references.
- No `.bolt/prompt` authoritative instructions exist yet.