// The flow and safety rules must hold in the other supported languages.
import { describe, expect, it, vi } from "vitest";
import { findProblem } from "@/backend/ai/guard";
import { TRANSLATIONS } from "@/backend/ai/translations";
import { isSolutionRequest } from "@/backend/security/intent";
import { normalizeText } from "@/backend/security/text";
import { handleTurn, startRun } from "@/backend/services/runService";
import type { TurnResponse } from "@/shared/types";
import { failingProvider } from "./helpers";

vi.spyOn(console, "warn").mockImplementation(() => {});

describe("other languages", () => {
  it("reads Hindi and Spanish numbers", () => {
    expect(normalizeText("पाँच, ४ और cinco").match(/\d/g)).toEqual(["5", "4", "5"]);
  });
  it("accepts plain solution requests, but not negated ones", () => {
    expect(isSolutionRequest("मुझे उत्तर दिखाओ")).toBe(true);
    expect(isSolutionRequest("muéstrame la respuesta")).toBe(true);
    expect(isSolutionRequest("मुझे उत्तर मत दिखाओ")).toBe(false);
  });
  it("blocks solution numbers in non-English hints", () => {
    expect(findProblem("उत्तर 5 है", "hint", 2, "hi")).not.toBeNull();
    expect(findProblem("La respuesta es cinco", "hint", 2, "es")).not.toBeNull();
  });
  it.each(["hi", "es"] as const)("allows the fixed %s texts", (language) => {
    const text = TRANSLATIONS[language];
    expect(findProblem(text.hint1, "hint", 1, language)).toBeNull();
    expect(findProblem(text.hint2, "hint", 2, language)).toBeNull();
  });
  it("replies in the chosen language when the AI is down", async () => {
    const { token } = startRun({ language: "es" }).body as TurnResponse;
    const result = await handleTurn({ token, action: "message", message: "mid 2" }, failingProvider);
    expect((result.body as TurnResponse).run.history.at(-1)?.text).toBe(TRANSLATIONS.es.hint1);
  });
});
