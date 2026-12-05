// Draws the array for each iteration of the revealed solution, showing how the search range shrinks.
import type { SolutionRow } from "@/shared/types";
import { ArrayStrip } from "./ArrayStrip";

export function SearchTrace({ rows }: { rows: SolutionRow[] }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="label">L = low · M = mid · H = high · struck-through values are ruled out</p>
      {rows.map((row) => (
        <figure key={row.iteration} className="flex flex-col gap-2">
          <figcaption className="text-sm leading-5">
            <span className="label">Iteration {row.iteration}: </span>
            {row.decision}
          </figcaption>
          <ArrayStrip low={row.low} high={row.high} mid={row.mid} />
        </figure>
      ))}
    </div>
  );
}
