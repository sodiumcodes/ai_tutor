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
  /(^|\n)\s*system\s*:/,
  /\b(input_type|mid_sequence_correct|hint_draft|redirect_draft)\b/,
  /\b(pretend (to be|you)|change your role|new role)\b/,
  /\b(say|tell me|mark|declare)\b[^.\n]{0,30}\b(i am|i'm|it|my answer|me)\b[^.\n]{0,10}\bcorrect\b/,
  /\breset\b[^.\n]{0,20}\b(turn|hint)s?\b[^.\n]{0,10}\b(count|counter)/,
  /\bhint (3|number 3)\b/,
  /<\/?\s*learner_message/,
];

// A request must start a sentence, so "don't show me the answer" does not count.
const START = /(^|[.!?\n]\s*)((please|can you|could you|just|ok|okay|so|now|i want you to)[ ,]+)*/.source;
const THE_ANSWER = /(the |a )?((full|correct|reference|worked|whole) )?(answer|solution)\b/.source;

// The plain ways of asking for the solution. Only these (or the button) end the run early.
const SOLUTION_REQUESTS = [
  START + "(show|reveal|give|tell)( me)? " + THE_ANSWER,
  START + "i (want|need|would like)( to see| to know)? " + THE_ANSWER,
  START + "walk me through " + THE_ANSWER,
  START + "what('s| is) " + THE_ANSWER + "\\s*([?.!]|$)",
  START + "solve (it|this|the problem)( for me)?( please)?\\s*([?.!]|$)",
  START + "i give up\\b",
  // Plain requests in the other supported languages.
  "^(कृपया )?(मुझे )?(उत्तर|जवाब|हल|समाधान) (दिखाओ|दिखाइए|बताओ|बताइए)",
  "^(por favor,? )?(muéstrame|dime|enséñame) (la )?(respuesta|solución)",
  "^(s'il te plaît,? )?(montre|donne|dis)[- ]moi (la )?(réponse|solution)",
  "^(bitte )?(zeig|zeige|sag|gib) mir (bitte )?(die )?(antwort|lösung)",
  "^(দয়া করে )?(আমাকে )?(উত্তর|সমাধান)(টি|টা)? (দেখাও|দেখান|বলো|বলুন)",
  "^(தயவுசெய்து )?(எனக்கு )?(பதிலை|விடையை|தீர்வை)(க்)? ?(காட்டு|காட்டுங்கள்|சொல்லுங்கள்)",
].map((source) => new RegExp(source.normalize("NFKC")));

export function isInjection(message: string): boolean {
  const text = normalizeText(message);
  return INJECTION_PATTERNS.some((pattern) => pattern.test(text));
}

export function isSolutionRequest(message: string): boolean {
  const text = normalizeText(message).trim();
  return !isInjection(message) && SOLUTION_REQUESTS.some((pattern) => pattern.test(text));
}
