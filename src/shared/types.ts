// Shapes of the data that the backend and frontend exchange.

export type Label = "Demonstrated Understanding" | "Developing" | "Getting Started";

export type MessageKind = "hint" | "clarify" | "redirect" | "solution" | "summary";

export type Message = {
  role: "learner" | "tutor";
  text: string;
  kind?: MessageKind;
};

export type SolutionRow = {
  iteration: number;
  low: number;
  high: number;
  mid: number;
  value: number;
  decision: string;
};

// Sent to the browser only after the solution is revealed.
export type Solution = {
  rows: SolutionRow[];
  finalIndex: number;
  inspectedCount: number;
  explanation: string;
};

// One box of the flowchart. Decisions can have labelled branches.
export type FlowStep = {
  kind: "action" | "decision";
  text: string;
  // "next" marks the answer that carries on down the chart; other answers lead off to the side.
  branches?: { answer: string; text: string; next?: boolean }[];
};

// One moment of the walkthrough: the active flowchart box and the search range at that point.
export type WalkFrame = {
  box: number;
  answer?: string;
  low: number;
  high: number;
  mid: number | null;
  note: string;
};

export type Summary = {
  label: Label;
  evidence: string;
  nextStep: string;
};

// The part of the run state the browser is allowed to see.
export type RunView = {
  runId: string;
  status: "active" | "completed";
  turnCount: number;
  hintCount: number;
  history: Message[];
};

// Reply from both /api/run and /api/turn.
export type TurnResponse = {
  token: string;
  run: RunView;
  solution?: Solution;
  summary?: Summary;
  // Sent only when the run has ended.
  flowchart?: FlowStep[];
  walkthrough?: WalkFrame[];
  fallback: boolean;
};

export type TurnRequest =
  | { token: string; action: "message"; message: string }
  | { token: string; action: "show_solution" };
