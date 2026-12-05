// The array as a row of cells, showing the current search range and the low, mid and high markers.
import { PROBLEM } from "@/shared/problem";

type Props = { low: number; high: number; mid: number | null };

export function ArrayStrip({ low, high, mid }: Props) {
  const middle = mid === null ? "" : ` Middle position ${mid} holds ${PROBLEM.array[mid]}.`;
  return (
    <div role="img" aria-label={`Searching positions ${low} to ${high}.${middle}`} className="grid grid-cols-9 gap-px">
      {PROBLEM.array.map((value, index) => {
        const outside = index < low || index > high;
        // Letters under a cell: L for low, M for mid, H for high.
        const markers = [index === low && "L", index === mid && "M", index === high && "H"].filter(Boolean).join(" ");
        return (
          <div key={value} className="text-center font-mono">
            <div
              className={`rounded-lg border py-2 text-sm transition-colors ${index === mid ? "border-ink bg-primary" : outside ? "border-hairline text-body line-through" : "border-ink/40 bg-panel"}`}
            >
              {value}
            </div>
            <div className="label h-4 whitespace-nowrap">{markers}</div>
          </div>
        );
      })}
    </div>
  );
}
