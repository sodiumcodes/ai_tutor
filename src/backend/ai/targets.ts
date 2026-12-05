// Builds the list of AI targets (provider + model + key) from the environment variables.
import { readList } from "./keyRotation";

export type ProviderName = "groq" | "openrouter" | "gemini";

export type Target = { provider: ProviderName; model: string; apiKey: string };

type Env = Record<string, string | undefined>;

const DEFAULT_ORDER = "groq,openrouter,gemini";

const SETTINGS: Record<ProviderName, { keys: string; model: string; defaultModel: string }> = {
  groq: { keys: "GROQ_API_KEYS", model: "GROQ_MODEL", defaultModel: "openai/gpt-oss-120b" },
  openrouter: { keys: "OPENROUTER_API_KEYS", model: "OPENROUTER_MODEL", defaultModel: "openrouter/free" },
  gemini: { keys: "GEMINI_API_KEYS", model: "GEMINI_MODEL", defaultModel: "gemini-3.5-flash-lite" },
};

// OpenRouter also sells paid models. Only free ones are allowed in this project.
function isFreeOpenRouterModel(model: string): boolean {
  return model === "openrouter/free" || model.endsWith(":free");
}

// Providers are listed in AI_PROVIDERS order. A provider with no key is skipped.
export function readTargets(env: Env = process.env): Target[] {
  const order = readList(env.AI_PROVIDERS || DEFAULT_ORDER);

  return order.flatMap((name) => {
    if (!(name in SETTINGS)) return [];
    const provider = name as ProviderName;
    const settings = SETTINGS[provider];
    const model = env[settings.model] || settings.defaultModel;
    if (provider === "openrouter" && !isFreeOpenRouterModel(model)) {
      console.warn("OPENROUTER_MODEL is not a free model, so OpenRouter is skipped.");
      return [];
    }
    return readList(env[settings.keys]).map((apiKey) => ({ provider, model, apiKey }));
  });
}
