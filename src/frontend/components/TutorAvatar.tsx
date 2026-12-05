// The tutor's face at the top of the page. Its expression and caption follow the state of the run.

export type TutorMood = "ready" | "thinking" | "done";

const CAPTIONS: Record<TutorMood, string> = {
  ready: "Ready when you are",
  thinking: "Thinking about your answer…",
  done: "Nice work on this run",
};

const MOUTHS: Record<TutorMood, string> = {
  ready: "M24 41q8 7 16 0",
  thinking: "M26 43h12",
  done: "M22 39q10 13 20 0",
};

export function TutorAvatar({ mood }: { mood: TutorMood }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <svg width="88" height="88" viewBox="0 0 64 64" aria-hidden="true" className={mood === "thinking" ? "animate-pulse" : ""}>
        <circle cx="32" cy="32" r="31" fill="#4E9BE8" />
        <path d="M32 14V8" stroke="#14181D" strokeWidth="2" />
        <circle cx="32" cy="7" r="3" fill="#ffc53d" stroke="#14181D" strokeWidth="1.5" />
        <rect x="13" y="15" width="38" height="36" rx="12" fill="#f4f7fa" stroke="#14181D" strokeWidth="2" />
        <circle cx="24" cy="29" r="3.500" fill="#14181D" />
        <circle cx="40" cy="29" r="3.500" fill="#14181D" />
        <path d={MOUTHS[mood]} stroke="#14181D" strokeWidth="2.500" strokeLinecap="round" fill="none" />
      </svg>
      <p className="font-display text-xl font-light tracking-[-0.5px]">Your Binary Search tutor</p>
      <p className="label">{CAPTIONS[mood]}</p>
    </div>
  );
}
