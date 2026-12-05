// The tutor at the top of the page: a teacher with glasses, a graduation cap and a pointer.
// They move for a few seconds when the page opens and then stay still.

export type TutorMood = "ready" | "thinking" | "done";

const CAPTIONS: Record<TutorMood, string> = {
  ready: "Your tutor is ready when you are",
  thinking: "Thinking about your answer…",
  done: "Nice work on this run",
};

const MOUTHS: Record<TutorMood, string> = {
  ready: "M52 68q8 7 16 0",
  thinking: "M54 70h12",
  done: "M50 66q10 13 20 0",
};

function Portrait({ mood }: { mood: TutorMood }) {
  return (
    <svg width="132" height="132" viewBox="0 0 120 120" aria-hidden="true" className="tutor-bob">
      <circle cx="60" cy="60" r="58" fill="#efedf4" />
      {/* Cardigan, shirt and tie */}
      <path d="M24 108c2-20 16-28 36-28s34 8 36 28c-10 7-22 10-36 10s-26-3-36-10Z" fill="#ffb7b2" />
      <path d="m49 82 11 16 11-16Z" fill="#fff" />
      <path d="m60 86-4 5 4 17 4-17Z" fill="#292524" />
      {/* Hair, ears and face */}
      <path d="M32 62c-4-26 8-38 28-38s32 12 28 38Z" fill="#5b4636" />
      <circle cx="34" cy="57" r="5" fill="#f2c7a5" />
      <circle cx="86" cy="57" r="5" fill="#f2c7a5" />
      <ellipse cx="60" cy="57" rx="25" ry="27" fill="#f8d3b4" />
      <path d="M35 48c10 1 22-4 28-12 4 7 12 11 22 12-2-14-11-21-25-21s-23 7-25 21Z" fill="#5b4636" />
      {/* Glasses and eyes */}
      <g fill="none" stroke="#292524" strokeWidth="2">
        <circle cx="49" cy="55" r="8.5" />
        <circle cx="71" cy="55" r="8.5" />
        <path d="M57.5 54h5" />
      </g>
      <g className="tutor-blink" fill="#292524">
        <circle cx="49" cy="55" r="2.5" />
        <circle cx="71" cy="55" r="2.5" />
      </g>
      <path d={MOUTHS[mood]} stroke="#292524" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Graduation cap */}
      <path d="M60 9 94 22 60 35 26 22Z" fill="#292524" />
      <path d="M42 29v8c10-6 26-6 36 0v-8L60 36Z" fill="#292524" />
      <path d="M88 24v15" stroke="#ff8a84" strokeWidth="2" />
      <circle cx="88" cy="41" r="3" fill="#ff8a84" />
      {/* Arm holding a pointer */}
      <g className="tutor-wave">
        <path d="M105 52 94 84" stroke="#8a6a4f" strokeWidth="3" strokeLinecap="round" />
        <path d="M84 100q10-3 12-17" stroke="#ffb7b2" strokeWidth="11" strokeLinecap="round" fill="none" />
        <circle cx="96" cy="80" r="6" fill="#f8d3b4" />
      </g>
    </svg>
  );
}

export function TutorAvatar({ mood }: { mood: TutorMood }) {
  return (
    <div className="rise flex flex-col items-center gap-3 py-4 text-center">
      <Portrait mood={mood} />
      <h1 className="max-w-[640px] text-[32px] font-medium leading-tight tracking-[-0.025em] sm:text-5xl">
        Learn Binary Search by <span className="px-1.5 font-script text-[1.35em] font-normal text-primary-deep">thinking</span> it through
      </h1>
      <p className="label">{CAPTIONS[mood]}</p>
    </div>
  );
}
