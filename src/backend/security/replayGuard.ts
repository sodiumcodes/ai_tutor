// Best-effort protection against re-sending an old token.
// Kept in memory only: it is lost on restart and not shared between server instances.

const latestTurn = new Map<string, number>();
const MAX_RUNS = 5000;

export function isOldState(runId: string, turnCount: number): boolean {
  return turnCount < (latestTurn.get(runId) ?? 0);
}

export function rememberTurn(runId: string, turnCount: number): void {
  // Clear everything if the map grows too large; this is only a safety net.
  if (latestTurn.size >= MAX_RUNS) latestTurn.clear();
  latestTurn.set(runId, turnCount);
}
