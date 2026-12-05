// Public practice problem from the Concept Card. Safe to show in the browser (no answers here).

export const PROBLEM = {
  array: [3, 8, 12, 17, 23, 31, 38, 42, 56],
  target: 31,
  task: "Explain how Binary Search locates the target.",
  requirements: [
    "The initial values of low and high.",
    "The mid index and corresponding array element in every iteration.",
    "How low or high changes after each comparison.",
    "The final index at which the target is found.",
    "The number of middle elements inspected.",
  ],
} as const;

// Limits for one run.
export const MAX_TURNS = 3;
export const MAX_HINTS = 2;
export const MAX_MESSAGE_LENGTH = 2000;
