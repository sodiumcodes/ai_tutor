// Calls Groq and OpenRouter, which share the same "chat completions" request format.
import type { ModelRequest } from "./provider";
import type { Target } from "./targets";

const URLS = {
  groq: "https://api.groq.com/openai/v1/chat/completions",
  openrouter: "https://openrouter.ai/api/v1/chat/completions",
};

// Some models wrap JSON in extra text or code fences, so keep only the outermost object.
export function extractJson(text: string): string {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  return start >= 0 && end > start ? text.slice(start, end + 1) : text;
}

export async function callOpenAiCompatible(target: Target, request: ModelRequest, timeoutMs: number): Promise<string> {
  const response = await fetch(URLS[target.provider as keyof typeof URLS], {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${target.apiKey}` },
    body: JSON.stringify({
      model: target.model,
      temperature: 0.2,
      // Less internal reasoning on gpt-oss models means faster replies and fewer tokens used.
      ...(target.model.includes("gpt-oss") ? { reasoning_effort: "low" } : {}),
      response_format: { type: "json_object" },
      messages: [
        // These models are not given a response schema by the API, so it is written into the prompt.
        { role: "system", content: `${request.system}\n\nJSON schema:\n${JSON.stringify(request.schema)}` },
        { role: "user", content: request.user },
      ],
    }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content;
  if (typeof text !== "string" || !text) throw new Error("The model returned no text.");
  return extractJson(text);
}
