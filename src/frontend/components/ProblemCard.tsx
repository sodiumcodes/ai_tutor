// The practice problem. It stays pinned on screen for the whole run.
"use client";

import { useEffect, useRef } from "react";
import { PROBLEM } from "@/shared/problem";
import { Eyebrow } from "./Eyebrow";

export function ProblemCard() {
  const details = useRef<HTMLDetailsElement>(null);

  // The task list starts open on wide screens and closed on small ones, to leave room for the chat.
  useEffect(() => {
    if (details.current) details.current.open = window.matchMedia("(min-width: 1024px)").matches;
  }, []);

  return (
    <section aria-labelledby="problem-title" className="rounded-[2rem] bg-panel p-5 shadow-soft sm:p-6">
      <Eyebrow>Practice problem</Eyebrow>
      <h2 id="problem-title" className="mt-2 font-display text-xl font-medium leading-6 tracking-[-0.025em]">
        {PROBLEM.task}
      </h2>

      <p className="label mt-3">Sorted array</p>
      <ol className="mt-1 grid grid-cols-9 gap-1" aria-label={`Array: ${PROBLEM.array.join(", ")}`}>
        {PROBLEM.array.map((value) => (
          <li key={value} className="rounded-lg bg-ground py-2 text-center font-mono text-sm">
            {value}
          </li>
        ))}
      </ol>
      <p className="mt-3 flex items-center gap-3">
        <span className="label">Target</span>
        <span className="rounded-full bg-ink px-4 py-1 font-mono text-sm text-ground">{PROBLEM.target}</span>
      </p>

      <details ref={details} className="mt-3 border-t border-ink/10 pt-3">
        <summary className="label cursor-pointer">Your answer should include</summary>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-5 text-body">
          {PROBLEM.requirements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </details>
    </section>
  );
}
