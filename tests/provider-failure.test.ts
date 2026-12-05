// Tests that AI failures switch to the labelled fallback while the flow rules still apply.
import { describe, expect, it, vi } from "vitest";
import type { LLMProvider } from "@/backend/ai/provider";
import { CORRECT_ANSWER, PARTIAL_ANSWER, failingProvider, play } from "./helpers";

vi.spyOn(console, "warn").mockImplementation(() => {});

const reply = (text: string): LLMProvider => ({ generate: async () => text });

describe("provider failures", () => {
  it.each([
    ["quota error", failingProvider],
    ["malformed JSON", reply("{oops")],
    ["wrong shape", reply('{"input_type":"attempt"}')],
  ])("%s uses the fallback", async (_name, provider) => {
    const result = await play(provider, PARTIAL_ANSWER);
    expect(result.fallback).toBe(true);
    expect(result.run.hintCount).toBe(1);
  });
  it("accepts the fully correct sample answer in fallback mode", async () => {
    const result = await play(failingProvider, CORRECT_ANSWER);
    expect(result.summary?.label).toBe("Demonstrated Understanding");
  });
  it("rejects a negated answer in fallback mode", async () => {
    const result = await play(failingProvider, CORRECT_ANSWER + " But the mids are not 4, 6, 5.");
    expect(result.run.status).toBe("active");
  });
  it("still reveals the solution when the AI is down", async () => {
    const result = await play(failingProvider, null);
    expect(result.solution?.rows).toHaveLength(3);
    expect(result.summary?.label).toBe("Getting Started");
  });
});
