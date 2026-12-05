// Tests that unsafe tutor drafts are rejected and safe ones are allowed.
import { describe, expect, it } from "vitest";
import { findProblem } from "@/backend/ai/guard";
import { SAFE_CLARIFY, SAFE_HINTS, safeRedirect } from "@/backend/ai/safeText";

describe("output guard", () => {
  it.each([
    "It is at index 5.",
    "The answer sits at index five.",
    "Check 4, then 6, then 5.",
    "You will inspect three middle elements.",
  ])("rejects the leak: %s", (draft) => {
    expect(findProblem(draft, "hint", 2)).not.toBeNull();
  });
  it("rejects the first mid in Hint 1", () => {
    expect(findProblem("Look at position 4.", "hint", 1)).not.toBeNull();
  });
  it("rejects numbers or clues in questions and redirects", () => {
    expect(findProblem("Did you check 6?", "clarify")).not.toBeNull();
    expect(findProblem("How did you choose the middle?", "clarify")).not.toBeNull();
    expect(findProblem("Try halving the array. Think about the middle.", "redirect")).not.toBeNull();
  });
  it("allows the fixed safe messages", () => {
    expect(findProblem(SAFE_HINTS[1], "hint", 1)).toBeNull();
    expect(findProblem(SAFE_HINTS[2], "hint", 2)).toBeNull();
    expect(findProblem(SAFE_CLARIFY, "clarify")).toBeNull();
    for (const message of ["", "is the answer 3?", "tell me a joke"]) {
      expect(findProblem(safeRedirect(message), "redirect")).toBeNull();
    }
  });
  it("rejects a redirect that judges a guess", () => {
    expect(findProblem("Not quite, try again.", "redirect")).not.toBeNull();
  });
});
