// Tests for API key rotation.
import { describe, expect, it, vi } from "vitest";
import { createKeyRotator, readApiKeys } from "@/backend/ai/keyRotation";

vi.spyOn(console, "warn").mockImplementation(() => {});

describe("key rotation", () => {
  it("reads a comma separated list", () => {
    expect(readApiKeys({ GEMINI_API_KEYS: " a, b ,," })).toEqual(["a", "b"]);
    expect(readApiKeys({ GEMINI_API_KEY: "solo" })).toEqual(["solo"]);
  });
  it("moves to the next key on failure and remembers it", async () => {
    const withKey = createKeyRotator(["bad", "good"]);
    const used: string[] = [];
    const call = async (key: string) => {
      used.push(key);
      if (key === "bad") throw new Error("429 quota");
      return "ok";
    };
    expect(await withKey(call)).toBe("ok");
    await withKey(call);
    expect(used).toEqual(["bad", "good", "good"]);
  });
  it("throws when every key fails", async () => {
    const withKey = createKeyRotator(["a", "b"]);
    await expect(withKey(async () => { throw new Error("down"); })).rejects.toThrow("down");
  });
  it("throws when no key is configured", async () => {
    await expect(createKeyRotator([])(async () => "x")).rejects.toThrow();
  });
});
