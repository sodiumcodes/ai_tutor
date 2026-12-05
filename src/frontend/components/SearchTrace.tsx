// Draws the array for each iteration of the revealed solution, showing how the search range shrinks.
import { PROBLEM } from "@/shared/problem";
import type { SolutionRow } from "@/shared/types";

// Letters under a cell: L for low, M for mid, H for high.
function markers(row: SolutionRow, index: number): string {
  return [index === row.low && "L", index === row.mid && "M", index === row.high && "H"].filter(Boolean).join(" ");
}

export function SearchTrace({ rows }: { rows: SolutionRow[] }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="label">L = low · M = mid · H = high · struck-through values are ruled out</p>
      {rows.map((row) => (
        <figure key={row.iteration}>
          <figcaption className="text-sm leading-5">
            <span className="label">Iteration {row.iteration}: </span>
            {row.decision}
          </figcaption>
          <div
            role="img"
            aria-label={`Searching positions ${row.low} to ${row.high}. Middle position ${row.mid} holds ${row.value}.`}
            className="mt-2 grid grid-cols-9 gap-px"
          >
            {PROBLEM.array.map((value, index) => {
              const outside = index < row.low || index > row.high;
              const middle = index === row.mid;
              return (
                <div key={value} className="text-center font-mono">
                  <div
                    className={`border py-2 text-sm ${middle ? "border-ink bg-primary" : outside ? "border-hairline text-body line-through" : "border-ink/40 bg-panel"}`}
                  >
                    {value}
                  </div>
                  <div className="label h-4">{markers(row, index)}</div>
                </div>
              );
            })}
          </div>
        </figure>
      ))}
    </div>
  );
}
