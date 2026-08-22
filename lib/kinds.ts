import type { NodeKind } from "./types";

// House color legend (from the EXPYS deck): every diagram node is typed by one of these.
export const KIND_META: Record<
  NodeKind,
  { stroke: string; fill: string; text: string; label: string }
> = {
  api: { stroke: "#1971c2", fill: "#d0ebff", text: "#0b4a86", label: "API surface, consumed by customers" },
  pro: { stroke: "#e67700", fill: "#fff3bf", text: "#a04b00", label: "Professional Services / [DH] commentary" },
  build: { stroke: "#2b8a3e", fill: "#d3f9d8", text: "#1c5a29", label: "Foundation to build / existing infra to leverage" },
  ops: { stroke: "#868e96", fill: "#f1f3f5", text: "#495057", label: "Internal / operations" },
  engine: { stroke: "#7048e8", fill: "#e5dbff", text: "#4a2ea0", label: "Engine / LLM / graph" },
  risk: { stroke: "#e03131", fill: "#ffe3e3", text: "#a51111", label: "Critical risk to manage" },
  external: { stroke: "#495057", fill: "#ffffff", text: "#2a2a2a", label: "Outside actor / channel" },
};

// The order the legend renders in.
export const LEGEND_ORDER: NodeKind[] = [
  "api",
  "pro",
  "build",
  "engine",
  "ops",
  "risk",
];
