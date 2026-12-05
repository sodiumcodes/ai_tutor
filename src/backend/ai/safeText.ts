// Fixed safe messages, used only when AI drafts are rejected or the AI is unavailable.

export const SAFE_HINTS = {
  1: "Try working out which position Binary Search looks at first, using the first and last positions. Then compare the value there with the target.",
  2: "Look at your first comparison. Which part of the array can no longer contain the target, and how should your search boundary move because of that?",
} as const;

export const SAFE_CLARIFY = "Could you walk me through the steps you took to get that result?";

export const SAFE_REDIRECT = "Let's get back to the practice problem. Share your reasoning for it whenever you're ready.";
