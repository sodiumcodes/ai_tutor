// Gemini implementation of the provider. Runs on the server only.
import { GoogleGenAI } from "@google/genai";
import { createKeyRotator, readApiKeys } from "./keyRotation";
import type { LLMProvider } from "./provider";

const DEFAULT_MODEL = "gemini-3.8-flash";

export function createGeminiProvider(): LLMProvider {
  const withKey = createKeyRotator(readApiKeys());
  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;

  return {
    generate({ system, user, schema }) {
      return withKey(async (apiKey, timeoutMs) => {
        const client = new GoogleGenAI({ apiKey });
        const response = await client.models.generateContent({
          model,
          contents: user,
          config: {
            systemInstruction: system,
            temperature: 0.2,
            responseMimeType: "application/json",
            responseJsonSchema: schema,
            abortSignal: AbortSignal.timeout(timeoutMs),
          },
        });
        // An empty reply (for example a safety block) counts as a failure.
        if (!response.text) throw new Error("The model returned no text.");
        return response.text;
      });
    },
  };
}
