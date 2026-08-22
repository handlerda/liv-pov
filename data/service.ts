import type { Diagram } from "@/lib/types";

// D1. Concierge Orchestration as a Front SDK loop.
// Clean left→right spine (channels → Front → orchestration → draft/operator → sent);
// the graph + engine sit directly above/below orchestration as "consulted" resources.
// Full method names live in the code blocks beside the diagram, so labels stay short.
export const SERVICE_DIAGRAM: Diagram = {
  cols: 5,
  rows: 3,
  nodes: [
    { id: "page", kind: "external", col: 0, row: 0, title: "Member hosted page", subtitle: "Front Chat SDK" },
    { id: "prov", kind: "external", col: 0, row: 1, title: "Providers", subtitle: "WhatsApp channel" },
    { id: "other", kind: "external", col: 0, row: 2, title: "Email · SMS", subtitle: "Front channels" },

    { id: "front", kind: "build", col: 1, row: 1, title: "Front", subtitle: "inbox · rules · webhooks" },

    { id: "graph", kind: "engine", col: 2, row: 0, title: "Provider Graph", subtitle: "Pillar I" },
    { id: "orch", kind: "engine", col: 2, row: 1, title: "Orchestration svc", subtitle: "webhook consumer + LLM" },
    { id: "engine", kind: "engine", col: 2, row: 2, title: "Personalization", subtitle: "Pillar III" },

    { id: "review", kind: "pro", col: 3, row: 1, title: "Draft → operator", subtitle: "Plugin SDK panel" },

    { id: "out", kind: "external", col: 4, row: 1, title: "Sent on channel", subtitle: "Front sends" },
  ],
  edges: [
    { from: "page", to: "front" },
    { from: "prov", to: "front" },
    { from: "other", to: "front" },
    { from: "front", to: "orch", label: "webhook" },
    { from: "orch", to: "graph", label: "match" },
    { from: "orch", to: "engine", label: "offer" },
    { from: "orch", to: "review", label: "draft" },
    { from: "review", to: "out", label: "send" },
  ],
};
