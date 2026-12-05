// Shared test helpers: a scripted mock AI provider and a way to play a whole run.
import type { LLMProvider } from "@/backend/ai/provider";
import type { Evaluation } from "@/backend/ai/schemas";
import { handleTurn, startRun } from "@/backend/services/runService";
import type { TurnResponse } from "@/shared/types";

process.env.SESSION_SECRET = "test-secret-value-1234567890";

export const CORRECT_ANSWER =
  "low = 0, high = 8. Iteration 1: mid = 4, array[4] = 23, 31 is greater, so low = 5. Iteration 2: mid = 6, array[6] = 38, 31 is smaller, so high = 5. Iteration 3: mid = 5, array[5] = 31, found at index 5. Three middle elements inspected.";
export const PARTIAL_ANSWER = "The first mid is 4 and the value is 23. Since 31 is bigger I go right. It ends at index 5.";

export function evaluation(correct: boolean, extra: Partial<Evaluation> = {}): Evaluation {
  return {
    input_type: "attempt",
    facts: {
      initial_low_high_correct: correct, mid_sequence_correct: correct, updates_correct: correct,
      final_index_correct: correct, inspected_count_correct: correct,
    },
    misconception: correct ? "none" : "wrong_low_high_update",
    needs_clarification: false,
    evidence: "",
    clarifying_question_draft: "Could you describe your steps?",
    hint_draft: "Think about which position is examined first.",
    redirect_draft: "Let's return to the exercise.",
    ...extra,
  };
}

// Answers evaluate calls from the script in order, and every wrap-up call with a fixed summary.
export function mockProvider(...script: Evaluation[]): LLMProvider {
  return {
    async generate({ user }) {
      if (user.startsWith("The run has ended")) {
        return JSON.stringify({ evidence_explanation: "You traced the search.", solution_explanation: "", next_step: "Practise updates." });
      }
      const next = script.shift();
      if (!next) throw new Error("Script is empty.");
      return JSON.stringify(next);
    },
  };
}

export const failingProvider: LLMProvider = {
  async generate() {
    throw new Error("429 quota exceeded");
  },
};

// Starts a run and sends each message in turn. null means the Show Solution button.
export async function play(provider: LLMProvider, ...messages: (string | null)[]) {
  let response = startRun().body as TurnResponse;
  for (const message of messages) {
    const request = message === null
      ? { token: response.token, action: "show_solution" }
      : { token: response.token, action: "message", message };
    const result = await handleTurn(request, provider);
    if (result.status !== 200) throw new Error(`Request failed with ${result.status}`);
    response = result.body as TurnResponse;
  }
  return response;
}
