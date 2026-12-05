// API key rotation: tries each key in turn until one call succeeds.

const KEY_TIMEOUT_MS = 8000;
const TOTAL_TIMEOUT_MS = 20000;

// Reads GEMINI_API_KEYS (comma separated), or the single GEMINI_API_KEY.
export function readApiKeys(env: Record<string, string | undefined> = process.env): string[] {
  const raw = env.GEMINI_API_KEYS || env.GEMINI_API_KEY || "";
  return raw.split(",").map((key) => key.trim()).filter(Boolean);
}

export function createKeyRotator(keys: string[]) {
  // The last key that worked, so the next call starts there.
  let current = 0;

  return async function withKey<T>(call: (key: string, timeoutMs: number) => Promise<T>): Promise<T> {
    if (keys.length === 0) throw new Error("No API key is configured.");
    const deadline = Date.now() + TOTAL_TIMEOUT_MS;
    let lastError: unknown;

    for (let attempt = 0; attempt < keys.length; attempt++) {
      const timeLeft = deadline - Date.now();
      if (timeLeft <= 0) break;
      const index = (current + attempt) % keys.length;
      try {
        const result = await call(keys[index], Math.min(KEY_TIMEOUT_MS, timeLeft));
        current = index;
        return result;
      } catch (error) {
        lastError = error;
        // Log the key's position only, never the key itself.
        console.warn(`API key #${index + 1} failed, trying the next one.`);
      }
    }
    throw lastError ?? new Error("All API keys failed.");
  };
}
