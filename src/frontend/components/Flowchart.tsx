// The interactive walkthrough: step or play through the search while the flowchart follows along.
"use client";

import { useEffect, useState } from "react";
import type { FlowStep, WalkFrame } from "@/shared/types";
import { ArrayStrip } from "./ArrayStrip";
import { Eyebrow } from "./Eyebrow";
import { FlowDiagram } from "./FlowDiagram";

const PLAY_DELAY_MS = 2500;
// Position of the "find the middle" box in the flowchart.
const MIDDLE_BOX = 2;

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

  // A new round starts each time the walkthrough reaches the "find the middle" box.
  const rounds = frames.filter((item) => item.box === MIDDLE_BOX).length;
  const round = Math.max(1, frames.slice(0, position + 1).filter((item) => item.box === MIDDLE_BOX).length);

  return (
    <section aria-labelledby="flowchart-title" className="flex flex-col gap-4">
      <Eyebrow>Visual explanation</Eyebrow>
      <h2 id="flowchart-title" className="heading">
        Walk through the search
      </h2>
      <p className="text-base leading-6 text-body">Press Next to move one step at a time. The dark box shows where you are.</p>

      {/* What is happening now comes first: the explanation, the array and the controls. */}
      <div className="flex flex-col gap-3 rounded-3xl border border-hairline bg-white p-4 shadow-soft sm:p-5">
        <p className="label !text-primary-deep">
          Round {round} of {rounds} · Step {position + 1} of {frames.length}
        </p>
        <p aria-live="polite" className="min-h-14 text-lg font-medium leading-7">
          {frame.note}
        </p>
        <ArrayStrip low={frame.low} high={frame.high} mid={frame.mid} />
        <p className="label">L = low · M = mid · H = high</p>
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
      </div>

      <FlowDiagram steps={steps} frame={frame} onPick={jumpToBox} />
    </section>
  );
}
