// Page introduction, followed by the measuring-ruler rule.
import { Eyebrow } from "./Eyebrow";

const TICKS = Array.from({ length: 60 });

export function Hero() {
  return (
    <section className="column pt-8 sm:pt-12">
      <div className="flex flex-col gap-5">
        <Eyebrow>Binary Search practice</Eyebrow>
        <h1 className="font-display text-[36px] font-light leading-10 tracking-[-1.8px] sm:text-[56px] sm:leading-[60px] sm:tracking-[-2.8px]">
          Work it out.{" "}
          <br />
          Don&apos;t just read it.
        </h1>
        <p className="max-w-[770px] text-lg leading-7 text-body">
          Explain your reasoning. The tutor answers with questions and hints, so the understanding is yours.
        </p>
      </div>

      <div className="mt-6 border-b border-hairline pb-2" aria-hidden="true">
        <div className="label flex justify-between opacity-50">
          <span>Low</span>
          <span>High</span>
        </div>
        <div className="mt-1 flex h-7 items-end justify-between overflow-hidden">
          {TICKS.map((_, i) => (
            <span key={i} className={i === 0 ? "h-[26px] w-0.5 bg-primary" : "h-3.5 w-px bg-ink/20"} />
          ))}
        </div>
      </div>
      <div className="halftone h-4" aria-hidden="true" />
    </section>
  );
}
