// Guards the folder split: frontend code must never import backend code (which holds the answers).
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("frontend and backend separation", () => {
  it("has no backend import in the frontend or the page", () => {
    const files = readdirSync("src/frontend", { recursive: true, encoding: "utf8" })
      .filter((file) => /\.tsx?$/.test(file))
      .map((file) => join("src/frontend", file))
      .concat("src/app/page.tsx", "src/app/layout.tsx");
    for (const file of files) expect(readFileSync(file, "utf8"), file).not.toContain("@/backend");
  });
});
