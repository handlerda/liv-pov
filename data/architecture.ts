import type { Diagram } from "@/lib/types";

// D4. API-first / SDK-first architecture. Consumers are SDKs & hosted pages, not a native app.
export const ARCHITECTURE_DIAGRAM: Diagram = {
  cols: 5,
  rows: 5,
  nodes: [
    // Row 0, consumers: SDKs, hosted pages, widgets, integrations (no native app)
    { id: "c_web", kind: "external", col: 0, row: 0, title: "Member hosted pages", subtitle: "Web SDK / Chat SDK" },
    { id: "c_admin", kind: "external", col: 1, row: 0, title: "Admin console", subtitle: "Dashboard SDK" },
    { id: "c_widget", kind: "external", col: 2, row: 0, title: "Embeddable widgets", subtitle: "white-label" },
    { id: "c_provider", kind: "external", col: 3, row: 0, title: "Provider platform", subtitle: "API + webhooks" },
    { id: "c_tenant", kind: "external", col: 4, row: 0, title: "Tenant systems", subtitle: "SSO · SCIM · webhooks" },

    // Row 1: the API surface (the product)
    { id: "gateway", kind: "api", col: 0, row: 1, colSpan: 5, title: "Public API surface: the product", subtitle: "REST / GraphQL · OAuth2 · OIDC · webhooks · no native app to maintain" },

    // Row 2: API domains
    { id: "api_exp", kind: "api", col: 0, row: 2, title: "Experiences / Catalog", subtitle: "search" },
    { id: "api_mem", kind: "api", col: 1, row: 2, title: "Members / Signals", subtitle: "prefs · events" },
    { id: "api_drop", kind: "api", col: 2, row: 2, title: "Drops / Personalization", subtitle: "feeds" },
    { id: "api_prop", kind: "api", col: 3, row: 2, title: "Proposals / Itineraries", subtitle: "request → approve" },
    { id: "api_book", kind: "api", col: 4, row: 2, title: "Bookings / Fulfillment", subtitle: "confirm" },

    // Row 3: the three pillars
    { id: "graph", kind: "engine", col: 0, row: 3, colSpan: 2, title: "Provider Intelligence Graph", subtitle: "Pillar I · system of record · access tiers" },
    { id: "concierge", kind: "build", col: 2, row: 3, title: "Concierge on Front", subtitle: "Pillar II · supervised" },
    { id: "engine", kind: "engine", col: 3, row: 3, colSpan: 2, title: "Personalization Engine", subtitle: "Pillar III · catalog + drops" },

    // Row 4: integrations & governance
    { id: "inv", kind: "pro", col: 0, row: 4, colSpan: 2, title: "Inventory adapters", subtitle: "GDS · host-agency · NDC · aggregators  [DH]" },
    { id: "pay", kind: "ops", col: 2, row: 4, title: "Payments · contracting", subtitle: "reconciliation" },
    { id: "risk", kind: "risk", col: 3, row: 4, colSpan: 2, title: "Supply-trust + agentic reliability", subtitle: "governed, the category's failure mode" },
  ],
  edges: [
    { from: "c_web", to: "gateway" },
    { from: "c_admin", to: "gateway" },
    { from: "c_widget", to: "gateway" },
    { from: "c_provider", to: "gateway" },
    { from: "c_tenant", to: "gateway" },

    { from: "gateway", to: "api_exp" },
    { from: "gateway", to: "api_mem" },
    { from: "gateway", to: "api_drop" },
    { from: "gateway", to: "api_prop" },
    { from: "gateway", to: "api_book" },

    { from: "api_exp", to: "graph" },
    { from: "api_drop", to: "engine" },
    { from: "api_prop", to: "concierge" },

    { from: "graph", to: "inv", label: "adapters" },
    { from: "concierge", to: "pay", label: "contracts" },
    { from: "engine", to: "risk", label: "governed", dashed: true },
  ],
};
