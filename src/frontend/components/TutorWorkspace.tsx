// The practice area: the pinned problem on one side, the conversation and results on the other.
"use client";

import { useTutorRun } from "../useTutorRun";
import { Chat } from "./Chat";
import { FallbackBanner } from "./FallbackBanner";
import { LanguagePicker } from "./LanguagePicker";
import { Flowchart } from "./Flowchart";
import { MessageInput } from "./MessageInput";
import { ProblemCard } from "./ProblemCard";
import { RunStatus } from "./RunStatus";
import { SolutionTable } from "./SolutionTable";
import { SummaryCard } from "./SummaryCard";
import { TutorAvatar } from "./TutorAvatar";

export function TutorWorkspace() {
  const { language, setLanguage, data, busy, error, pending, usedFallback, newRun, sendMessage, showSolution } = useTutorRun();
  const active = data?.run.status === "active";

  return (
    <>
    <div className="column mt-6">
      <TutorAvatar mood={busy ? "thinking" : data?.run.status === "completed" ? "done" : "ready"} />
    </div>
    <section id="practice" aria-label="Practice" className="column mt-6 flex flex-col gap-6 lg:grid lg:grid-cols-[400px_minmax(0,1fr)]">
      {/* Pinned during the run. On small screens it unpins afterwards, to leave room for the results. */}
      <div className={`${data?.run.status === "completed" ? "" : "sticky top-0"} z-10 max-h-[70vh] overflow-y-auto rounded-[2rem] bg-ground lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:self-start`}>
        <ProblemCard />
      </div>

      <div className="flex min-w-0 flex-col gap-5">
        <LanguagePicker language={language} onChange={setLanguage} />
        {data && <RunStatus run={data.run} />}
        {usedFallback && <FallbackBanner />}
        <Chat history={data?.run.history ?? []} pending={pending} language={language} />

        {busy && (
          <p role="status" className="label animate-pulse">
            {data ? "The tutor is thinking… this can take a little while." : "Starting a new run…"}
          </p>
        )}
        {error && (
          <div role="alert" className="flex flex-col gap-3 rounded-2xl border border-red-800 bg-white p-4">
            <p className="text-sm leading-5 text-red-800">{error}</p>
            <button type="button" onClick={() => void newRun()} className="button button-secondary sm:self-start">
              Start New Run
            </button>
          </div>
        )}

        {active && <MessageInput key={data.run.runId} busy={busy} language={language} showSuggestions={data.run.history.length === 0 && pending === null} onSend={sendMessage} onShowSolution={() => void showSolution()} />}
        {data?.solution && <SolutionTable solution={data.solution} />}
        {data?.flowchart && data.walkthrough && <Flowchart steps={data.flowchart} frames={data.walkthrough} />}
        {/* The understanding level and Start New Run close the page. */}
        {data?.summary && <SummaryCard summary={data.summary} onNewRun={() => void newRun()} />}
      </div>
    </section>
    </>
  );
}
