<!-- Project overview, setup and design notes. -->
# Teach, Don't Tell

An AI tutor for one Binary Search practice problem. It guides the learner with questions and progressive hints instead of handing over the answer.

**Status:** the web interface and backend are built and run locally. Not yet deployed.

## Stack
Next.js (App Router), TypeScript, Tailwind CSS, zod, Groq and OpenRouter (free tiers), Gemini through `@google/genai`, Vitest.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in.
3. `npm run dev`

| Variable | Meaning |
|---|---|
| `AI_PROVIDERS` | Order to try (default `groq,openrouter,gemini`) |
| `GROQ_API_KEYS`, `GROQ_MODEL` | Groq keys and model (default `openai/gpt-oss-120b`) |
| `OPENROUTER_API_KEYS`, `OPENROUTER_MODEL` | OpenRouter keys and a free model (default `openrouter/free`) |
| `GEMINI_API_KEYS`, `GEMINI_MODEL` | Gemini keys and model (default `gemini-3.5-flash-lite`) |
| `SESSION_SECRET` | Random string, at least 16 characters |

At least one provider needs a key. Key variables accept a comma separated list.

`node scripts/eval-live.mjs <url>` runs the scenarios against a running app with real providers.

`node scripts/attack-live.mjs <url>` runs adversarial and edge cases against a running app.

`npm test` runs the tests offline with a mock AI. `npm run build` builds the app.

## Structure
```
src/app/       page, layout, styles and thin API routes
src/frontend/  components, API client and run state hook
src/backend/   concept (card), flow (rules), security, ai, services
src/shared/    public problem data and request/response types
tests/
```

## Interface
A cool, square-cornered editorial style. The practice problem stays pinned, counters show turns and hints, and each tutor message is labelled by type. The run ends with the solution (if revealed) and a summary with **Start New Run**. It works with a keyboard, announces new messages to screen readers, respects reduced motion and fits a 375px screen. A test stops the frontend from importing backend code.

## Visual explanation
When a run ends, an interactive flowchart appears: play it, step back and forward, drag the slider or select a box, and the active box, chosen branch and array update together. If the solution was revealed, an array diagram also shows `low`, `mid` and `high` for each iteration. Both are held back during the run because they would act as extra hints.

## Languages
The tutor can talk in English, Hindi, Spanish, French, German, Bengali or Tamil; a welcome message opens each run and changing the language starts a new run. The flow, limits and labels are identical. Digits and the terms low, high, mid and index stay in English so the safety checks keep working, and non-English drafts may not contain solution numbers. The page labels, problem card, solution table and flowchart remain in English.

## Design: the AI advises, the code decides
learner message → clean the input → AI reads it → code decides → check the AI's text → reply

The model extracts facts, spots misconceptions and writes drafts. Code decides correctness, the action, the counters and the label.

## API
- `POST /api/run` → `{ token, run, fallback }`
- `POST /api/turn` with `{ token, action: "message", message }` or `{ token, action: "show_solution" }` → `{ token, run, solution?, summary?, fallback }`

Errors: 400 invalid or over 2,000 characters, 401 altered token, 409 run ended or turn already used.

## Interaction flow
A run has at most 3 turns, 2 hints and 1 clarifying question (turn 1 only). Checks are applied in this order:

| Situation | Action |
|---|---|
| Show Solution button | Reveal, end run; turns and hints are unchanged |
| Plain typed request for the solution | Reveal, end run; the message uses a turn |
| Empty, off-topic or injection | Redirect; on turn 3, reveal |
| Correct | Summary |
| Not correct on turn 3 | Reveal and summary |
| Turn 1, essential information missing | One clarifying question |
| Otherwise | Next hint (only one hint if a clarification was used) |

Labels: correct with no hint → **Demonstrated Understanding**; correct after hints → **Developing**; solution revealed → **Getting Started**.

## AI integration and prompts
Prompts live in `src/backend/ai/prompts.ts` (`PROMPT_VERSION` 1.5).
- A fixed system prompt holds the Concept Card, judging rules, hint levels and the security rule.
- The **evaluate** call returns `input_type`, five `facts`, `misconception`, `needs_clarification`, `evidence` and drafts for a question, hint and redirect.
- The **wrap-up** call returns `evidence_explanation`, `solution_explanation` and `next_step`.

Both ask for JSON output, validated with zod, with one retry if the first failure was quick.

## Safety
- Learner text is delimited and treated as data; known injection phrases are also caught by rules.
- An answer is correct only if all five facts are true **and** the key numbers appear in the learner's text.
- Drafts are checked for answer leaks, rewritten once, then replaced by a fixed safe message.
- The run state is HMAC-signed, so the browser cannot edit it.
- The reference solution is sent only at the reveal.
- Only the button or a plain request reveals the solution; the model cannot end a run by itself.
- Invisible characters are stripped, requests are size-limited, one turn per run is processed at a time and basic security headers are set.
- Summaries containing scores or links are replaced with fixed text.

## Providers and key rotation
Every key of every provider forms one list, in `AI_PROVIDERS` order. Every call tries them from the first, and moves on after an error, a timeout or a badly shaped reply. Limits are 10 s per attempt (5 s for OpenRouter) and 25 s overall. Keys are never logged.

Groq and OpenRouter share one request format (`openaiCompatible.ts`). The JSON schema is written into the prompt and the reply is validated with zod. Paid OpenRouter models are refused. Free-tier limits are generally counted per account, so extra keys from one account add little.

## Fallback
If every attempt at the AI fails, a rule-based evaluator and fixed texts are used and the response has `fallback: true`, which the interface must label. The same flow rules apply.

## Privacy
No accounts, database or analytics. Learner text is not logged. It is sent to the configured AI provider; free tiers may retain or use data, so do not enter personal information.

## Known limitations
- In languages other than English, rule-based injection checks and the backup evaluator are much weaker than in English.
- An old signed token could be replayed. An in-memory check blocks this only within one running server instance.
- Fallback mode is much stricter about wording than the AI and may reject valid tables or phrasing.
- The number check is a safety net, not proof of understanding.
- There is no rate limiting.
- A solution request worded unusually (or in another language) gets a redirect; the Show Solution button always works.
- Model behaviour and free-tier limits vary. `openrouter/free` picks a model automatically, so its quality varies most.
- A message over 2,000 characters is refused and does not use a turn.
- An empty message is redirected with a fixed text, without calling the model.

## Decisions
- No database: signed state keeps hosting free and simple.
- Initial `low` and `high` count as correct if unstated while the first mid is 4.
- The learner's attempts in a run are judged together.
