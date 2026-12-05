// Expanding questions about how a practice run works.
"use client";

import { useState } from "react";

const QUESTIONS = [
  ["How does a run work?", "You get 3 turns to explain the search, with up to 2 hints along the way."],
  ["What does Show Solution do?", "It reveals the worked search and ends the run. The button does not use a turn or a hint."],
  ["Is my writing saved?", "There are no accounts and the app does not store your messages. An AI service reads them to reply, so please leave out personal information."],
];

function Item({ id, question, answer }: { id: string; question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-hairline bg-white">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl p-6 text-left font-medium">
          {question}
          <span aria-hidden="true" className={`text-2xl leading-none transition-transform duration-500 ${open ? "rotate-45" : ""}`}>+</span>
        </button>
      </h3>
      {/* Animating the grid row gives a smooth height change. */}
      <div id={id} inert={!open} className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-body">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto flex w-full max-w-[640px] flex-col gap-3">
      <h2 id="faq-title" className="heading text-center">
        How it <span className="font-script text-[1.35em] font-normal text-primary-deep">works</span>
      </h2>
      {QUESTIONS.map(([question, answer], index) => (
        <Item key={question} id={`faq-${index}`} question={question} answer={answer} />
      ))}
    </section>
  );
}
