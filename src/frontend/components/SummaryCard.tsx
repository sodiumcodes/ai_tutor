// The end-of-run summary: understanding label, evidence, next step and Start New Run.
"use client";

import { useEffect, useRef } from "react";
import type { Label, Summary } from "@/shared/types";
import { ArrowIcon } from "./ArrowIcon";
import { Eyebrow } from "./Eyebrow";

// A different symbol per label, so the level is not shown by colour alone.
const BADGES: Record<Label, { symbol: string; style: string }> = {
  "Demonstrated Understanding": { symbol: "●●●", style: "bg-primary" },
  Developing: { symbol: "●●○", style: "bg-secondary border border-ink/30" },
  "Getting Started": { symbol: "●○○", style: "bg-ground border border-ink/30" },
};

export function SummaryCard({ summary, onNewRun }: { summary: Summary; onNewRun: () => void }) {
  const badge = BADGES[summary.label];
  const title = useRef<HTMLHeadingElement>(null);

  // Moves keyboard and screen reader focus to the result, without jumping past the solution above it.
  useEffect(() => title.current?.focus({ preventScroll: true }), []);

  return (
    <section aria-labelledby="summary-title" className="rise flex -rotate-1 flex-col gap-5 rounded-[2rem] border border-hairline bg-white p-6 shadow-soft">
      <Eyebrow>Run summary</Eyebrow>
      <h2 id="summary-title" ref={title} tabIndex={-1} className="heading">
        {summary.label}
      </h2>
      <p className={`label inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 !text-ink ${badge.style}`}>
        <span aria-hidden="true">{badge.symbol}</span> Understanding level
      </p>
      <div>
        <h3 className="label">Why</h3>
        <p className="mt-1 text-base leading-6">{summary.evidence}</p>
      </div>
      <div>
        <h3 className="label">Next step</h3>
        <p className="mt-1 text-base leading-6">{summary.nextStep}</p>
      </div>
      <p aria-hidden="true" className="flex items-center gap-3 font-script text-2xl text-body">
        <span className="h-px w-8 bg-body" /> your learning note
      </p>
      <button type="button" onClick={onNewRun} className="button button-primary sm:self-start">
        Start New Run <ArrowIcon />
      </button>
    </section>
  );
}
