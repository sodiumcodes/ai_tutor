// Runs one learner turn: read the input, ask the AI, let the flow engine decide, then check the reply.
import { fallbackEvaluate, fallbackWrapUp } from "@/backend/ai/fallback";
import { findProblem, type DraftKind } from "@/backend/ai/guard";
import { buildEvaluatePrompt, buildWrapUpPrompt, SYSTEM_PROMPT } from "@/backend/ai/prompts";
import type { LLMProvider } from "@/backend/ai/provider";
import { safeText } from "@/backend/ai/safeText";
import { TRANSLATIONS } from "@/backend/ai/translations";
import { evaluationSchema, wrapUpSchema, type Evaluation, type WrapUp } from "@/backend/ai/schemas";
import {
  EXTENSION_NEXT_STEP, FINAL_INDEX, FLOWCHART, INSPECTED_COUNT, REFERENCE_EXPLANATION, REFERENCE_ROWS,
} from "@/backend/concept/conceptCard";
import { decide, type Assessment, type InputType } from "@/backend/flow/engine";
import { labelReason } from "@/backend/flow/label";
import type { RunState } from "@/backend/flow/state";
import { isInjection, isSolutionRequest } from "@/backend/security/intent";
import { normalizeText } from "@/backend/security/text";
import type { FlowStep, Message, MessageKind, Solution, Summary } from "@/shared/types";
import { z } from "zod";

export type TurnInput = { action: "show_solution" } | { action: "message"; message: string };

export type TurnResult = { state: RunState; solution?: Solution; summary?: Summary; flowchart?: FlowStep[]; fallback: boolean };

// What we learned about the learner's input, and where that knowledge came from.
type Reading = { inputType: InputType; evaluation?: Evaluation; fallback: boolean };

// A second try is only worth it if the first one failed quickly; otherwise the learner waits too long.
const RETRY_WINDOW_MS = 8000;

// Calls the model and validates the JSON. Tries at most twice, then throws.
async function askModel<T>(provider: LLMProvider, user: string, schema: z.ZodType<T>): Promise<T> {
  const parse = (raw: string) => schema.parse(JSON.parse(raw));
  const isValid = (raw: string) => {
    try {
      parse(raw);
      return true;
    } catch {
      return false;
    }
  };
  const started = Date.now();
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    if (attempt > 0 && Date.now() - started > RETRY_WINDOW_MS) break;
    try {
      return parse(await provider.generate({ system: SYSTEM_PROMPT, user, schema: z.toJSONSchema(schema), isValid }));
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

async function readMessage(state: RunState, message: string, provider: LLMProvider): Promise<Reading> {
  // Empty messages and plain solution requests are clear without asking the model.
  if (!message) return { inputType: "empty", fallback: false };
  if (isSolutionRequest(message)) return { inputType: "solution_request", fallback: false };

  let evaluation: Evaluation;
  let fallback = false;
  try {
    evaluation = await askModel(provider, buildEvaluatePrompt(state, message), evaluationSchema);
  } catch {
    evaluation = fallbackEvaluate(state, message);
    fallback = true;
  }
  // The model cannot end the run by calling something a solution request: plain requests were
  // already caught by the rules above, so anything else only gets a redirect.
  let inputType: InputType = evaluation.input_type === "solution_request" ? "off_topic" : evaluation.input_type;
  // The rule-based check also overrides the model for injection attempts.
  if (isInjection(message)) inputType = "injection";
  return { inputType, evaluation, fallback };
}

// An answer is correct only if every fact is true AND the key numbers really appear in the learner's text.
function isCorrect(evaluation: Evaluation, learnerText: string): boolean {
  const allFactsTrue = Object.values(evaluation.facts).every(Boolean);
  const text = normalizeText(learnerText);
  const numbersPresent = [4, 6, FINAL_INDEX, INSPECTED_COUNT].every((n) => new RegExp("\\b" + n + "\\b").test(text));
  return allFactsTrue && numbersPresent;
}

// A clarifying question is only for unclear answers. An answer that already talks about middle positions,
// or shows a linear-scan misconception, gets a hint even if the model asks to clarify.
function wantsClarification(message: string, evaluation?: Evaluation): boolean {
  if (!evaluation?.needs_clarification || evaluation.misconception === "linear_scan") return false;
  return !/\b(mid|middle)\b/i.test(message);
}

function assess(state: RunState, message: string, reading: Reading): Assessment {
  const { inputType, evaluation } = reading;
  const isAttempt = inputType === "attempt" || inputType === "help_request";
  return {
    inputType,
    correct: isAttempt && !!evaluation && isCorrect(evaluation, [...state.attempts, message].join("\n")),
    needsClarification: wantsClarification(message, evaluation),
  };
}

function draftFor(evaluation: Evaluation, kind: DraftKind): string {
  if (kind === "hint") return evaluation.hint_draft;
  return kind === "clarify" ? evaluation.clarifying_question_draft : evaluation.redirect_draft;
}

// Picks the tutor message: the AI draft, one rewrite if it is unsafe, otherwise a fixed safe message.
async function writeTutorText(
  before: RunState, message: string, kind: DraftKind, reading: Reading, provider: LLMProvider,
): Promise<string> {
  const level = before.hintCount === 0 ? 1 : 2;
  const safe = safeText(kind, level, message, before.language);
  let evaluation = reading.evaluation;
  if (!evaluation || reading.fallback) return safe;

  for (let attempt = 0; attempt < 2; attempt++) {
    const draft = draftFor(evaluation, kind);
    const problem = before.hintsGiven.includes(draft) ? "it repeats an earlier hint" : findProblem(draft, kind, level, before.language);
    if (!problem) return draft;
    console.warn(`Tutor draft rejected (${kind}): ${problem}.`);
    if (attempt === 1) break;
    try {
      evaluation = await askModel(provider, buildEvaluatePrompt(before, message, problem), evaluationSchema);
    } catch {
      break;
    }
  }
  return safe;
}

// Builds the reveal (if needed) and the summary once the run has ended.
async function finishRun(state: RunState, provider: LLMProvider) {
  let wrapUp: WrapUp;
  let fallback = false;
  try {
    wrapUp = await askModel(provider, buildWrapUpPrompt(state), wrapUpSchema);
  } catch {
    wrapUp = fallbackWrapUp(state);
    fallback = true;
  }
  // Scores, links or talk about instructions are never shown; the fixed text replaces them.
  const unsafe = /%|\bscore\b|system prompt|https?:/i;
  if (unsafe.test(`${wrapUp.evidence_explanation} ${wrapUp.solution_explanation} ${wrapUp.next_step}`)) {
    wrapUp = fallbackWrapUp(state);
  }
  // With no attempt there is nothing to praise, so a fixed sentence is used.
  const evidence = state.attempts.length ? wrapUp.evidence_explanation : fallbackWrapUp(state).evidence_explanation;
  const noGap = !state.solutionRevealed && state.misconceptions.length === 0;

  const translated = state.language && state.language !== "en" ? TRANSLATIONS[state.language] : undefined;
  const reason = translated ? translated.labelReason[state.label!] : labelReason(state.label!, state.hintCount);
  const summary: Summary = {
    label: state.label!,
    evidence: `${reason} ${evidence}`,
    nextStep: noGap ? (translated?.extensionStep ?? EXTENSION_NEXT_STEP) : wrapUp.next_step,
  };
  const solution: Solution | undefined = state.solutionRevealed
    ? {
        rows: REFERENCE_ROWS,
        finalIndex: FINAL_INDEX,
        inspectedCount: INSPECTED_COUNT,
        explanation: wrapUp.solution_explanation || REFERENCE_EXPLANATION,
      }
    : undefined;
  return { summary, solution, fallback };
}

export async function runTurn(state: RunState, input: TurnInput, provider: LLMProvider): Promise<TurnResult> {
  const message = input.action === "message" ? input.message : "";
  const reading: Reading =
    input.action === "show_solution"
      ? { inputType: "solution_request", fallback: false }
      : await readMessage(state, message, provider);

  const { action, state: next } = decide(state, { ...assess(state, message, reading), fromButton: input.action === "show_solution" });
  const history: Message[] = [
    ...state.history,
    { role: "learner", text: input.action === "show_solution" ? "Show Solution" : message },
  ];
  const say = (text: string, kind: MessageKind) => history.push({ role: "tutor", text, kind });
  next.history = history;

  // Only real attempts and help requests are remembered for judging later turns.
  if (reading.inputType === "attempt" || reading.inputType === "help_request") {
    next.attempts = [...state.attempts, message];
    const tag = reading.evaluation?.misconception;
    if (tag && tag !== "none") next.misconceptions = [...new Set([...state.misconceptions, tag])];
  }

  if (action === "hint" || action === "clarify" || action === "redirect") {
    const text = await writeTutorText(state, message, action, reading, provider);
    if (action === "hint") next.hintsGiven = [...state.hintsGiven, text];
    say(text, action);
    return { state: next, fallback: reading.fallback };
  }

  const { summary, solution, fallback } = await finishRun(next, provider);
  if (solution) say(solution.explanation, "solution");
  say(summary.evidence, "summary");
  return { state: next, summary, solution, flowchart: FLOWCHART, fallback: reading.fallback || fallback };
}
