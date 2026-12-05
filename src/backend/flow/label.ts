// Computes the understanding label and the reason for it. Decided by code, never by the AI.
import type { Label } from "@/shared/types";

export function computeLabel(solutionRevealed: boolean, hintCount: number): Label {
  if (solutionRevealed) return "Getting Started";
  return hintCount > 0 ? "Developing" : "Demonstrated Understanding";
}

export function labelReason(label: Label, hintCount: number): string {
  if (label === "Getting Started") return "Good effort! This run needed the worked solution, which is a normal part of learning.";
  if (label === "Developing") return `Well done! You reached a correct answer after ${hintCount} hint${hintCount > 1 ? "s" : ""}.`;
  return "Excellent work! You gave a correct answer without needing any hint.";
}
