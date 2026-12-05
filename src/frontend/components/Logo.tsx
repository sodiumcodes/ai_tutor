// Logo lockup: a three-node graph mark beside the wordmark.
export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 5 5 18M12 5l7 13M5 18h14" stroke="#14181D" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        <circle cx="12" cy="5" r="3" fill="#14181D" />
        <circle cx="5" cy="18" r="3" fill="#14181D" />
        <circle cx="19" cy="18" r="3" fill="#4E9BE8" />
      </svg>
      <span className="font-display text-xl font-light tracking-[-0.5px]">Teach, Don&apos;t Tell</span>
    </span>
  );
}
