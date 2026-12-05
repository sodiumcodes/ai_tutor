// The interactive walkthrough as stacking cards: each step adds a card that slides over the earlier ones.
"use client";

import { useEffect, useRef, useState } from "react";
import type { FlowStep, WalkFrame } from "@/shared/types";
import { Eyebrow } from "./Eyebrow";
import { FlowCard } from "./FlowCard";

const PLAY_DELAY_MS = 2500;
// Position of the "find the middle" box in the flowchart.
const MIDDLE_BOX = 2;
// Each card sticks a little lower than the one before, so the edges of the deck stay visible.
const FIRST_TOP = 8;
const TOP_STEP = 8;

type Props = { steps: FlowStep[]; frames: WalkFrame[] };

export function Flowchart({ steps, frames }: Props) {
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const deck = useRef<HTMLOListElement>(null);
  // The page only follows the deck after the learner has used the controls.
  const follow = useRef(false);
  const last = frames.length - 1;

  // While playing, add one card after a short delay and stop at the end.
  useEffect(() => {
    if (!playing) return;
    if (position >= last) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setPosition(position + 1), PLAY_DELAY_MS);
    return () => clearTimeout(timer);
  }, [playing, position, last]);

  // Scrolls the newest card to its sticky place, so it slides over the earlier ones.
  useEffect(() => {
    const list = deck.current;
    const card = list?.lastElementChild as HTMLElement | null;
    if (!follow.current || !list || !card) return;
    // The newest card is always last, so its unstuck place is at the bottom of the list.
    const naturalTop = list.getBoundingClientRect().bottom + window.scrollY - card.offsetHeight;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: naturalTop - FIRST_TOP - position * TOP_STEP, behavior: calm ? "auto" : "smooth" });
  }, [position]);

  // If the learner scrolls while it is playing, pause, so the page is not pulled away from them.
  useEffect(() => {
    if (!playing) return;
    const pause = () => setPlaying(false);
    const events = ["wheel", "touchmove"] as const;
    events.forEach((name) => window.addEventListener(name, pause, { passive: true }));
    return () => events.forEach((name) => window.removeEventListener(name, pause));
  }, [playing]);

  function goTo(next: number) {
    follow.current = true;
    setPlaying(false);
    setPosition(Math.max(0, Math.min(next, last)));
  }

  function togglePlay() {
    follow.current = true;
    if (!playing && position >= last) setPosition(0);
    setPlaying(!playing);
  }

  // A new round starts each time the walkthrough reaches the "find the middle" box.
  const rounds = frames.filter((item) => item.box === MIDDLE_BOX).length;
  const roundAt = (index: number) => Math.max(1, frames.slice(0, index + 1).filter((item) => item.box === MIDDLE_BOX).length);

  return (
    <section aria-labelledby="flowchart-title" className="flex flex-col gap-4">
      <Eyebrow>Visual explanation</Eyebrow>
      <h2 id="flowchart-title" className="heading">
        Walk through the search
      </h2>
      <p className="text-base leading-6 text-body">Press Play or Next to deal one card per step. Scroll to look back through the deck.</p>

      <ol ref={deck} aria-label="Search steps" aria-live="polite" className="flex flex-col gap-4">
        {frames.slice(0, position + 1).map((frame, index) => (
          <li
            key={index}
            // The bottom margin makes every card let go at the same moment, so the deck moves as one.
            style={{ top: FIRST_TOP + index * TOP_STEP, marginBottom: (position - index) * TOP_STEP }}
            className="card-in sticky flex h-[27rem] shrink-0 flex-col gap-3 overflow-hidden rounded-[2rem] border border-hairline bg-ground p-4 shadow-[0_-6px_24px_-6px_rgb(0_0_0/0.12)] sm:h-[23rem] sm:p-5"
          >
            <p className="label !text-primary-deep">
              Round {roundAt(index)} of {rounds} · Step {index + 1} of {frames.length}
            </p>
            <FlowCard steps={steps} frame={frame} current={index === position} />
          </li>
        ))}
      </ol>

      {/* The controls stay at the bottom of the window while the deck grows. */}
      <div className="sticky bottom-2 z-20 grid grid-cols-3 gap-2 rounded-full border border-hairline bg-white/90 p-2 shadow-soft backdrop-blur">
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
