import type { Diagram, TimelineStep } from "@/lib/types";

// D2. Inventory adapters: sources → PCC gate → adapters → normalization → graph (technical labels).
export const INVENTORY_DIAGRAM: Diagram = {
  cols: 5,
  rows: 5,
  nodes: [
    { id: "s_gds", kind: "external", col: 0, row: 0, title: "Amadeus + Sabre", subtitle: "Self-Service / Enterprise" },
    { id: "s_ndc", kind: "external", col: 0, row: 1, title: "NDC", subtitle: "carriers / aggregators" },
    { id: "s_hotel", kind: "external", col: 0, row: 2, title: "Hotel aggregators", subtitle: "EPS Rapid · Booking · HBSi" },
    { id: "s_bespoke", kind: "external", col: 0, row: 4, title: "Bespoke network", subtitle: "WhatsApp / email" },

    { id: "pcc", kind: "build", col: 1, row: 0, title: "Host agency + PCC", subtitle: "office-id · negotiated fares" },

    { id: "a_gds", kind: "api", col: 2, row: 0, title: "GDS adapter", subtitle: "Flight/Hotel Offers · BFM" },
    { id: "a_ndc", kind: "api", col: 2, row: 1, title: "NDC adapter", subtitle: "offer / order" },
    { id: "a_hotel", kind: "api", col: 2, row: 2, title: "Lodging adapter", subtitle: "Rapid / Demand API" },
    { id: "a_bespoke", kind: "engine", col: 2, row: 4, title: "LLM extractor", subtitle: "comms → structured" },

    { id: "norm", kind: "build", col: 3, row: 1, title: "Normalization + cache", subtitle: "capability schema" },

    { id: "graph", kind: "engine", col: 4, row: 2, title: "Provider Graph", subtitle: "Pillar I · governance tiers" },
  ],
  edges: [
    { from: "s_gds", to: "pcc", label: "office-id" },
    { from: "pcc", to: "a_gds", label: "offers" },
    { from: "s_ndc", to: "a_ndc", label: "offers" },
    { from: "s_hotel", to: "a_hotel", label: "rates" },
    { from: "a_gds", to: "norm" },
    { from: "a_ndc", to: "norm", label: "normalize" },
    { from: "a_hotel", to: "norm" },
    { from: "s_bespoke", to: "a_bespoke", label: "extract" },
    { from: "a_bespoke", to: "graph", label: "structured" },
    { from: "norm", to: "graph", label: "schema" },
  ],
};

// D3. Commercial-path sequencing (what unlocks what).
export const COMMERCIAL_PATH: TimelineStep[] = [
  {
    phase: "Step 1",
    title: "Pick the right host agency",
    detail:
      "Shortlist and diligence hosts (Ovation, Coastline, …) and affiliate under one; cold IATA/ARC accreditation is the slow path. The host you choose sets your PCC access, rates, tech, and overrides.",
    unlocks: "Accreditation umbrella + an entity that already clears volume.",
    kind: "build",
  },
  {
    phase: "Step 2",
    title: "PCC + negotiated fares",
    detail:
      "Stand up the right Pseudo City Code(s) / office-ID with private fares and consortia hotel programs loaded against them.",
    unlocks: "Differentiated pricing returned by the same API calls.",
    kind: "build",
  },
  {
    phase: "Step 3",
    title: "Self-service API credentials",
    detail:
      "Amadeus Self-Service + Sabre Dev Studio keys, wired into the adapter layer and normalized into the graph.",
    unlocks: "Real inventory in the graph within weeks.",
    kind: "api",
  },
  {
    phase: "Step 4",
    title: "Build transaction volume",
    detail:
      "Route real bookings through the PCC so the numbers that gate enterprise partnerships accumulate.",
    unlocks: "The volume thresholds partners require.",
    kind: "ops",
  },
  {
    phase: "Step 5",
    title: "Enterprise API + direct NDC",
    detail:
      "Graduate to enterprise Amadeus/Sabre agreements and direct NDC carrier connections once volume justifies them.",
    unlocks: "Best economics + deepest content.",
    kind: "engine",
  },
];
