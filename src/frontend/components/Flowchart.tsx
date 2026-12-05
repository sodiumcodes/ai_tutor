// A flowchart of the Binary Search steps, shown only after a run has ended.
import type { FlowStep } from "@/shared/types";
import { Eyebrow } from "./Eyebrow";

function Arrow() {
  return (
    <span className="py-1 text-center text-primary-deep" aria-hidden="true">
      ↓
    </span>
  );
}

export function Flowchart({ steps }: { steps: FlowStep[] }) {
  return (
    <section aria-labelledby="flowchart-title" className="flex flex-col gap-4">
      <Eyebrow>Visual explanation</Eyebrow>
      <h2 id="flowchart-title" className="heading">
        How Binary Search decides
      </h2>
      <ol className="flex flex-col">
        {steps.map((step, index) => {
          const question = step.kind === "decision";
          return (
            <li key={step.text} className="flex flex-col">
              {index > 0 && <Arrow />}
              {/* Questions have a blue border and a label, so they differ from actions without relying on colour. */}
              <div className={`p-3 text-center ${question ? "border-2 border-primary bg-ground" : "border border-hairline bg-panel"}`}>
                <p className="label">{question ? "◆ Question" : "■ Step"}</p>
                <p className="mt-1 font-mono text-sm">{step.text}</p>
              </div>
              {step.branches && (
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {step.branches.map((branch) => (
                    <li key={branch.answer} className="border border-dashed border-ink/40 p-3 text-center text-sm">
                      <span className="label !text-primary-deep">{branch.answer} → </span>
                      {branch.text}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
