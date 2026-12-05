// Signs the run state with HMAC so the browser can hold it but cannot edit it.
import { createHmac, timingSafeEqual } from "node:crypto";
import type { RunState } from "@/backend/flow/state";

function getSecret(): string {
  const secret = process.env.SESSION_SECRET;
  // No default secret: a missing value must fail loudly.
  if (!secret || secret.length < 16) throw new Error("SESSION_SECRET is missing or shorter than 16 characters.");
  return secret;
}

function sign(payload: string): string {
  return createHmac("sha256", getSecret()).update(payload).digest("base64url");
}

export function createToken(state: RunState): string {
  const payload = Buffer.from(JSON.stringify(state)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

// Returns the state, or null if the token was changed or is malformed.
export function readToken(token: string): RunState | null {
  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra !== undefined) return null;
  const expected = Buffer.from(sign(payload));
  const received = Buffer.from(signature);
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null;
  return JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as RunState;
}
