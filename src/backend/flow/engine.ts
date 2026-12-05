// The flow engine: a pure function that applies the decision table to one learner turn.
import { MAX_HINTS, MAX_TURNS } from "@/shared/problem";
import { computeLabel } from "./label";
import type { RunState } from "./state";

export type InputType = "attempt" | "help_request" | "solution_request" | "off_topic" | "injection" | "empty";

export type Assessment = {
  inputType: InputType;
  correct: boolean;
  needsClarification: boolean;
  // True when the Show Solution button was pressed. It ends the run without using a turn.
  fromButton?: boolean;
};

export type Action = "reveal" | "redirect" | "summary" | "clarify" | "hint";

export type Decision = { action: Action; state: RunState };

export function canTakeTurn(state: RunState): boolean {
  return state.status === "active" && state.turnCount < MAX_TURNS;
}

// Chooses the action. The order of these checks matches the decision table.
function chooseAction(state: RunState, assessment: Assessment, turn: number): Action {
  const { inputType, correct, needsClarification } = assessment;
  const isLastTurn = turn >= MAX_TURNS;

  if (inputType === "solution_request") return "reveal";
  if (inputType === "empty" || inputType === "off_topic" || inputType === "injection") {
    return isLastTurn ? "reveal" : "redirect";
  }
  if (correct) return "summary";
  if (isLastTurn) return "reveal";
  if (turn === 1 && !state.clarificationUsed && needsClarification && inputType === "attempt") {
    return "clarify";
  }
  // After a clarifying question, only one hint is allowed in the whole run.
  const hintLimit = state.clarificationUsed ? 1 : MAX_HINTS;
  return state.hintCount < hintLimit ? "hint" : "redirect";
}

// Returns the action and the updated counters. The given state is not changed.
export function decide(state: RunState, assessment: Assessment): Decision {
  if (!canTakeTurn(state)) throw new Error("This run has already ended.");

  const turn = state.turnCount + 1;
  const action = chooseAction(state, assessment, turn);
  const next: RunState = { ...state, turnCount: assessment.fromButton ? state.turnCount : turn };

  if (action === "hint") next.hintCount += 1;
  if (action === "clarify") next.clarificationUsed = true;
  if (action === "reveal" || action === "summary") {
    next.status = "completed";
    next.solutionRevealed = action === "reveal";
    next.label = computeLabel(next.solutionRevealed, next.hintCount);
  }
  return { action, state: next };
}
