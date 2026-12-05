// The provider the app uses: rotates through every configured key of every provider.
import { callGemini } from "./gemini";
import { createRotator } from "./keyRotation";
import { callOpenAiCompatible } from "./openaiCompatible";
import type { LLMProvider } from "./provider";
import { readTargets, type Target } from "./targets";

export function createAiProvider(targets: Target[] = readTargets()): LLMProvider {
  const rotate = createRotator(targets);

  return {
    generate(request) {
      return rotate(
        async (target, timeoutMs) => {
          const call = target.provider === "gemini" ? callGemini : callOpenAiCompatible;
          const text = await call(target, request, timeoutMs);
          // A reply in the wrong shape moves on to the next key or provider.
          if (request.isValid && !request.isValid(text)) throw new Error("The reply did not match the schema.");
          return text;
        },
        (target) => target.provider,
      );
    },
  };
}
