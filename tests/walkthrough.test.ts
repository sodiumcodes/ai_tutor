// The interactive walkthrough must follow the reference solution exactly.
import { describe, expect, it } from "vitest";
import { FLOWCHART } from "@/backend/concept/conceptCard";
import { buildWalkthrough } from "@/backend/concept/walkthrough";

describe("walkthrough", () => {
  const frames = buildWalkthrough();
  it("visits the middle positions 4, 6, 5", () => {
    expect(frames.filter((f) => f.box === 2).map((f) => f.mid)).toEqual([4, 6, 5]);
  });
  it("chooses the right half and then the left half", () => {
    expect(frames.filter((f) => f.box === 4).map((f) => f.answer)).toEqual(["Yes", "No"]);
  });
  it("ends by finding the target and only points at real boxes", () => {
    expect(frames.at(-1)).toMatchObject({ box: 3, answer: "Yes", mid: 5 });
    expect(frames.every((f) => f.box < FLOWCHART.length)).toBe(true);
  });
});
