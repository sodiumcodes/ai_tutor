// The conversation. New tutor messages are announced to screen readers.
import { LANGUAGES, type Language } from "@/shared/languages";
import type { Message } from "@/shared/types";

// Names each tutor message by its type; hints are numbered in the order they appear.
function tutorTitle(history: Message[], index: number): string {
  const kind = history[index].kind;
  if (kind === "hint") return `Hint ${history.slice(0, index + 1).filter((m) => m.kind === "hint").length}`;
  if (kind === "clarify") return "Question";
  return "Reminder";
}

type Props = { history: Message[]; pending: string | null; language: Language };

export function Chat({ history, pending, language }: Props) {
  const messages: Message[] = pending === null ? history : [...history, { role: "learner", text: pending }];

  return (
    <div role="log" aria-live="polite" aria-label="Conversation" className="flex flex-col gap-3">
      {/* The tutor's welcome opens every run. It gives no clue and does not use a turn. */}
      <article lang={language} className="rise max-w-[90%] self-start rounded-3xl rounded-tl-md bg-panel p-5 shadow-soft">
        <h3 className="label !text-primary-deep">Tutor · Welcome</h3>
        <p className="mt-1 text-base leading-6">{LANGUAGES[language].welcome}</p>
      </article>
      {messages.map((message, index) => {
        // The solution and summary have their own panels below the conversation.
        if (message.kind === "solution" || message.kind === "summary") return null;
        const learner = message.role === "learner";
        return (
          <article
            key={index}
            className={`rise max-w-[90%] rounded-3xl p-5 shadow-soft ${learner ? "self-end rounded-tr-md border border-hairline bg-white" : "self-start rounded-tl-md bg-panel"}`}
          >
            <h3 className={`label ${learner ? "" : "!text-primary-deep"}`}>{learner ? "You" : `Tutor · ${tutorTitle(messages, index)}`}</h3>
            <p lang={learner ? undefined : language} className="mt-1 whitespace-pre-wrap break-words text-base leading-6">{message.text || "(empty message)"}</p>
          </article>
        );
      })}
    </div>
  );
}
