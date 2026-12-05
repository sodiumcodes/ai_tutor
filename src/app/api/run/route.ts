// POST /api/run: starts a new tutoring run.
import { startRun } from "@/backend/services/runService";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const input = await request.json().catch(() => null);
    const { status, body } = startRun(input);
    return Response.json(body, { status });
  } catch (error) {
    console.error("Could not start a run:", error instanceof Error ? error.message : "unknown error");
    return Response.json({ error: "The server is not set up correctly." }, { status: 500 });
  }
}
