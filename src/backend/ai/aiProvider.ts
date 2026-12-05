// The provider the app uses: rotates through every configured key of every provider.
import { callGemini } from "./gemini";
import { createRotator } from "./keyRotation";
import { callOpenAiCompatible } from "./openaiCompatible";
import type { LLMProvider } from "./provider";
import { readTargets, type Target } from "./targets";

// OpenRouter's free models are often slow, so each try is cut short to leave time for Gemini.
const OPENROUTER_TIMEOUT_MS = 5000;

export function createAiProvider(targets: Target[] = readTargets()): LLMProvider {
  const rotate = createRotator(targets);

  return {
    generate(request) {
      return rotate(
        async (target, timeoutMs) => {
          const call = target.provider === "gemini" ? callGemini : callOpenAiCompatible;
          const limit = target.provider === "openrouter" ? Math.min(timeoutMs, OPENROUTER_TIMEOUT_MS) : timeoutMs;
          const text = await call(target, request, limit);
          // A reply in the wrong shape moves on to the next key or provider.
          if (request.isValid && !request.isValid(text)) throw new Error("The reply did not match the schema.");
          return text;
        },
        (target) => target.provider,
      );
    },
  };
}
