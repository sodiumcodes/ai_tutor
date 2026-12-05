// One card of the deck: the active flowchart box, its answers, what happened and the array at that moment.
import type { FlowStep, WalkFrame } from "@/shared/types";
import { ArrayStrip } from "./ArrayStrip";

type Props = { steps: FlowStep[]; frame: WalkFrame; current: boolean };

// The chosen answer gets a tick, so it does not rely on colour alone.
const branchStyle = (taken: boolean) =>
  `rounded-2xl p-3 text-center text-sm leading-5 ${taken ? "border-2 border-ink bg-primary font-medium" : "border border-dashed border-ink/30 bg-white"}`;

export function FlowCard({ steps, frame, current }: Props) {
  const step = steps[frame.box];
  // The last entry of the flowchart is the loop back to the top.
  const loop = frame.box === steps.length - 1;
  const down = step.branches?.find((branch) => branch.next);
  const side = down ? step.branches?.find((branch) => !branch.next) : undefined;
  const shown = side && down ? [down, side] : step.branches;

  return (
    <>
      <div className={`flex items-center gap-3 rounded-2xl p-4 ${current ? "bg-ink text-ground" : "bg-panel"}`}>
        <span className={`flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-medium ${current ? "bg-primary text-ink" : "bg-white text-ink"}`}>
          {loop ? "↺" : frame.box + 1}
        </span>
        <span className="text-base font-medium leading-6">{step.text}</span>
      </div>
      {shown && (
        <ul className="grid grid-cols-2 gap-2">
          {shown.map((branch) => {
            const taken = frame.answer === branch.answer;
            return (
              <li key={branch.answer} className={branchStyle(taken)}>
                <span className="block font-medium">
                  {taken ? "✓ " : ""}
                  {branch.answer} {branch === side ? "→" : "↓"}
                </span>
                {branch.text}
              </li>
            );
          })}
        </ul>
      )}
      <p className="text-base leading-6">{frame.note}</p>
      <div className="mt-auto">
        <ArrayStrip low={frame.low} high={frame.high} mid={frame.mid} />
      </div>
    </>
  );
}
