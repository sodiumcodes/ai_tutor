// Browser-side calls to the backend API.
import type { TurnRequest, TurnResponse } from "@/shared/types";

async function post(path: string, body?: TurnRequest): Promise<TurnResponse> {
  let response: Response;
  try {
    response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Could not reach the server. Check your connection and try again.");
  }
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) throw new Error(data?.error ?? "Something went wrong. Please try again.");
  return data as TurnResponse;
}

export const startRun = () => post("/api/run");
export const sendTurn = (request: TurnRequest) => post("/api/turn", request);
