// Shows turns as hearts and hints as bulbs. Each one loses its color once used.
import type { ComponentType } from "react";
import { MAX_HINTS, MAX_TURNS } from "@/shared/problem";
import type { RunView } from "@/shared/types";
import { Bulb, Heart } from "./StatusIcons";

type MeterProps = { text: string; used: number; total: number; Icon: ComponentType<{ used: boolean }> };

// The text states the count, so the meaning never depends on color alone.
function Meter({ text, used, total, Icon }: MeterProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex gap-1" aria-hidden="true">
        {/* Icons empty from the right, like lives in a game. */}
        {Array.from({ length: total }, (_, i) => (
          <Icon key={i} used={i >= total - used} />
        ))}
      </span>
      <span className="label">{text}</span>
    </div>
  );
}

export function RunStatus({ run }: { run: RunView }) {
  const active = run.status === "active";
  // While the run is active, show the turn the learner is on now.
  const turn = active ? Math.min(run.turnCount + 1, MAX_TURNS) : run.turnCount;
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-2 border-b border-hairline pb-3">
      <Meter Icon={Heart} text={active ? `Turn ${turn} of ${MAX_TURNS}` : `Turns used ${turn} of ${MAX_TURNS}`} used={run.turnCount} total={MAX_TURNS} />
      <Meter Icon={Bulb} text={`Hints used ${run.hintCount} of ${MAX_HINTS}`} used={run.hintCount} total={MAX_HINTS} />
    </div>
  );
}
