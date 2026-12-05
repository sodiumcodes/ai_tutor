// Calls Gemini through Google's SDK. Runs on the server only.
import { GoogleGenAI } from "@google/genai";
import type { ModelRequest } from "./provider";
import type { Target } from "./targets";

export async function callGemini(target: Target, request: ModelRequest, timeoutMs: number): Promise<string> {
  const client = new GoogleGenAI({ apiKey: target.apiKey });
  const response = await client.models.generateContent({
    model: target.model,
    contents: request.user,
    config: {
      systemInstruction: request.system,
      temperature: 0.2,
      responseMimeType: "application/json",
      responseJsonSchema: request.schema,
      abortSignal: AbortSignal.timeout(timeoutMs),
    },
  });
  // An empty reply (for example a safety block) counts as a failure.
  if (!response.text) throw new Error("The model returned no text.");
  return response.text;
}
