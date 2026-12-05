// Tells the learner when the rule-based backup was used instead of the AI.
export function FallbackBanner() {
  return (
    <p role="status" className="border border-ink bg-plate p-3 text-sm leading-5">
      <strong>Fallback mode:</strong> the AI tutor was temporarily unavailable, so some replies in this run come from
      simple built-in rules.
    </p>
  );
}
