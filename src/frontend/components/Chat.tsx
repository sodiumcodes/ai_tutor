// The conversation. New tutor messages are announced to screen readers.
import type { Message } from "@/shared/types";

// Names each tutor message by its type; hints are numbered in the order they appear.
function tutorTitle(history: Message[], index: number): string {
  const kind = history[index].kind;
  if (kind === "hint") return `Hint ${history.slice(0, index + 1).filter((m) => m.kind === "hint").length}`;
  if (kind === "clarify") return "Question";
  return "Reminder";
}

export function Chat({ history, pending }: { history: Message[]; pending: string | null }) {
  const messages: Message[] = pending === null ? history : [...history, { role: "learner", text: pending }];

  return (
    <div role="log" aria-live="polite" aria-label="Conversation" className="flex flex-col gap-3">
      {messages.length === 0 && (
        <p className="text-base leading-6 text-body">
          Explain how you would find the target. You can also ask for help if you are not sure where to start.
        </p>
      )}
      {messages.map((message, index) => {
        // The solution and summary have their own panels below the conversation.
        if (message.kind === "solution" || message.kind === "summary") return null;
        const learner = message.role === "learner";
        return (
          <article
            key={index}
            className={`max-w-[90%] p-4 ${learner ? "self-end border border-hairline bg-white/60" : "self-start border-l-2 border-primary bg-panel"}`}
          >
            <h3 className={`label ${learner ? "" : "!text-primary-deep"}`}>{learner ? "You" : `Tutor · ${tutorTitle(messages, index)}`}</h3>
            <p className="mt-1 whitespace-pre-wrap break-words text-base leading-6">{message.text || "(empty message)"}</p>
          </article>
        );
      })}
    </div>
  );
}
