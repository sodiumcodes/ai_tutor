// An interactive flowchart: step or play through the search and watch the active box and the array change.
"use client";

import { useEffect, useState } from "react";
import type { FlowStep, WalkFrame } from "@/shared/types";
import { ArrayStrip } from "./ArrayStrip";
import { Eyebrow } from "./Eyebrow";

const PLAY_DELAY_MS = 1800;

type Props = { steps: FlowStep[]; frames: WalkFrame[] };

export function Flowchart({ steps, frames }: Props) {
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const frame = frames[position];
  const last = frames.length - 1;

  // While playing, move one frame forward after a short delay and stop at the end.
  useEffect(() => {
    if (!playing) return;
    if (position >= last) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setPosition(position + 1), PLAY_DELAY_MS);
    return () => clearTimeout(timer);
  }, [playing, position, last]);

  function goTo(next: number) {
    setPlaying(false);
    setPosition(Math.max(0, Math.min(next, last)));
  }

  // Clicking a box jumps to its next visit, going back to the first one after the last.
  function jumpToBox(box: number) {
    const later = frames.findIndex((item, i) => i > position && item.box === box);
    goTo(later >= 0 ? later : frames.findIndex((item) => item.box === box));
  }

  function togglePlay() {
    if (!playing && position >= last) setPosition(0);
    setPlaying(!playing);
  }

  return (
    <section aria-labelledby="flowchart-title" className="flex flex-col gap-4">
      <Eyebrow>Visual explanation</Eyebrow>
      <h2 id="flowchart-title" className="heading">
        Walk through the search
      </h2>
      <p className="text-base leading-6 text-body">Press Play, step through it yourself, or select any box to jump to it.</p>

      <ol className="flex flex-col">
        {steps.map((step, index) => {
          const active = frame.box === index;
          const question = step.kind === "decision";
          return (
            <li key={step.text} className="flex flex-col">
              {index > 0 && (
                <span className="py-0.5 text-center text-primary-deep" aria-hidden="true">
                  ↓
                </span>
              )}
              {/* The active box is filled dark and says "You are here", so it does not rely on colour alone. */}
              <button
                type="button"
                onClick={() => jumpToBox(index)}
                aria-current={active ? "step" : undefined}
                className={`w-full cursor-pointer rounded-2xl p-3 text-center transition-colors ${active ? "border-2 border-ink bg-ink text-ground" : question ? "border-2 border-primary bg-ground hover:bg-panel" : "border border-hairline bg-panel hover:bg-hairline"}`}
              >
                <span className={`label block ${active ? "!text-ground" : ""}`}>
                  {question ? "◆ Question" : "■ Step"}
                  {active ? " · You are here" : ""}
                </span>
                <span className="mt-1 block font-mono text-sm">{step.text}</span>
              </button>
              {step.branches && (
                <ul className="mt-1 grid grid-cols-2 gap-2">
                  {step.branches.map((branch) => {
                    const taken = active && frame.answer === branch.answer;
                    return (
                      <li key={branch.answer} className={`rounded-2xl p-2 text-center text-sm leading-5 ${taken ? "border-2 border-ink bg-primary" : "border border-dashed border-ink/40"}`}>
                        <span className="label !text-ink">{taken ? "✓ " : ""}{branch.answer} → </span>
                        {branch.text}
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ol>

      {/* The array and controls stay at the bottom of the window while the chart scrolls. */}
      <div className="flex flex-col gap-3 rounded-3xl border border-hairline bg-ground p-4 shadow-soft [@media(min-height:640px)]:sticky [@media(min-height:640px)]:bottom-0">
        <ArrayStrip low={frame.low} high={frame.high} mid={frame.mid} />
        <p aria-live="polite" className="min-h-12 text-sm leading-5 sm:text-base sm:leading-6">
          <span className="label">Step {position + 1} of {frames.length}: </span>
          {frame.note}
        </p>
        <input
          type="range"
          min={0}
          max={last}
          value={position}
          onChange={(event) => goTo(Number(event.target.value))}
          aria-label="Walkthrough step"
          className="w-full accent-primary-deep"
        />
        <div className="grid grid-cols-3 gap-2">
          <button type="button" onClick={() => goTo(position - 1)} disabled={position === 0} className="button button-secondary !px-2">
            ← Back
          </button>
          <button type="button" onClick={togglePlay} className="button button-primary !px-2">
            {playing ? "Pause" : position >= last ? "Replay" : "Play"}
          </button>
          <button type="button" onClick={() => goTo(position + 1)} disabled={position === last} className="button button-secondary !px-2">
            Next →
          </button>
        </div>
      </div>
    </section>
  );
}
