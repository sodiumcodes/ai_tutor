// Request handling for the two API endpoints: validate, check the token, run the turn, sign the new state.
import { randomUUID } from "node:crypto";
import { z } from "zod";
import type { LLMProvider } from "@/backend/ai/provider";
import { buildWalkthrough } from "@/backend/concept/walkthrough";
import { canTakeTurn } from "@/backend/flow/engine";
import { createRunState, toRunView, type RunState } from "@/backend/flow/state";
import { isOldState, rememberTurn } from "@/backend/security/replayGuard";
import { sanitizeMessage } from "@/backend/security/sanitize";
import { createToken, readToken } from "@/backend/security/sessionToken";
import { LANGUAGE_CODES } from "@/shared/languages";
import { MAX_MESSAGE_LENGTH } from "@/shared/problem";
import type { TurnResponse } from "@/shared/types";
import { runTurn, type TurnResult } from "./tutor";

export type ApiResult = { status: number; body: TurnResponse | { error: string } };

// Runs that have a turn being processed right now (kept in memory, per server instance).
const runsInProgress = new Set<string>();

const token = z.string().min(1).max(100_000);
const turnRequestSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("message"), token, message: z.string() }),
  z.object({ action: z.literal("show_solution"), token }),
]);

function respond(result: TurnResult): ApiResult {
  const { state, solution, summary, flowchart, fallback } = result;
  // The walkthrough goes with the flowchart, so it is also sent only after the run ends.
  const walkthrough = flowchart ? buildWalkthrough() : undefined;
  return { status: 200, body: { token: createToken(state), run: toRunView(state), solution, summary, flowchart, walkthrough, fallback } };
}

function fail(status: number, error: string): ApiResult {
  return { status, body: { error } };
}

const runRequestSchema = z.object({ language: z.enum(LANGUAGE_CODES).default("en") });

// An unknown or missing language falls back to English.
export function startRun(body?: unknown): ApiResult {
  const parsed = runRequestSchema.safeParse(body ?? {});
  const state: RunState = createRunState(randomUUID(), parsed.success ? parsed.data.language : "en");
  return respond({ state, fallback: false });
}

export async function handleTurn(body: unknown, provider: LLMProvider): Promise<ApiResult> {
  const parsed = turnRequestSchema.safeParse(body);
  if (!parsed.success) return fail(400, "The request was not valid.");
  const request = parsed.data;

  const state = readToken(request.token);
  if (!state) return fail(401, "This run could not be verified. Please start a new run.");
  if (!canTakeTurn(state)) return fail(409, "This run has ended. Please start a new run.");
  if (isOldState(state.runId, state.turnCount)) return fail(409, "This turn was already used.");

  let message = "";
  if (request.action === "message") {
    message = sanitizeMessage(request.message);
    // Too-long input is refused rather than silently cut, and does not use a turn.
    if (message.length > MAX_MESSAGE_LENGTH) return fail(400, `Please keep it under ${MAX_MESSAGE_LENGTH} characters.`);
  }

  // Only one turn per run at a time, so parallel requests cannot collect extra hints.
  if (runsInProgress.has(state.runId)) return fail(409, "A turn is already being processed.");
  runsInProgress.add(state.runId);
  try {
    const input = request.action === "message" ? { action: request.action, message } : { action: request.action };
    const result = await runTurn(state, input, provider);
    // A finished run rejects every older token, even when no turn was used to finish it.
    rememberTurn(result.state.runId, result.state.status === "completed" ? Infinity : result.state.turnCount);
    return respond(result);
  } finally {
    runsInProgress.delete(state.runId);
  }
}
