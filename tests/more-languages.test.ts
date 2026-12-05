// Every extra language must have safe fixed texts, readable digits and a plain solution request.
import { describe, expect, it } from "vitest";
import { findProblem } from "@/backend/ai/guard";
import { TRANSLATIONS } from "@/backend/ai/translations";
import { isSolutionRequest } from "@/backend/security/intent";
import { normalizeText } from "@/backend/security/text";
import { LANGUAGE_CODES } from "@/shared/languages";

describe("added languages", () => {
  it.each(LANGUAGE_CODES.filter((code) => code !== "en"))("allows the fixed %s texts", (language) => {
    const text = TRANSLATIONS[language];
    expect(findProblem(text.hint1, "hint", 1, language)).toBeNull();
    expect(findProblem(text.hint2, "hint", 2, language)).toBeNull();
    expect(findProblem(text.clarify, "clarify", 1, language)).toBeNull();
    expect(findProblem(text.redirect, "redirect", 1, language)).toBeNull();
  });
  it("reads Bengali, Tamil and Devanagari digits", () => {
    expect(normalizeText("৫ ௫ ५").match(/\d/g)).toEqual(["5", "5", "5"]);
  });
  it("reads number words", () => {
    const words = "cinq fünf পাঁচ ஐந்து ছয়".normalize("NFKC");
    expect(normalizeText(words).match(/\d/g)).toEqual(["5", "5", "5", "5", "6"]);
  });
  it.each(["montre-moi la réponse", "zeig mir die Lösung", "আমাকে উত্তর দেখান", "எனக்கு பதிலை காட்டுங்கள்"])("reveals on %s", (message) => {
    expect(isSolutionRequest(message.normalize("NFKC"))).toBe(true);
  });
});
