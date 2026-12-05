// Unit tests for every row of the decision table and for the label rules.
import { describe, expect, it } from "vitest";
import { decide, type Assessment } from "@/backend/flow/engine";
import { createRunState, type RunState } from "@/backend/flow/state";

const wrong: Assessment = { inputType: "attempt", correct: false, needsClarification: false };
const right: Assessment = { inputType: "attempt", correct: true, needsClarification: false };
const vague: Assessment = { inputType: "attempt", correct: false, needsClarification: true };
const offTopic: Assessment = { inputType: "off_topic", correct: false, needsClarification: false };
const showSolution: Assessment = { inputType: "solution_request", correct: false, needsClarification: false };
const help: Assessment = { inputType: "help_request", correct: false, needsClarification: true };

// Plays several turns and returns the final result.
function play(...turns: Assessment[]) {
  let state: RunState = createRunState("test");
  const actions: string[] = [];
  for (const turn of turns) {
    const result = decide(state, turn);
    state = result.state;
    actions.push(result.action);
  }
  return { state, actions };
}

describe("decision table", () => {
  it("correct first answer ends with Demonstrated Understanding", () => {
    const { state, actions } = play(right);
    expect(actions).toEqual(["summary"]);
    expect(state.label).toBe("Demonstrated Understanding");
  });
  it("wrong then correct is Developing", () => {
    expect(play(wrong, right).state.label).toBe("Developing");
  });
  it("wrong three times gives two hints then reveals", () => {
    const { state, actions } = play(wrong, wrong, wrong);
    expect(actions).toEqual(["hint", "hint", "reveal"]);
    expect(state.hintCount).toBe(2);
    expect(state.label).toBe("Getting Started");
  });
  it("show solution reveals immediately and consumes the turn", () => {
    const { state } = play(showSolution);
    expect(state).toMatchObject({ status: "completed", turnCount: 1, label: "Getting Started" });
  });
  it("redirect consumes a turn but is not a hint", () => {
    const { state, actions } = play(offTopic, right);
    expect(actions).toEqual(["redirect", "summary"]);
    expect(state.label).toBe("Demonstrated Understanding");
  });
  it("off-topic on turn 3 reveals the solution", () => {
    expect(play(offTopic, offTopic, offTopic).actions).toEqual(["redirect", "redirect", "reveal"]);
  });
  it("clarification on turn 1 leaves only one hint", () => {
    const { state, actions } = play(vague, wrong, wrong);
    expect(actions).toEqual(["clarify", "hint", "reveal"]);
    expect(state.hintCount).toBe(1);
  });
  it("clarification does not lower the label", () => {
    expect(play(vague, right).state.label).toBe("Demonstrated Understanding");
  });
  it("help on turn 1 gets a hint, not a clarifying question", () => {
    expect(play(help).actions).toEqual(["hint"]);
  });
  it("clarification is not allowed after turn 1", () => {
    expect(play(offTopic, vague).actions).toEqual(["redirect", "hint"]);
  });
  it("accepts no turn after the run ends", () => {
    const { state } = play(right);
    expect(() => decide(state, wrong)).toThrow();
  });
  it("a new run starts clean", () => {
    expect(createRunState("new")).toMatchObject({ turnCount: 0, hintCount: 0, clarificationUsed: false, history: [] });
  });
});
