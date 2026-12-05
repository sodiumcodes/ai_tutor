// POST /api/turn: processes one learner message or a Show Solution click.
import { createAiProvider } from "@/backend/ai/aiProvider";
import { handleTurn } from "@/backend/services/runService";

export const maxDuration = 60;

// A real request (signed state plus a short message) is far smaller than this.
const MAX_BODY_LENGTH = 200_000;

const provider = createAiProvider();

// Returns null for anything that is not valid JSON.
function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_LENGTH) return Response.json({ error: "The request was too large." }, { status: 413 });
    const body = parseJson(text);
    const { status, body: reply } = await handleTurn(body, provider);
    return Response.json(reply, { status });
  } catch (error) {
    // Learner text is deliberately not logged.
    console.error("Turn failed:", error instanceof Error ? error.message : "unknown error");
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
