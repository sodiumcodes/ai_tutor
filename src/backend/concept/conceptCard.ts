// The Concept Card: the only source of tutoring content. Server-side only, because it holds the answers.
import type { FlowStep, SolutionRow } from "@/shared/types";

export const LEARNING_OBJECTIVE =
  "The learner can explain how Binary Search works on a sorted array, trace the changes to its search boundaries, and identify the position of a target element.";

export const LEARNING_NOTES = [
  "Binary Search finds an element in a sorted collection by repeatedly halving the search range.",
  "The array is sorted in ascending order. low = 0, high = n-1.",
  "mid = floor((low + high) / 2).",
  "If arr[mid] equals the target, it is found.",
  "If arr[mid] < target, set low = mid + 1 (search the right half).",
  "If arr[mid] > target, set high = mid - 1 (search the left half).",
  "Repeat while low <= high. If low > high, the target is not present.",
  "Indexing is zero-based. Each iteration eliminates about half of the remaining range.",
  "Time complexity O(log n). Iterative auxiliary space O(1). All elements are distinct.",
];

export const CHECKPOINTS = [
  "why sorted input is needed",
  "how mid is calculated",
  "why half of the range can be discarded",
  "how low and high are updated",
  "why the algorithm terminates (found, or low > high)",
];

export const HINT_LEVELS = {
  1: "Guide the learner to calculate the first middle index and compare its value with the target. Do not give the value of the first mid.",
  2: "Help the learner narrow the remaining range from the first comparison, without revealing later iterations or the final answer. Be more informative than Hint 1 and target the learner's specific gap.",
} as const;

export const REFERENCE_ROWS: SolutionRow[] = [
  { iteration: 1, low: 0, high: 8, mid: 4, value: 23, decision: "31 is greater. Set low = 5" },
  { iteration: 2, low: 5, high: 8, mid: 6, value: 38, decision: "31 is smaller. Set high = 5" },
  { iteration: 3, low: 5, high: 5, mid: 5, value: 31, decision: "Target found" },
];

export const FINAL_INDEX = 5;
export const INSPECTED_COUNT = 3;

export const REFERENCE_EXPLANATION =
  "Start with low = 0 and high = 8. Check the middle element, discard the half that cannot contain 31, and repeat. The target is found at index 5 after inspecting 3 middle elements.";

// The learning notes drawn as a flowchart. It is a clue, so it is only sent after the run ends.
export const FLOWCHART: FlowStep[] = [
  { kind: "action", text: "Set low = 0 and high = n - 1" },
  { kind: "decision", text: "Is low <= high?", branches: [{ answer: "No", text: "Stop: the target is not present" }, { answer: "Yes", text: "Keep searching", next: true }] },
  { kind: "action", text: "mid = floor((low + high) / 2)" },
  { kind: "decision", text: "Is arr[mid] equal to the target?", branches: [{ answer: "Yes", text: "Stop: found at mid" }, { answer: "No", text: "Pick a half", next: true }] },
  { kind: "decision", text: "Is arr[mid] smaller than the target?", branches: [{ answer: "Yes", text: "low = mid + 1 (right half)" }, { answer: "No", text: "high = mid - 1 (left half)" }] },
  { kind: "action", text: "Go back to: Is low <= high?" },
];

export const EXTENSION_NEXT_STEP =
  "Trace a search where the target is absent, for example [1, 4, 7, 10, 13] with target 6, and explain when the search stops.";
