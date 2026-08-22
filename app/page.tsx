import { Section, SectionHeader, Card, Eyebrow, ColHeading } from "@/components/Section";
import { FlowDiagram } from "@/components/FlowDiagram";
import { ExperienceMockup } from "@/components/ExperienceMockup";
import { Timeline } from "@/components/Timeline";
import { DhNote } from "@/components/DhNote";
import { LegendKey } from "@/components/LegendKey";
import { CodeBlock } from "@/components/CodeBlock";
import { HeroStack } from "@/components/HeroStack";
import { Mark } from "@/components/Mark";
import { SERVICE_DIAGRAM } from "@/data/service";
import { INVENTORY_DIAGRAM, COMMERCIAL_PATH } from "@/data/inventory";
import { ARCHITECTURE_DIAGRAM } from "@/data/architecture";

const STAGES = [
  {
    stage: "Intake",
    front: "Conversations arrive in a Front shared inbox from every channel: Chat SDK, provider WhatsApp, email, SMS.",
    agent: "An agent classifies intent + constraints and extracts supply signal from unstructured provider messages.",
    human: "The operator sees the structured capture in a Plugin-SDK panel and fixes the edge cases.",
  },
  {
    stage: "Matching",
    front: "The inbound message fires an application webhook to the orchestration service.",
    agent: "The agent reasons over the graph (tier rules, history, lead-time) and drafts candidate matches.",
    human: "Candidates + draft reply surface inline; the operator approves, edits, or escalates.",
  },
  {
    stage: "Coordination",
    front: "Confirmations, logistics, and follow-up run as tracked Front threads with SLAs.",
    agent: "The agent handles routine follow-through; drafts stay pending until a human sends.",
    human: "Bespoke / high-stakes coordination hands off to an operator, the same native escalation queue.",
  },
];

const ENDPOINTS: [string, string, string, string][] = [
  ["Amadeus", "Flight Offers Search: GET /v2/shopping/flight-offers", "Priced air offers, incl. private/negotiated fares", "OAuth2 · office-id"],
  ["Amadeus", "Hotel Search: GET /v3/shopping/hotel-offers", "Hotel availability + rates", "OAuth2"],
  ["Sabre", "BargainFinderMax: POST /offers/shop", "Low-fare air shopping", "OAuth2 · PCC/EPR"],
  ["Sabre", "CreatePassengerNameRecord", "Book / PNR", "OAuth2 · PCC/EPR"],
  ["NDC", "Offer / Order (carrier or aggregator)", "Rich NDC air content + ancillaries", "Carrier / aggregator creds"],
  ["EPS Rapid", "Shop → Price → Book", "Hotel content + net rates", "API key (EAN)"],
  ["Booking.com", "Demand API", "Hotel availability + rates", "Partner creds"],
];

const LEVERAGE: [string, string, string][] = [
  ["Service / engagement layer", "Leverage", "Front: inbox, omnichannel, SLAs, supervision, audit, SDKs."],
  ["Aggregated inventory access", "Leverage", "Host agency + GDS/aggregator/NDC APIs under a PCC."],
  ["Identity / SSO / provisioning", "Leverage", "OAuth2 / OIDC / SCIM via an IdP, not hand-rolled."],
  ["Payments & contracting rails", "Leverage", "Processor + e-sign; you own the workflow, not the rails."],
  ["Provider Intelligence Graph", "Build · IP", "The system of record. Pillar I. The moat."],
  ["Concierge agent logic", "Build · IP", "Intake / matching / coordination reasoning over the graph."],
  ["Personalization + drop engine", "Build · IP", "Catalog pipeline, next-best-offer, drop mechanics. Pillar III."],
];

const PHASES = [
  { weeks: "Weeks 1-2", title: "Foundations", items: ["Front workspace + Chat SDK on a hosted member page.", "Graph schema + governance tiers before any supply is captured.", "Thin orchestration service consuming Front webhooks."] },
  { weeks: "Weeks 3-6", title: "Commercial path + plumbing", items: ["Host-agency affiliation underway; PCC configuration scoped.", "First self-service Amadeus/Sabre keys in sandbox → adapter layer.", "Concierge intake working end-to-end on one channel, human-in-the-loop."] },
  { weeks: "Weeks 7-12", title: "First real flow", items: ["First negotiated-rate API pull normalized into the graph.", "One supervised thread: member request → matched offer → fulfillment.", "A tangible pilot a design-partner client can actually see."] },
];

const AGENDA = [
  "Where you are on the host-agency / accreditation question today, and whether any relationships are already warm.",
  "How much of the service layer you'd build vs. buy, and whether Front fits the member + provider channels you have in mind.",
  "The SDK surface: which tenants would embed hosted pages vs. call the API directly, and what that implies for sequencing.",
  "Where you think I'm wrong: what your operating experience says the first build should actually prove.",
];

export default function BriefPage() {
  return (
    <>
      {/* Mobile: this brief is desktop-first */}
      <div className="lg:hidden min-h-screen bg-mint flex items-center justify-center px-6">
        <div className="max-w-[360px] text-center">
          <div className="flex items-center justify-center gap-2.5 mb-5">
            <Mark size={34} />
            <span className="font-heading font-bold text-[1.1rem] text-ink">Davis Handler</span>
          </div>
          <h1 className="font-heading font-bold text-[1.5rem] text-ink mb-3">Best viewed on desktop</h1>
          <p className="text-[0.95rem] text-ink-soft">
            This is a dense technical brief, with diagrams, code, and an interactive mockup. Open it on a
            laptop or desktop for the full view.
          </p>
          <p className="text-[0.8rem] text-muted mt-6">Prepared for Liv · Confidential</p>
        </div>
      </div>

      <main id="top" className="hidden lg:block">
        {/* ─────────── HERO ─────────── */}
      <section className="bg-mint">
        <div className="mx-auto max-w-[var(--container-page)] px-5 sm:px-8 pt-14 pb-20 sm:pt-20 sm:pb-24 grid lg:grid-cols-[1.3fr_0.85fr] gap-10 lg:gap-12 items-center">
          <div>
            <div className="mb-6">
              <Eyebrow>Prepared for Liv · Confidential · Technical brief</Eyebrow>
            </div>
            <h1 className="font-heading font-bold text-ink text-[clamp(2.3rem,5.2vw,4.2rem)] max-w-[15ch] text-balance">
              Build <span className="italic">NewCo</span> as an SDK, not an app.
            </h1>
            <p className="lead mt-6 max-w-[640px]">
              The thesis is right about the shape of the company. My POV is on the build: ship NewCo as{" "}
              <strong>headless infrastructure: an SDK + API + hosted pages</strong>, and de-risk the two
              places this category dies by <em>leveraging</em> proven systems instead of writing them. Namely
              the <strong>service layer</strong> (Front) and <strong>API-driven inventory</strong> (the GDS
              commercial path). No native app to build or maintain.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#service" className="rounded-[999px] bg-ink text-white font-semibold px-5 py-2.5 text-[0.92rem] hover:opacity-90 transition-opacity">
                The Front SDK loop →
              </a>
              <a href="#inventory" className="rounded-[999px] bg-[rgba(0,0,0,0.06)] text-ink font-semibold px-5 py-2.5 text-[0.92rem] hover:bg-[rgba(0,0,0,0.1)] transition-colors">
                GDS APIs, made concrete
              </a>
            </div>
            <p className="mt-10 text-[0.85rem] text-ink-soft">
              <span className="font-heading font-semibold">Davis Handler</span> ·{" "}
              <span className="text-muted">my point of view, prepared for Liv</span>
            </p>
          </div>

          <div className="lg:pl-4">
            <HeroStack />
          </div>
        </div>
      </section>

      {/* ─────────── THESIS ─────────── */}
      <Section id="thesis">
        <SectionHeader
          eyebrow="The POV in one screen"
          title="Two bets, de-risked by leverage, behind one API surface."
          lead="Four surfaces, three pillars. The hardest, most failure-prone work sits in two of them. Both have a proven shortcut, and everything ships as SDK + API rather than an app."
        />

        <div className="grid md:grid-cols-2 gap-5 mt-10">
          <Card accent="var(--color-build)">
            <ColHeading>Bet 1 · Service layer</ColHeading>
            <h3 className="font-heading font-bold text-[1.28rem] text-ink mb-2">Concierge on Front</h3>
            <p className="text-[0.94rem] text-ink-soft">
              Pillar II is a supervised, omnichannel, human-in-the-loop service system: inbox, routing,
              SLAs, WhatsApp, audit. <strong>Front already is that,</strong> and exposes a Chat SDK, Core
              API, webhooks, and a Plugin SDK. Put the agent on top; keep engineering on the graph and the
              offer engine.
            </p>
          </Card>
          <Card accent="var(--color-api)">
            <ColHeading>Bet 2 · Inventory access</ColHeading>
            <h3 className="font-heading font-bold text-[1.28rem] text-ink mb-2">GDS APIs, via a host agency</h3>
            <p className="text-[0.94rem] text-ink-soft">
              §4.3 is right that accreditation + commercial standing + volume must be true at once. The fast
              path isn&rsquo;t cold IATA/ARC. It&rsquo;s <strong>affiliating under a host agency</strong> to
              inherit a PCC with negotiated fares that resolve through Amadeus/Sabre APIs in weeks. I&rsquo;ve
              walked this before.
            </p>
          </Card>
        </div>

        <div className="mt-6">
          <Card>
            <ColHeading>How to read the diagrams</ColHeading>
            <LegendKey className="mt-1" />
            <p className="text-[0.86rem] text-muted mt-4 flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center justify-center rounded-[6px] bg-pro text-white text-[0.66rem] font-bold px-1.5 py-0.5">DH</span>
              The orange callouts are my own notes, where I&rsquo;d personally focus, and why.
            </p>
          </Card>
        </div>
      </Section>

      {/* ─────────── EXPERIENCE ─────────── */}
      <Section id="experience" bg="mint-soft">
        <SectionHeader
          eyebrow="The experience"
          title="What members actually see, rendered by the SDK, not an app."
          lead="Same API underneath, tenant-branded on top. A live 'drops' feed and a white-label group-booking flow, delivered as an embeddable widget or a standalone microsite. Every numbered region below maps to the SDK / API surface that renders it."
        />
        <div className="mt-9 max-w-[960px]">
          <ExperienceMockup />
        </div>
        <DhNote>
          This is the &ldquo;ditch the app&rdquo; recommendation made concrete. Every tile is gated by the
          graph&rsquo;s access tiers (see the locked, tier-gated drop), and the group flow is exactly the kind
          of high-value booking that justifies building the flow before anything else.
        </DhNote>
      </Section>

      {/* ─────────── ARCHITECTURE ─────────── */}
      <Section id="architecture" bg="cream">
        <SectionHeader
          eyebrow="Architecture"
          title="API-first. The public API is the product; SDKs and hosted pages consume it."
          lead="Every surface in the thesis is a client of one API. That's what lets member pages, the admin console, provider tooling, and each enterprise tenant share the same graph, concierge layer, and engine, with no native app in the critical path."
        />
        <div className="mt-8">
          <FlowDiagram
            diagram={ARCHITECTURE_DIAGRAM}
            height={540}
            ariaLabel="API-first architecture: SDKs and hosted pages consume one API surface, backed by the three pillars"
          />
          <LegendKey className="mt-4" />
        </div>
        <DhNote>
          Everything blue is a surface someone consumes; everything below the API line is the real work.
          Professional Services (orange) is how each enterprise tenant gets integrated, a revenue line, not
          just a cost.
        </DhNote>

        {/* Interim recommendation: ditch the app */}
        <div className="mt-10 rounded-[22px] border border-line bg-mint-soft p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center justify-center rounded-[6px] bg-pro text-white text-[0.7rem] font-bold px-1.5 py-0.5">DH</span>
            <span className="eyebrow" style={{ color: "var(--color-pro)" }}>In the meantime</span>
          </div>
          <h3 className="font-heading font-bold text-ink text-[clamp(1.3rem,2.6vw,1.9rem)] max-w-[24ch]">
            Ditch the app. Ship a white-label booking flow via SDK or microsite.
          </h3>
          <p className="text-[0.96rem] text-ink-soft mt-3 max-w-[760px]">
            Don&rsquo;t sink months into <strong>Safari Portal</strong> (or any native app) before the
            platform exists. For live demand, <strong>groups especially</strong>, deliver a custom
            white-label booking flow two ways off the same API: an <strong>embeddable SDK widget</strong> that
            drops into a tenant&rsquo;s own site, or a <strong>standalone branded microsite</strong>. Live in
            weeks, no app-store cycle, per-tenant branding, and it doubles as the first real consumer of the
            Experiences + Proposals APIs. A native app, if it&rsquo;s ever justified, is a later client of the
            same surface, not a prerequisite.
          </p>
          <div className="flex flex-wrap gap-2.5 mt-4">
            <span className="inline-flex items-center gap-2 rounded-[999px] bg-card border border-line px-3.5 py-1.5 text-[0.8rem] text-ink-soft">
              <span className="h-2 w-2 rounded-full" style={{ background: "var(--color-api)" }} />
              SDK widget: embed in a tenant&rsquo;s site
            </span>
            <span className="inline-flex items-center gap-2 rounded-[999px] bg-card border border-line px-3.5 py-1.5 text-[0.8rem] text-ink-soft">
              <span className="h-2 w-2 rounded-full" style={{ background: "var(--color-build)" }} />
              Microsite: standalone, per-brand, groups &amp; MICE
            </span>
          </div>
        </div>

        <div className="mt-10">
          <ColHeading>The discipline: leverage everything that isn&rsquo;t the moat</ColHeading>
          <div className="mt-3 overflow-x-auto rounded-[18px] border border-line bg-card">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="text-[0.72rem] uppercase tracking-[0.08em] text-muted">
                  <th className="font-semibold px-5 py-3">Capability</th>
                  <th className="font-semibold px-5 py-3">Call</th>
                  <th className="font-semibold px-5 py-3">How</th>
                </tr>
              </thead>
              <tbody>
                {LEVERAGE.map(([cap, call, how]) => {
                  const isBuild = call.startsWith("Build");
                  return (
                    <tr key={cap} className="border-t border-line">
                      <td className="px-5 py-3.5 text-[0.9rem] font-semibold text-ink">{cap}</td>
                      <td className="px-5 py-3.5">
                        <span
                          className="inline-block rounded-[999px] px-2.5 py-1 text-[0.72rem] font-bold"
                          style={{
                            background: isBuild ? "var(--color-engine-fill)" : "var(--color-build-fill)",
                            color: isBuild ? "var(--color-engine)" : "var(--color-build)",
                          }}
                        >
                          {call}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-[0.88rem] text-ink-soft">{how}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* ─────────── SERVICE SDK ─────────── */}
      <Section id="service">
        <SectionHeader
          eyebrow="Bet 1 · Service SDK"
          title="Concierge Orchestration as a Front SDK loop."
          lead="Ninety percent of Pillar II already exists as a mature product with SDKs. The move is a webhook-driven loop: Front captures, an agent drafts, a human approves in Front, Front sends."
        />

        <div className="grid md:grid-cols-2 gap-5 mt-10">
          <Card accent="var(--color-risk)">
            <ColHeading>The trap</ColHeading>
            <p className="text-[0.94rem] text-ink-soft mt-1">
              Rebuilding the inbox (omnichannel ingestion, routing, SLAs, WhatsApp/SMS/email, audit trails,
              agent tooling) is a year of undifferentiated engineering. Providers live on{" "}
              <strong>WhatsApp</strong>; members expect in-app chat; it all has to be one thread of record.
            </p>
          </Card>
          <Card accent="var(--color-build)">
            <ColHeading>The move</ColHeading>
            <p className="text-[0.94rem] text-ink-soft mt-1">
              Front is the system of engagement: omnichannel inbox (incl. WhatsApp), rules, SLAs, analytics,
              plus a <strong>Chat SDK</strong>, <strong>Core API</strong>, <strong>webhooks</strong>, and a{" "}
              <strong>Plugin SDK</strong>. Its &ldquo;draft, then a human sends&rdquo; model <em>is</em> the
              supervised-agent boundary.
            </p>
          </Card>
        </div>

        <div className="mt-8">
          <ColHeading>The loop</ColHeading>
          <FlowDiagram
            diagram={SERVICE_DIAGRAM}
            height={440}
            ariaLabel="Concierge Orchestration wired through Front, with API method labels"
          />
          <LegendKey only={["external", "build", "engine", "pro"]} className="mt-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-x-6 mt-8">
          <div>
            <p className="text-[0.9rem] text-ink-soft mb-1">
              <strong>1 · Embed the Chat SDK</strong> on a hosted member page, no native app.
            </p>
            <CodeBlock filename="member-page.html" lang="html">{`<script src="https://chat-assets.frontapp.com/v1/chat.bundle.js"></script>
<script>
  window.FrontChat('init', {
    chatId: FRONT_CHAT_ID,
    useDefaultLauncher: true,
    email: member.email,
    userHash: member.frontVerificationHash, // HMAC identity
  });
</script>`}</CodeBlock>
          </div>
          <div>
            <p className="text-[0.9rem] text-ink-soft mb-1">
              <strong>2 · Consume the webhook</strong>, reason over the pillars, draft back into Front.
            </p>
            <CodeBlock filename="webhooks/front.ts" lang="typescript">{`export async function POST(req: Request) {
  const evt = await req.json();               // application webhook
  if (evt.type !== 'inbound') return ok();    // message.received

  const intent  = await llm.classify(evt.message);
  const matches = await graph.match(intent);            // Pillar I
  const offer   = await engine.nextBestOffer(intent, matches); // Pillar III

  // Draft the reply INTO Front for a human to approve:
  await front.post(\`/conversations/\${evt.conversation.id}/drafts\`, {
    body: render(offer),
    channel_id: evt.conversation.channel_id,
  });
  return ok();
}`}</CodeBlock>
          </div>
        </div>

        <p className="text-[0.9rem] text-ink-soft mb-1 mt-2">
          <strong>3 · Render graph context</strong> beside the conversation with the Plugin SDK.
        </p>
        <CodeBlock filename="plugin/panel.tsx" lang="typescript">{`import Front from '@frontapp/plugin-sdk';

Front.contextUpdates.subscribe(async (ctx) => {
  if (ctx.type !== 'singleConversation') return;
  const member = await api.memberFor(ctx.conversation);
  render(<OfferCandidates member={member} tiers={member.accessTiers} />);
});`}</CodeBlock>

        <DhNote>
          You inherit the human-in-the-loop UX for free. You don&rsquo;t invent it. Front stays the substrate;
          the graph, the agent logic, and the offer engine stay 100% NewCo IP. If you ever outgrow Front, you
          lose a connector, not your product.
        </DhNote>

        <div className="grid md:grid-cols-3 gap-5 mt-8">
          {STAGES.map((s) => (
            <Card key={s.stage}>
              <div className="inline-block rounded-[999px] bg-engine-fill text-engine text-[0.72rem] font-bold uppercase tracking-wide px-3 py-1 mb-3">
                {s.stage}
              </div>
              <p className="text-[0.85rem] text-ink-soft mb-2"><span className="font-semibold text-build">Front · </span>{s.front}</p>
              <p className="text-[0.85rem] text-ink-soft mb-2"><span className="font-semibold text-engine">Agent · </span>{s.agent}</p>
              <p className="text-[0.85rem] text-ink-soft"><span className="font-semibold text-pro">Human · </span>{s.human}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* ─────────── GDS APIs ─────────── */}
      <Section id="inventory" bg="cream">
        <SectionHeader
          eyebrow="Bet 2 · GDS APIs"
          title="The commercial path to API-driven inventory, made concrete."
          lead="Accreditation, commercial standing, and volume have to be true at once. Here's the order I'd do it in, the credential that unlocks pricing, and the adapters that land it in the graph."
        />

        <div className="grid sm:grid-cols-3 gap-4 mt-10">
          {[
            ["Host agency: pick the right one", "Affiliate under an accredited host (Ovation, Coastline, …) for IATA/ARC standing + supplier agreements on day one. Which host you choose decides your PCC access, negotiated rates, tech, and overrides, a strategic call, not a formality."],
            ["PCC / office-id", "Your addressable identity in Amadeus/Sabre/Travelport. Configured with the right agreements, it's what makes API calls return negotiated fares, not just published ones."],
            ["NDC", "Direct carrier distribution: richer content + better economics; activate once volume justifies the integration."],
          ].map(([t, d]) => (
            <Card key={t}>
              <div className="font-heading font-bold text-[1.08rem] text-ink mb-1">{t}</div>
              <p className="text-[0.86rem] text-ink-soft">{d}</p>
            </Card>
          ))}
        </div>

        <DhNote>
          The chicken-and-egg (no volume without access, no access without volume) is exactly what the
          host-agency route breaks: you borrow all three from an entity that already has them, and negotiated
          fares resolve against the office-id in the same API responses. Which host you pick (Ovation,
          Coastline, and the like) is the real lever: it sets PCC access, rate agreements, tech, and
          commission splits. I&rsquo;d diligence hosts as a first-order decision, not a checkbox.
        </DhNote>

        <div className="mt-8">
          <ColHeading>The API surface I&rsquo;d integrate</ColHeading>
          <div className="mt-3 overflow-x-auto rounded-[18px] border border-line bg-card">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="text-[0.72rem] uppercase tracking-[0.08em] text-muted">
                  <th className="font-semibold px-5 py-3">Source</th>
                  <th className="font-semibold px-5 py-3">API / method</th>
                  <th className="font-semibold px-5 py-3">Returns</th>
                  <th className="font-semibold px-5 py-3">Auth</th>
                </tr>
              </thead>
              <tbody>
                {ENDPOINTS.map(([src, api, ret, auth]) => (
                  <tr key={src + api} className="border-t border-line">
                    <td className="px-5 py-3 text-[0.86rem] font-semibold text-ink whitespace-nowrap">{src}</td>
                    <td className="px-5 py-3 text-[0.82rem] font-mono text-api">{api}</td>
                    <td className="px-5 py-3 text-[0.85rem] text-ink-soft">{ret}</td>
                    <td className="px-5 py-3 text-[0.82rem] text-muted whitespace-nowrap">{auth}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-[0.9rem] text-ink-soft mb-1 mt-8">
          <strong>Token → shop → normalize.</strong> The same call returns private fares once the office-id
          carries them:
        </p>
        <CodeBlock filename="adapters/amadeus.ts" lang="typescript">{`// 1) OAuth2 client_credentials
const { access_token } = await post(
  'https://api.amadeus.com/v1/security/oauth2/token',
  { grant_type: 'client_credentials', client_id: KEY, client_secret: SECRET },
);

// 2) Shop: negotiated fares resolve against your office-id (PCC)
const offers = await get(
  'https://api.amadeus.com/v2/shopping/flight-offers'
  + '?originLocationCode=JFK&destinationLocationCode=LHR'
  + '&departureDate=2026-11-02&adults=1',
  { Authorization: \`Bearer \${access_token}\` },
);

// 3) Normalize into the graph's capability schema (same shape for every source)
await graph.upsertCapabilities(adapters.amadeus.toCapabilities(offers));`}</CodeBlock>

        <div className="mt-8">
          <ColHeading>How the supply flows in</ColHeading>
          <p className="text-[0.9rem] text-ink-soft mb-4 max-w-[760px] mt-1">
            Each source gets a thin <strong>adapter</strong> that maps its response into one capability schema;
            a normalization + cache layer feeds the graph. GDS air/hotel route through the PCC; NDC and hotel
            aggregators carry their own creds; the bespoke network is structured by an LLM extractor.
          </p>
          <FlowDiagram
            diagram={INVENTORY_DIAGRAM}
            height={520}
            ariaLabel="Inventory adapters: sources through the PCC and adapters, normalized into the Provider Graph"
          />
          <LegendKey only={["external", "build", "api", "engine"]} className="mt-4" />
        </div>

        <div className="mt-10">
          <ColHeading>Sequencing: what unlocks what</ColHeading>
          <p className="text-[0.9rem] text-ink-soft mb-6 mt-1 max-w-[720px]">
            Each step is a known, budgeted execution item, not a discovery problem.
          </p>
          <Timeline steps={COMMERCIAL_PATH} />
          <DhNote>
            The mistake I&rsquo;d avoid: chasing enterprise Amadeus/Sabre agreements before there&rsquo;s volume
            to justify them. Start self-service under the host&rsquo;s PCC, prove the adapter pipeline, graduate
            the contracts when the numbers are already there.
          </DhNote>
        </div>
      </Section>

      {/* ─────────── APPROACH ─────────── */}
      <Section id="approach">
        <SectionHeader
          eyebrow="Approach"
          title="How I'd sequence the first 90 days."
          lead="Not a statement of work: the order I'd build in. Graph and Front plumbing first, commercial path in parallel, one real end-to-end flow by the end."
        />
        <div className="grid md:grid-cols-3 gap-5 mt-10">
          {PHASES.map((p) => (
            <Card key={p.weeks}>
              <div className="inline-block rounded-[999px] bg-[rgba(0,0,0,0.05)] text-ink-soft text-[0.72rem] font-bold uppercase tracking-wide px-3 py-1 mb-3">
                {p.weeks}
              </div>
              <h3 className="font-heading font-bold text-[1.18rem] text-ink mb-3">{p.title}</h3>
              <ul className="space-y-2.5">
                {p.items.map((it) => (
                  <li key={it} className="text-[0.87rem] text-ink-soft flex gap-2.5">
                    <span className="text-build mt-0.5 shrink-0">→</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <div className="mt-12 grid md:grid-cols-[1.2fr_1fr] gap-5">
          <Card>
            <ColHeading>Open questions I&rsquo;d want to talk through</ColHeading>
            <ol className="mt-2 space-y-3">
              {AGENDA.map((a, i) => (
                <li key={i} className="flex gap-3 text-[0.9rem] text-ink-soft">
                  <span className="font-heading font-bold text-ink shrink-0">{i + 1}.</span>
                  <span>{a}</span>
                </li>
              ))}
            </ol>
          </Card>
          <Card accent="var(--color-yellow)">
            <div className="flex items-center gap-3 mb-4">
              <Mark />
              <div>
                <div className="font-heading font-bold text-ink leading-none">Davis Handler</div>
                <div className="text-[0.78rem] text-muted mt-1">My point of view · for Liv</div>
              </div>
            </div>
            <p className="font-heading italic text-[1.15rem] leading-snug text-ink">
              That&rsquo;s my read. I&rsquo;ve built both of these before, so it&rsquo;s grounded, but you know
              NewCo better than I do. Happy to go as deep on any of it as is useful.
            </p>
          </Card>
        </div>
      </Section>
      </main>
    </>
  );
}
