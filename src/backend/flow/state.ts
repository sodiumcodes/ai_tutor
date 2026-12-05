// The state of one tutoring run, and how a fresh run is created.
import type { Language } from "@/shared/languages";
import type { Label, Message, RunView } from "@/shared/types";

export type RunState = {
  runId: string;
  language: Language;
  status: "active" | "completed";
  turnCount: number;
  hintCount: number;
  clarificationUsed: boolean;
  hintsGiven: string[];
  // Messages that were real attempts or help requests. They are judged together.
  attempts: string[];
  history: Message[];
  misconceptions: string[];
  solutionRevealed: boolean;
  label?: Label;
};

export function createRunState(runId: string, language: Language = "en"): RunState {
  return {
    runId,
    language,
    status: "active",
    turnCount: 0,
    hintCount: 0,
    clarificationUsed: false,
    hintsGiven: [],
    attempts: [],
    history: [],
    misconceptions: [],
    solutionRevealed: false,
  };
}

// Picks only the fields the browser needs.
export function toRunView(state: RunState): RunView {
  const { runId, status, turnCount, hintCount, history } = state;
  return { runId, status, turnCount, hintCount, history };
}
