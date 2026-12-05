// Tests for API key rotation.
import { describe, expect, it, vi } from "vitest";
import { createRotator, readList } from "@/backend/ai/keyRotation";

vi.spyOn(console, "warn").mockImplementation(() => {});

describe("key rotation", () => {
  it("reads a comma separated list", () => {
    expect(readList(" a, b ,,")).toEqual(["a", "b"]);
    expect(readList(undefined)).toEqual([]);
  });
  it("moves to the next key on failure and starts from the first key again next time", async () => {
    const rotate = createRotator(["bad", "good"]);
    const used: string[] = [];
    const call = async (key: string) => {
      used.push(key);
      if (key === "bad") throw new Error("429 quota");
      return "ok";
    };
    expect(await rotate(call)).toBe("ok");
    await rotate(call);
    expect(used).toEqual(["bad", "good", "bad", "good"]);
  });
  it("throws when every key fails", async () => {
    const rotate = createRotator(["a", "b"]);
    await expect(rotate(async () => { throw new Error("down"); })).rejects.toThrow("down");
  });
  it("throws when no key is configured", async () => {
    await expect(createRotator<string>([])(async () => "x")).rejects.toThrow();
  });
});
