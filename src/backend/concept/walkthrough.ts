// Turns the reference solution into small frames, so the flowchart can be stepped through.
import type { WalkFrame } from "@/shared/types";
import { REFERENCE_ROWS } from "./conceptCard";

// Positions of the boxes in FLOWCHART.
const BOX = { start: 0, inRange: 1, middle: 2, isTarget: 3, isSmaller: 4, repeat: 5 };

export function buildWalkthrough(): WalkFrame[] {
  const first = REFERENCE_ROWS[0];
  const frames: WalkFrame[] = [
    { box: BOX.start, low: first.low, high: first.high, mid: null, note: `Start with low = ${first.low} and high = ${first.high}.` },
  ];

  REFERENCE_ROWS.forEach((row, i) => {
    const { low, high, mid, value } = row;
    const next = REFERENCE_ROWS[i + 1];
    const add = (box: number, note: string, answer?: string, shownMid: number | null = mid) =>
      frames.push({ box, note, answer, low, high, mid: shownMid });

    add(BOX.inRange, `${low} <= ${high}, so keep searching.`, "Yes", null);
    add(BOX.middle, `mid = floor((${low} + ${high}) / 2) = ${mid}. The value there is ${value}.`);
    if (!next) {
      add(BOX.isTarget, `${value} is the target. Found at index ${mid}.`, "Yes");
      return;
    }
    add(BOX.isTarget, `${value} is not the target.`, "No");
    // If low moves up next, the middle value was too small.
    const smaller = next.low > low;
    add(BOX.isSmaller, smaller ? `${value} is smaller than the target, so search the right half.` : `${value} is bigger than the target, so search the left half.`, smaller ? "Yes" : "No");
    frames.push({ box: BOX.repeat, low: next.low, high: next.high, mid: null, note: `Now low = ${next.low} and high = ${next.high}. Check the range again.` });
  });
  return frames;
}
