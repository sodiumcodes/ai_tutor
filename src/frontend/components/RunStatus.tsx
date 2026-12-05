// Shows how many turns and hints have been used.
import { MAX_HINTS, MAX_TURNS } from "@/shared/problem";
import type { RunView } from "@/shared/types";

function Meter({ text, used, total }: { text: string; used: number; total: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="label">{text}</span>
      <span className="flex gap-1" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`h-1.5 w-5 ${i < used ? "bg-primary-deep" : "bg-hairline"}`} />
        ))}
      </span>
    </div>
  );
}

export function RunStatus({ run }: { run: RunView }) {
  const active = run.status === "active";
  // While the run is active, show the turn the learner is on now.
  const turn = active ? Math.min(run.turnCount + 1, MAX_TURNS) : run.turnCount;
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-2 border-b border-hairline pb-3">
      <Meter text={active ? `Turn ${turn} of ${MAX_TURNS}` : `Turns used ${turn} of ${MAX_TURNS}`} used={run.turnCount} total={MAX_TURNS} />
      <Meter text={`Hints used ${run.hintCount} of ${MAX_HINTS}`} used={run.hintCount} total={MAX_HINTS} />
    </div>
  );
}
