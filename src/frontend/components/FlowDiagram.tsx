// Draws the flowchart: numbered boxes going down, "stop" answers off to the side and the two halves side by side.
import type { FlowStep, WalkFrame } from "@/shared/types";

type Props = { steps: FlowStep[]; frame: WalkFrame; onPick: (box: number) => void };

// A highlighted branch also gets a tick, so it does not rely on colour alone.
const branchStyle = (taken: boolean) =>
  `rounded-2xl p-3 text-center text-sm leading-5 ${taken ? "border-2 border-ink bg-primary font-medium" : "border border-dashed border-ink/30 bg-white"}`;

// Under a single box the arrow sits below that box, not below the side answers.
function Arrow({ text, centered }: { text?: string; centered?: boolean }) {
  return (
    <p className={`py-1 text-center text-sm font-medium text-body ${centered ? "" : "pr-[9.5rem] sm:pr-[12.5rem]"}`}>
      <span aria-hidden="true">↓</span> {text}
    </p>
  );
}

export function FlowDiagram({ steps, frame, onPick }: Props) {
  // The last entry is the loop back to the top, drawn differently from the numbered boxes.
  const boxes = steps.slice(0, -1);
  const loopBox = steps.length - 1;

  return (
    <ol className="flex flex-col" aria-label="Binary Search flowchart">
      {boxes.map((step, index) => {
        const active = frame.box === index;
        const down = step.branches?.find((branch) => branch.next);
        const side = down ? step.branches?.find((branch) => !branch.next) : undefined;
        const split = step.branches && !down ? step.branches : undefined;
        const taken = (answer: string) => active && frame.answer === answer;

        return (
          <li key={step.text} className="flex flex-col">
            {/* Decisions leave room on the right for the answer that stops the search. */}
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,9rem)] items-stretch gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,12rem)]">
              <button
                type="button"
                onClick={() => onPick(index)}
                aria-current={active ? "step" : undefined}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl p-4 text-left transition-colors ${split ? "col-span-2" : ""} ${active ? "bg-ink text-ground" : step.kind === "decision" ? "border-2 border-primary bg-white" : "bg-panel"}`}
              >
                <span className={`flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-medium ${active ? "bg-primary text-ink" : "bg-white text-ink ring-1 ring-ink/20"}`}>
                  {index + 1}
                </span>
                <span className="text-base leading-6">
                  {step.text}
                  {active && <span className="block text-sm text-primary">You are here</span>}
                </span>
              </button>
              {side && (
                <p className={`flex flex-col justify-center ${branchStyle(taken(side.answer))}`}>
                  <span className="font-medium">{taken(side.answer) ? "✓ " : ""}{side.answer} →</span>
                  {side.text}
                </p>
              )}
            </div>

            {split ? (
              <>
                <ul className="mt-2 grid grid-cols-2 gap-2">
                  {split.map((branch) => (
                    <li key={branch.answer} className={branchStyle(taken(branch.answer))}>
                      <span className="block font-medium">{taken(branch.answer) ? "✓ " : ""}{branch.answer} ↓</span>
                      {branch.text}
                    </li>
                  ))}
                </ul>
                <Arrow centered />
              </>
            ) : (
              <Arrow text={down ? `${down.answer}: ${down.text.toLowerCase()}` : undefined} />
            )}
          </li>
        );
      })}
      <li>
        <button
          type="button"
          onClick={() => onPick(loopBox)}
          aria-current={frame.box === loopBox ? "step" : undefined}
          className={`w-full cursor-pointer rounded-full p-3 text-center text-sm font-medium ${frame.box === loopBox ? "bg-ink text-ground" : "border border-dashed border-ink/40 bg-white"}`}
        >
          <span aria-hidden="true">↺ </span>
          Go back up to box 2 and repeat
          {frame.box === loopBox ? " · You are here" : ""}
        </button>
      </li>
    </ol>
  );
}
