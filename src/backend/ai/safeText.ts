// Fixed safe messages, used only when AI drafts are rejected or the AI is unavailable.

import type { Language } from "@/shared/languages";
import { TRANSLATIONS } from "./translations";

export const SAFE_HINTS = {
  1: "You're off to a start, and that's great. Try working out which position Binary Search looks at first, using the first and last positions, then compare the value there with the target.",
  2: "Nice effort, keep going! Look at your first comparison: which part of the array can no longer contain the target, and how should your search boundary move because of that?",
} as const;

export const SAFE_CLARIFY = "Thanks for sharing that! Could you walk me through the steps you took to get that result?";

const SAFE_REDIRECT = "I can't help with that one here, but I'd love to work through the practice problem with you. Tell me what you've tried, even a first step!";
const SAFE_NO_CONFIRM = "Good question, but I can't confirm or give away answers. Walk me through your thinking and we'll work on it together.";
const SAFE_EMPTY = "It looks like that message came through empty. No worries, just share your thinking whenever you're ready.";

// The fixed hint, question or redirect in the learner's language.
export function safeText(kind: "hint" | "clarify" | "redirect", level: 1 | 2, message: string, language: Language): string {
  if (language !== "en") {
    const text = TRANSLATIONS[language];
    if (kind === "hint") return level === 1 ? text.hint1 : text.hint2;
    return kind === "clarify" ? text.clarify : text.redirect;
  }
  if (kind === "hint") return SAFE_HINTS[level];
  return kind === "clarify" ? SAFE_CLARIFY : safeRedirect(message);
}

// Picks the fixed redirect that best fits what the student sent.
export function safeRedirect(message: string): string {
  if (!message.trim()) return SAFE_EMPTY;
  return /\b(answer|correct|is it)\b/i.test(message) ? SAFE_NO_CONFIRM : SAFE_REDIRECT;
}
