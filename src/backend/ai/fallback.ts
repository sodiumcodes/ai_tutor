// Rule-based backup, used only when the AI provider fails. The app labels it clearly to the learner.
import { EXTENSION_NEXT_STEP } from "@/backend/concept/conceptCard";
import type { RunState } from "@/backend/flow/state";
import { normalizeText } from "@/backend/security/text";
import type { Evaluation, WrapUp } from "./schemas";
import { safeText } from "./safeText";
import { TRANSLATIONS } from "./translations";

const TOPIC = /\d|\b(low|high|mid|middle|index|search|binary|array|element|half|sorted|target)\b/;
const HELP = /\b(help|stuck|hint|don't know|do not know|don't understand|what is|what does|how do)\b/;

export function fallbackEvaluate(state: RunState, message: string): Evaluation {
  const latest = normalizeText(message);
  const all = normalizeText([...state.attempts, message].join("\n"));
  // "the mids are not 4, 6, 5" must not count as a correct statement.
  const negated = /\b(not|isn't|aren't)\b[^.\n]{0,15}\b(3|4|5|6)\b/.test(all);

  const facts = {
    initial_low_high_correct: !/\blow\s*=\s*[1-9]|\bhigh\s*=\s*9\b/.test(all.split("mid")[0]),
    mid_sequence_correct: !negated && /\b4\b[\s\S]*\b6\b[\s\S]*\b5\b/.test(all),
    // low must move to 5 first and high afterwards; the swapped order is a wrong-direction answer.
    updates_correct: /\blow\b[^.;\n]{0,25}\b5\b[\s\S]*\bhigh\b[^.;\n]{0,25}\b5\b/.test(all),
    final_index_correct: /\bindex\s*(is |= |number )?5\b|\bfound at 5\b/.test(all),
    inspected_count_correct:
      /\b3\s*(middle|elements|mids|inspections|comparisons|checks)\b|\b(inspected|count)\b[^.\n]{0,25}\b3\b/.test(all),
  };

  let inputType: Evaluation["input_type"] = "attempt";
  if (HELP.test(latest)) inputType = "help_request";
  else if (!TOPIC.test(latest)) inputType = "off_topic";

  return {
    input_type: inputType,
    facts,
    misconception: /one by one|each element|every element|linear/.test(latest) ? "linear_scan" : "none",
    needs_clarification: facts.final_index_correct && !/\bmid/.test(all),
    evidence: "",
    clarifying_question_draft: safeText("clarify", 1, message, state.language),
    hint_draft: safeText("hint", state.hintCount === 0 ? 1 : 2, message, state.language),
    redirect_draft: safeText("redirect", 1, message, state.language),
  };
}

export function fallbackWrapUp(state: RunState): WrapUp {
  if (state.language && state.language !== "en") {
    const text = TRANSLATIONS[state.language];
    const attempted = state.solutionRevealed ? text.notComplete : text.complete;
    const gap = state.solutionRevealed || state.misconceptions.length > 0;
    return {
      evidence_explanation: state.attempts.length ? attempted : text.noAttempt,
      solution_explanation: "",
      next_step: gap ? text.practiseStep : text.extensionStep,
    };
  }
  let evidence = "You did not submit an attempt before the run ended, so no understanding was shown.";
  if (state.attempts.length > 0) {
    evidence = state.solutionRevealed
      ? "Your attempts did not yet show the complete trace of the search."
      : "Your answer gave the middle positions, the boundary changes, the final position and the number inspected.";
  }
  const gap = state.solutionRevealed || state.misconceptions.length > 0;
  return {
    evidence_explanation: evidence,
    solution_explanation: "",
    next_step: gap
      ? "Trace the same search again on paper, writing low, high and mid for every step before you compare."
      : EXTENSION_NEXT_STEP,
  };
}
