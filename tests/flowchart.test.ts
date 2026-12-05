// The flowchart is a clue, so it must only be sent once the run has ended.
import { describe, expect, it } from "vitest";
import { CORRECT_ANSWER, PARTIAL_ANSWER, evaluation, mockProvider, play } from "./helpers";

describe("visual explanation", () => {
  it("is not sent while the run is active", async () => {
    expect((await play(mockProvider(evaluation(false)), PARTIAL_ANSWER)).flowchart).toBeUndefined();
  });
  it("is sent after a correct answer", async () => {
    expect((await play(mockProvider(evaluation(true)), CORRECT_ANSWER)).flowchart?.length).toBeGreaterThan(0);
  });
  it("is sent after the solution is revealed", async () => {
    expect((await play(mockProvider(), null)).flowchart?.length).toBeGreaterThan(0);
  });
});
