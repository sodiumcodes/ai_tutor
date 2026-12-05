// POST /api/turn: processes one learner message or a Show Solution click.
import { createGeminiProvider } from "@/backend/ai/gemini";
import { handleTurn } from "@/backend/services/runService";

export const maxDuration = 60;

// Created once so the key rotator remembers which key worked last.
const provider = createGeminiProvider();

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const { status, body: reply } = await handleTurn(body, provider);
    return Response.json(reply, { status });
  } catch (error) {
    // Learner text is deliberately not logged.
    console.error("Turn failed:", error instanceof Error ? error.message : "unknown error");
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
