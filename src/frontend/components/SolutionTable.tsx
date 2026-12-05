// The worked solution, shown only after the server reveals it.
import type { Solution } from "@/shared/types";
import { Eyebrow } from "./Eyebrow";
import { SearchTrace } from "./SearchTrace";

const HEADINGS = ["#", "Low", "High", "Mid", "A[Mid]", "Decision"];
// Tighter cell padding on phones so the whole table fits.
const CELL = "px-1.5 py-3 sm:px-3";

export function SolutionTable({ solution }: { solution: Solution }) {
  return (
    <section aria-labelledby="solution-title" className="flex flex-col gap-4">
      <Eyebrow>Reference solution</Eyebrow>
      <h2 id="solution-title" className="heading">
        The worked search
      </h2>
      {/* The table scrolls sideways on narrow screens; it is focusable so keyboards can scroll it. */}
      <div className="overflow-x-auto rounded-2xl border border-hairline bg-white shadow-soft" tabIndex={0} role="region" aria-label="Solution table">
        <table className="w-full border-collapse text-left text-[13px] sm:text-sm">
          <thead className="bg-panel">
            <tr>
              {HEADINGS.map((heading) => (
                <th key={heading} scope="col" className={`label ${CELL}`}>
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="font-mono">
            {solution.rows.map((row) => (
              <tr key={row.iteration} className="border-t border-hairline">
                {[row.iteration, row.low, row.high, row.mid, row.value].map((cell, i) => (
                  <td key={i} className={CELL}>
                    {cell}
                  </td>
                ))}
                <td className={`${CELL} font-sans`}>{row.decision}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="label">
        Found at index {solution.finalIndex} · Middle elements inspected: {solution.inspectedCount}
      </p>
      <p className="max-w-[720px] text-base leading-6 text-body">{solution.explanation}</p>
      <SearchTrace rows={solution.rows} />
    </section>
  );
}
