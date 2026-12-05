// The interactive walkthrough: one step card at a time, replaced by the next one on Play or Next.
"use client";

import { useEffect, useState } from "react";
import type { FlowStep, WalkFrame } from "@/shared/types";
import { Eyebrow } from "./Eyebrow";
import { FlowCard } from "./FlowCard";

const PLAY_DELAY_MS = 2500;
// Position of the "find the middle" box in the flowchart.
const MIDDLE_BOX = 2;

type Props = { steps: FlowStep[]; frames: WalkFrame[] };

export function Flowchart({ steps, frames }: Props) {
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = frames.length - 1;

  // While playing, show the next card after a short delay and stop at the end.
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

  function togglePlay() {
    if (!playing && position >= last) setPosition(0);
    setPlaying(!playing);
  }

  // A new round starts each time the walkthrough reaches the "find the middle" box.
  const rounds = frames.filter((item) => item.box === MIDDLE_BOX).length;
  const round = Math.max(1, frames.slice(0, position + 1).filter((item) => item.box === MIDDLE_BOX).length);

  return (
    <section aria-labelledby="flowchart-title" className="flex flex-col gap-4">
      <Eyebrow>Visual explanation</Eyebrow>
      <h2 id="flowchart-title" className="heading">
        Walk through the search
      </h2>
      <p className="text-base leading-6 text-body">Press Play to watch the steps one after another, or use Back and Next.</p>

      {/* The key changes with each step, so the new card animates in. */}
      <div aria-live="polite">
        <div key={position} className="card-in flex min-h-[27rem] flex-col gap-3 rounded-[2rem] border border-hairline bg-ground p-4 shadow-soft sm:min-h-[23rem] sm:p-5">
          <p className="label !text-primary-deep">
            Round {round} of {rounds} · Step {position + 1} of {frames.length}
          </p>
          <FlowCard steps={steps} frame={frames[position]} current />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button type="button" onClick={() => goTo(position - 1)} disabled={position === 0} className="button button-secondary !px-2">
          ← Back
        </button>
        <button type="button" onClick={togglePlay} className="button button-secondary !px-2">
          {playing ? "Pause" : position >= last ? "Replay" : "Play"}
        </button>
        <button type="button" onClick={() => goTo(position + 1)} disabled={position === last} className="button button-primary !px-2">
          Next →
        </button>
      </div>
    </section>
  );
}
