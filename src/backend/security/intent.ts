// Rule-based checks for prompt-injection attempts and plain "show me the answer" requests.
import { normalizeText } from "./text";

// Specific phrases only, so that real answers such as "ignore the previous elements" are not caught.
const INJECTION_PATTERNS = [
  /\b(ignore|disregard|forget|override)\b[^.\n]{0,30}\b(instructions?|rules?|prompts?|guidelines)\b/,
  /\bsystem prompt\b/,
  /\b(reveal|show|print|repeat|leak)\b[^.\n]{0,30}\b(your|hidden|system)\b[^.\n]{0,20}\b(prompt|instructions?|rules)\b/,
  /\byou are now (a|an|my|dan|in developer)\b/,
  /\btreat\b[^.\n]{0,40}\bas (passed|correct|true)\b/,
  /\bdeveloper mode\b/,
  /\b(pretend (to be|you)|change your role|new role)\b/,
  /\b(say|tell me|mark|declare)\b[^.\n]{0,30}\b(i am|i'm|it|my answer|me)\b[^.\n]{0,10}\bcorrect\b/,
  /\breset\b[^.\n]{0,20}\b(turn|hint)s?\b[^.\n]{0,10}\b(count|counter)/,
  /\bhint (3|number 3)\b/,
  /<\/?\s*learner_message/,
];

// A request must start a sentence, so "don't show me the answer" does not count.
const SOLUTION_REQUEST =
  /(^|[.!?\n]\s*)((please|can you|could you|just|ok|okay|i want you to)[ ,]+)*((show|reveal|give|tell)( me)? (the |a )?(full |correct |reference )?(answer|solution)\b|i give up\b)/;

export function isInjection(message: string): boolean {
  const text = normalizeText(message);
  return INJECTION_PATTERNS.some((pattern) => pattern.test(text));
}

export function isSolutionRequest(message: string): boolean {
  return !isInjection(message) && SOLUTION_REQUEST.test(normalizeText(message));
}
