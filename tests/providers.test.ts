// Tests for choosing providers and switching between them, with the network replaced by a fake.
import { afterEach, describe, expect, it, vi } from "vitest";
import { createAiProvider } from "@/backend/ai/aiProvider";
import { extractJson } from "@/backend/ai/openaiCompatible";
import { readTargets } from "@/backend/ai/targets";

vi.spyOn(console, "warn").mockImplementation(() => {});
afterEach(() => vi.unstubAllGlobals());

const request = { system: "Reply in JSON.", user: "hi", schema: {} };
const reply = (content: string) => Response.json({ choices: [{ message: { content } }] });
const targets = readTargets({ GROQ_API_KEYS: "g1", OPENROUTER_API_KEYS: "o1" });

describe("provider selection", () => {
  it("lists one entry per key in the chosen order, skipping providers without keys", () => {
    const list = readTargets({ AI_PROVIDERS: "openrouter,groq", GROQ_API_KEYS: "a,b", OPENROUTER_API_KEYS: "c" });
    expect(list.map((t) => `${t.provider}:${t.apiKey}`)).toEqual(["openrouter:c", "groq:a", "groq:b"]);
  });
  it("refuses a paid OpenRouter model", () => {
    expect(readTargets({ OPENROUTER_API_KEYS: "c", OPENROUTER_MODEL: "openai/gpt-5" })).toEqual([]);
  });
  it("extracts JSON from a fenced reply", () => {
    expect(extractJson('```json\n{"a":1}\n```')).toBe('{"a":1}');
  });
});

describe("switching providers", () => {
  it("moves from Groq to OpenRouter on a quota error", async () => {
    const urls: string[] = [];
    vi.stubGlobal("fetch", async (url: string) => {
      urls.push(url);
      return url.includes("groq") ? new Response("", { status: 429 }) : reply('{"ok":true}');
    });
    expect(await createAiProvider(targets).generate(request)).toBe('{"ok":true}');
    expect(urls).toHaveLength(2);
  });
  it("moves on when a reply has the wrong shape", async () => {
    vi.stubGlobal("fetch", async (url: string) => reply(url.includes("groq") ? "nonsense" : '{"ok":true}'));
    const result = await createAiProvider(targets).generate({ ...request, isValid: (text) => text.startsWith("{") });
    expect(result).toBe('{"ok":true}');
  });
});
