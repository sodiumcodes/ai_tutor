// Rotation: tries the API keys in their configured order until one call succeeds.

// Free models can be slow, so each attempt gets 10 seconds and one call gets 25 in total.
const CALL_TIMEOUT_MS = 10000;
const TOTAL_TIMEOUT_MS = 25000;

// Reads a comma separated list from an environment variable.
export function readList(value: string | undefined): string[] {
  return (value ?? "").split(",").map((item) => item.trim()).filter(Boolean);
}

export function createRotator<Item>(items: Item[]) {
  return async function rotate<Result>(
    call: (item: Item, timeoutMs: number) => Promise<Result>,
    describe: (item: Item) => string = () => "API key",
  ): Promise<Result> {
    if (items.length === 0) throw new Error("No API key is configured.");
    const deadline = Date.now() + TOTAL_TIMEOUT_MS;
    let lastError: unknown;

    // Every call starts from the first item, so the preferred provider is always tried first.
    for (const [index, item] of items.entries()) {
      const timeLeft = deadline - Date.now();
      if (timeLeft <= 0) break;
      try {
        return await call(item, Math.min(CALL_TIMEOUT_MS, timeLeft));
      } catch (error) {
        lastError = error;
        // Describes the entry by name and position only, never by the key itself.
        const reason = error instanceof Error ? error.message.slice(0, 100) : "unknown error";
        console.warn(`${describe(item)} (entry ${index + 1}) failed: ${reason}`);
      }
    }
    throw lastError ?? new Error("All API keys failed.");
  };
}
