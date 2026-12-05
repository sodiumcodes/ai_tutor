// Holds the current run in memory and talks to the API. Components only display what this returns.
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Language } from "@/shared/languages";
import type { TurnResponse } from "@/shared/types";
import { sendTurn, startRun } from "./api";

export function useTutorRun() {
  const [language, setLanguage] = useState<Language>("en");
  const [data, setData] = useState<TurnResponse | null>(null);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  // The message being sent, shown right away while we wait for the reply.
  const [pending, setPending] = useState<string | null>(null);
  const [usedFallback, setUsedFallback] = useState(false);
  // Increases with every new run, so that a late reply from an old run is ignored.
  const generation = useRef(0);
  // Blocks a second request while one is in flight, so a double click cannot use two turns.
  const inFlight = useRef(false);

  const request = useCallback(async (call: () => Promise<TurnResponse>) => {
    const mine = generation.current;
    inFlight.current = true;
    setBusy(true);
    setError("");
    try {
      const reply = await call();
      if (mine !== generation.current) return false;
      setData(reply);
      if (reply.fallback) setUsedFallback(true);
      return true;
    } catch (problem) {
      if (mine === generation.current) setError(problem instanceof Error ? problem.message : "Something went wrong.");
      return false;
    } finally {
      if (mine === generation.current) {
        inFlight.current = false;
        setBusy(false);
        setPending(null);
      }
    }
  }, []);

  const newRun = useCallback(() => {
    generation.current += 1;
    setData(null);
    setPending(null);
    setUsedFallback(false);
    return request(() => startRun(language));
  }, [request, language]);

  useEffect(() => {
    void newRun();
  }, [newRun]);

  // Returns true when the turn was accepted, so the input box knows it can clear itself.
  async function sendMessage(message: string) {
    if (!data || inFlight.current) return false;
    setPending(message);
    return request(() => sendTurn({ token: data.token, action: "message", message }));
  }

  async function showSolution() {
    if (!data || inFlight.current) return false;
    setPending("Show Solution");
    return request(() => sendTurn({ token: data.token, action: "show_solution" }));
  }

  // Changing the language changes newRun, which starts a fresh run through the effect above.
  return { language, setLanguage, data, busy, error, pending, usedFallback, newRun, sendMessage, showSolution };
}
