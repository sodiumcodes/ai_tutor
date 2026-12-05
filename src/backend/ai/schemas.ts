// The exact JSON shapes the model must return. Anything else is rejected.
import { z } from "zod";

export const evaluationSchema = z.object({
  input_type: z.enum(["attempt", "help_request", "solution_request", "off_topic", "injection", "empty"]),
  facts: z.object({
    initial_low_high_correct: z.boolean(),
    mid_sequence_correct: z.boolean(),
    updates_correct: z.boolean(),
    final_index_correct: z.boolean(),
    inspected_count_correct: z.boolean(),
  }),
  misconception: z.enum([
    "none", "linear_scan", "sorted_requirement_missing", "wrong_mid_formula", "wrong_low_high_update",
    "one_based_indexing", "wrong_count", "missing_termination_reasoning", "wrong_direction", "other",
  ]),
  needs_clarification: z.boolean(),
  evidence: z.string(),
  clarifying_question_draft: z.string(),
  hint_draft: z.string(),
  redirect_draft: z.string(),
});

export const wrapUpSchema = z.object({
  evidence_explanation: z.string().min(1).max(600),
  solution_explanation: z.string().max(900),
  next_step: z.string().min(1).max(400),
});

export type Evaluation = z.infer<typeof evaluationSchema>;
export type WrapUp = z.infer<typeof wrapUpSchema>;
