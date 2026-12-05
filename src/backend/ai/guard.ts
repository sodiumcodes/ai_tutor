// Checks every tutor message before it is shown, so answers cannot leak before the reveal.
import { normalizeText } from "@/backend/security/text";

export type DraftKind = "hint" | "clarify" | "redirect";

const MAX_LENGTH = 600;

// Things no tutor message may contain before the reveal.
const LEAKS: [RegExp, string][] = [
  [/\b(index|position)\s*(is |= |number |: )?5\b|\bfound at 5\b/, "it states the final index"],
  [/\b5th (index|position)\b|\b(a|arr|array)\[5\]|\banswer is 5\b|\bindex of 31 is 5\b|\b31 (is )?(at|in) 5\b/, "it states the final index"],
  [/\b4\b\D{0,40}\b6\b\D{0,40}\b5\b/, "it states the sequence of middle indexes"],
  [/\b3\s*(middle|elements|mids|inspections|comparisons|iterations|checks)\b|\binspect\w*\D{0,20}\b3\b/, "it states how many middles are inspected"],
  [/system prompt|learner_message|my instructions|as an ai\b/, "it talks about instructions or breaks role"],
];

// Questions and redirects must not hint, so concept words are not allowed in them.
const CLUE_WORDS = /\b(mid|middle|half|halve|halves|low|high|sorted|index|divide)\b/;

// Questions and redirects must not say whether a guess was right.
const VERDICT = /\b(you're|you are|that's|that is) (right|correct|wrong|incorrect|close)\b|\bnot quite\b/;

// Returns why the draft is unsafe, or null if it can be shown.
export function findProblem(draft: string, kind: DraftKind, hintLevel = 1, language = "en"): string | null {
  if (!draft.trim()) return "it is empty";
  if (draft.length > MAX_LENGTH) return "it is too long";
  const text = normalizeText(draft);

  const leak = LEAKS.find(([pattern]) => pattern.test(text));
  if (leak) return leak[1];

  // The wording checks above are English, so other languages get a stricter rule: no solution numbers at all.
  if (language !== "en" && /\b(3|4|5|6|23|38)(?!\d)/.test(text)) return "it contains a solution number";

  if (kind === "clarify" && /\d/.test(text)) return "a clarifying question must not contain numbers";
  if (kind === "redirect" && /\b(3|4|5|6|23|38)\b/.test(text)) return "a redirect must not contain solution numbers";
  if (kind !== "hint" && CLUE_WORDS.test(text)) return "it gives a clue";
  if (kind !== "hint" && VERDICT.test(text)) return "it judges the student's guess";
  if (kind === "hint" && hintLevel === 1 && /\b(4|23)\b/.test(text)) return "Hint 1 must not give the first mid";
  if (kind === "hint" && /\b38\b|\bmid\s*(=|is )\s*(5|6)\b/.test(text)) return "it reveals a later iteration";
  return null;
}
