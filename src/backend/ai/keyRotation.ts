// Rotation: tries each configured API key (across all providers) in turn until one call succeeds.

// Free models can be slow, so each attempt gets 10 seconds and one call gets 20 in total.
const CALL_TIMEOUT_MS = 10000;
const TOTAL_TIMEOUT_MS = 20000;

// Reads a comma separated list from an environment variable.
export function readList(value: string | undefined): string[] {
  return (value ?? "").split(",").map((item) => item.trim()).filter(Boolean);
}

export function createRotator<Item>(items: Item[]) {
  // The last item that worked, so the next call starts there.
  let current = 0;

  return async function rotate<Result>(
    call: (item: Item, timeoutMs: number) => Promise<Result>,
    describe: (item: Item) => string = () => "API key",
  ): Promise<Result> {
    if (items.length === 0) throw new Error("No API key is configured.");
    const deadline = Date.now() + TOTAL_TIMEOUT_MS;
    let lastError: unknown;

    for (let attempt = 0; attempt < items.length; attempt++) {
      const timeLeft = deadline - Date.now();
      if (timeLeft <= 0) break;
      const index = (current + attempt) % items.length;
      try {
        const result = await call(items[index], Math.min(CALL_TIMEOUT_MS, timeLeft));
        current = index;
        return result;
      } catch (error) {
        lastError = error;
        // Describes the entry by name and position only, never by the key itself.
        const reason = error instanceof Error ? error.message.slice(0, 100) : "unknown error";
        console.warn(`${describe(items[index])} (entry ${index + 1}) failed: ${reason}`);
      }
    }
    throw lastError ?? new Error("All API keys failed.");
  };
}
