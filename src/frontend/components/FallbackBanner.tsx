// Tells the learner when the rule-based backup was used instead of the AI.
export function FallbackBanner() {
  return (
    <p role="status" className="rounded-2xl border border-ink/30 bg-plate p-4 text-sm leading-5">
      <strong>Fallback mode:</strong> the AI tutor was temporarily unavailable, so some replies in this run come from
      simple built-in rules.
    </p>
  );
}
