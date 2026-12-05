// The answer box with Send and Show Solution.
"use client";

import { useState } from "react";
import { LANGUAGES, type Language } from "@/shared/languages";
import { MAX_MESSAGE_LENGTH } from "@/shared/problem";
import { ArrowIcon } from "./ArrowIcon";

type Props = {
  busy: boolean;
  language: Language;
  // Ready-made questions are only offered before the first message.
  showSuggestions: boolean;
  onSend: (message: string) => Promise<boolean>;
  onShowSolution: () => void;
};

export function MessageInput({ busy, language, showSuggestions, onSend, onShowSolution }: Props) {
  const [text, setText] = useState("");
  // Long input is never cut silently: the learner is told and Send is blocked.
  const tooLong = text.trim().length > MAX_MESSAGE_LENGTH;

  async function submit() {
    if (busy || tooLong) return;
    // The text is kept if sending fails, so nothing has to be typed again.
    if (await onSend(text)) setText("");
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void submit();
      }}
      className="flex flex-col gap-3"
    >
      <label htmlFor="answer" className="label">
        Your reasoning
      </label>
      {/* Ready-made questions. A click sends one to the tutor like any typed message. */}
      {showSuggestions && (
      <div lang={language} className="flex gap-3 overflow-x-auto pb-2">
        {LANGUAGES[language].suggestions.map((question) => (
          <button
            key={question}
            type="button"
            disabled={busy}
            onClick={() => void onSend(question)}
            className="min-h-14 shrink-0 cursor-pointer rounded-3xl border border-hairline bg-white px-5 text-base shadow-soft enabled:hover:text-primary-deep disabled:cursor-not-allowed disabled:opacity-50"
          >
            {question}
          </button>
        ))}
      </div>
      )}
      <textarea
        id="answer"
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
            event.preventDefault();
            void submit();
          }
        }}
        readOnly={busy}
        rows={5}
        aria-describedby="answer-help"
        aria-invalid={tooLong}
        placeholder="Start with low and high, then walk through each step…"
        className="w-full resize-y rounded-3xl border border-ink/30 bg-white p-5 text-base leading-6 placeholder:text-body"
      />
      <p id="answer-help" className={`label ${tooLong ? "!text-red-800" : ""}`}>
        {tooLong ? "Too long, please shorten it. " : "Ctrl + Enter sends. Every message uses a turn. "}
        {text.length} / {MAX_MESSAGE_LENGTH}
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
        <button type="submit" disabled={busy || tooLong} className="button button-primary">
          {busy ? "Thinking…" : "Send"} <ArrowIcon />
        </button>
        <button type="button" disabled={busy} onClick={onShowSolution} className="button button-secondary">
          Show Solution <ArrowIcon />
        </button>
      </div>
    </form>
  );
}
