// Compact "thesis at a glance" stack for the hero: SDKs → one API → the two bets
// to leverage → the IP to build. Pure CSS, mirrors the diagram color legend.

function Cap({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-muted mb-1.5">
      {children}
    </div>
  );
}

function Bar({
  label,
  sub,
  fill,
  stroke,
  text,
}: {
  label: string;
  sub?: string;
  fill: string;
  stroke: string;
  text: string;
}) {
  return (
    <div
      className="rounded-[12px] px-3.5 py-2.5 border"
      style={{ background: fill, borderColor: stroke, borderLeftColor: stroke, borderLeftWidth: 5 }}
    >
      <div className="text-[0.82rem] font-bold leading-tight" style={{ color: text }}>{label}</div>
      {sub && <div className="text-[0.66rem] mt-0.5 text-muted">{sub}</div>}
    </div>
  );
}

function Arrow() {
  return <div className="flex justify-center py-1 text-muted text-[0.9rem] leading-none">↓</div>;
}

export function HeroStack() {
  return (
    <div className="rounded-[20px] border border-line bg-card shadow-md p-5">
      <div className="eyebrow mb-4">How I see it, in four layers</div>

      <Cap>Consumed by</Cap>
      <Bar label="SDKs · Hosted pages · Widgets" sub="no native app" fill="#ffffff" stroke="#cbd2da" text="#2a2a2a" />

      <Arrow />
      <Cap>One product</Cap>
      <Bar label="Public API surface" sub="REST / GraphQL · webhooks" fill="#d0ebff" stroke="#1971c2" text="#0b4a86" />

      <Arrow />
      <Cap>Leverage · the two bets</Cap>
      <div className="grid grid-cols-2 gap-2">
        <Bar label="Front" sub="the service layer" fill="#d3f9d8" stroke="#2b8a3e" text="#1c5a29" />
        <Bar label="GDS APIs" sub="inventory access" fill="#d0ebff" stroke="#1971c2" text="#0b4a86" />
      </div>

      <Arrow />
      <Cap>Build · your IP</Cap>
      <Bar label="Graph · Agent · Engine" sub="the moat — Pillars I–III" fill="#e5dbff" stroke="#7048e8" text="#4a2ea0" />
    </div>
  );
}
