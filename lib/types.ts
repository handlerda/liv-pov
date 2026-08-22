// Shared content + diagram types for the portal.

export type NavItem = {
  href: string;
  label: string;
};

// ---- Diagram model (ArchFlow) ----

// Node "kinds" map to the MarginWise house color legend.
export type NodeKind =
  | "api" // blue: API surface customers consume
  | "pro" // orange: Professional Services / [DH] commentary
  | "build" // green: foundation / leverage / recommended first
  | "ops" // gray: internal / ops
  | "engine" // purple: engine / LLM
  | "risk" // red: critical risk
  | "external"; // neutral: outside actors / channels

export type DiagramNode = {
  id: string;
  title: string;
  subtitle?: string;
  kind: NodeKind;
  col: number;
  row: number;
  colSpan?: number;
};

export type DiagramEdge = {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
};

export type Diagram = {
  cols: number;
  rows: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
};

// ---- Timeline (commercial-path sequencing) ----

export type TimelineStep = {
  phase: string;
  title: string;
  detail: string;
  unlocks: string;
  kind: NodeKind;
};
