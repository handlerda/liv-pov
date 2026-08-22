"use client";

import { useState } from "react";

// Product mockup of the white-label member experience, styled after Polymarket
// (dark navy, market-card grid, category chips). Toggle between a desktop browser
// frame and an iPhone frame. Every region is tagged ①-⑦ with the SDK / API surface
// that renders it (see the legend below).

const PM = {
  bg: "#0A0E27",
  card: "#1A1F3A",
  elev: "#252D4A",
  blue: "#1A88E8",
  green: "#10B981",
  pos: "#22C55E",
  red: "#EF4444",
  text: "#FFFFFF",
  muted: "#9CA3AF",
  dim: "#6B7280",
  line: "rgba(255,255,255,0.07)",
};

function Badge({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span
      className={`z-20 inline-flex items-center justify-center h-5 w-5 rounded-full text-[0.68rem] font-bold text-white ${className}`}
      style={{ background: PM.blue, boxShadow: "0 0 0 2px #0A0E27" }}
    >
      {n}
    </span>
  );
}

function PolyMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden>
      <rect width="26" height="26" rx="7" fill={PM.blue} />
      <path d="M6.5 16.5 L11 12 L14 15 L19.5 9" stroke="#fff" strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="19.5" cy="9" r="1.7" fill="#fff" />
    </svg>
  );
}

type Card = {
  emoji: string;
  accent: string;
  category: string;
  title: string;
  meta: string;
  claimed?: string;
  primary?: string;
  secondary?: string;
  locked?: boolean;
};

const CARDS: Card[] = [
  { emoji: "🍽️", accent: "#FFB020", category: "Dining", title: "Le Bernardin · Chef's Table", claimed: "88%", meta: "45,000 pts · closes 2d", primary: "Request", secondary: "Waitlist" },
  { emoji: "🏎️", accent: "#22C55E", category: "Sport", title: "Las Vegas GP · Paddock Club", claimed: "76%", meta: "60,000 pts · 3 left · Nov 21", primary: "Request", secondary: "Waitlist" },
  { emoji: "🎤", accent: "#B39CFF", category: "Music", title: "Sphere · Las Vegas", meta: "Invite only", locked: true },
  { emoji: "🏝️", accent: "#1A88E8", category: "Travel", title: "Villa TreVille · Positano", claimed: "41%", meta: "Group · July", primary: "Plan trip", secondary: "Save" },
];

function MarketCard({ c }: { c: Card }) {
  return (
    <div className="relative rounded-[14px] p-3.5 overflow-hidden" style={{ background: PM.card }}>
      <div className="flex items-center gap-2.5 mb-2.5">
        <div className="h-9 w-9 rounded-[9px] flex items-center justify-center text-[1.05rem] shrink-0" style={{ background: `${c.accent}22`, border: `1px solid ${c.accent}44` }}>
          {c.emoji}
        </div>
        <div className="min-w-0">
          <div className="text-[0.58rem] font-bold uppercase tracking-[0.1em]" style={{ color: PM.dim }}>{c.category}</div>
          <div className="text-[0.84rem] font-bold leading-tight truncate" style={{ color: PM.text }}>{c.title}</div>
        </div>
      </div>

      {c.claimed ? (
        <div className="flex items-baseline gap-1.5 mb-2.5">
          <span className="text-[1.5rem] font-extrabold leading-none" style={{ color: PM.pos }}>{c.claimed}</span>
          <span className="text-[0.66rem]" style={{ color: PM.muted }}>claimed</span>
        </div>
      ) : (
        <div className="h-[30px] mb-2.5" />
      )}

      {c.primary && (
        <div className="grid grid-cols-2 gap-2 mb-2.5">
          <button className="rounded-[8px] py-1.5 text-[0.74rem] font-bold text-white" style={{ background: PM.green }}>{c.primary}</button>
          <button className="rounded-[8px] py-1.5 text-[0.74rem] font-bold" style={{ background: "transparent", color: PM.red, border: `1px solid ${PM.red}55` }}>{c.secondary}</button>
        </div>
      )}

      <div className="text-[0.66rem]" style={{ color: PM.muted }}>{c.meta}</div>

      {c.locked && (
        <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(10,14,39,0.66)", backdropFilter: "blur(1.5px)" }}>
          <span className="text-[0.72rem] font-semibold flex items-center gap-1.5" style={{ color: "#cdd4de" }}>
            <span aria-hidden>🔒</span> Tier required
          </span>
        </div>
      )}
    </div>
  );
}

function AppBody({ variant }: { variant: "web" | "phone" }) {
  const feedCols = variant === "web" ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-1";
  const groupCols = variant === "web" ? "sm:grid-cols-3" : "grid-cols-1";
  return (
    <div className={variant === "web" ? "p-4 sm:p-5" : "p-3.5"}>
      {/* Top nav */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2 shrink-0">
          <PolyMark size={variant === "web" ? 24 : 22} />
          <span className="font-bold tracking-tight" style={{ color: PM.text, fontSize: variant === "web" ? "1.02rem" : "0.95rem" }}>
            Polymarket
          </span>
        </div>
        {variant === "web" && (
          <div className="flex-1 hidden sm:block">
            <div className="text-[0.74rem] rounded-[9px] px-3 py-1.5" style={{ color: PM.dim, background: PM.card }}>Search experiences</div>
          </div>
        )}
        <div className={variant === "web" ? "" : "ml-auto"}>
          <div className="relative">
            <Badge n={2} className="absolute -top-2 -right-2" />
            <div className="text-[0.72rem] font-bold rounded-[9px] px-3 py-1.5" style={{ color: PM.text, background: PM.elev }}>
              128,400 pts
            </div>
          </div>
        </div>
      </div>

      {/* Category chips */}
      <div className="relative mb-3.5">
        <Badge n={3} className="absolute -top-2.5 right-0" />
        <div className="flex gap-2 overflow-x-auto pb-1">
          {["Trending", "Dining", "Sport", "Music", "Travel", "Groups"].map((t, i) => (
            <span key={t} className="text-[0.72rem] font-semibold rounded-full px-3 py-1 whitespace-nowrap" style={i === 0 ? { background: PM.blue, color: "#fff" } : { background: PM.card, color: PM.muted }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Feed */}
      <div className="relative">
        <Badge n={4} className="absolute -top-2.5 left-0" />
        <div className="flex items-center gap-2 mb-3 pl-7">
          <h4 className="text-[0.92rem] font-bold" style={{ color: PM.text }}>For you</h4>
          <span className="flex items-center gap-1 text-[0.6rem] font-bold uppercase tracking-wide" style={{ color: PM.pos }}>
            <span className="h-1.5 w-1.5 rounded-full inline-block" style={{ background: PM.pos }} /> Live
          </span>
        </div>
        <div className={`grid ${feedCols} gap-3`}>
          {CARDS.map((c) => (
            <div key={c.title} className="relative">
              {c.locked && <Badge n={5} className="absolute -top-2 -right-2" />}
              <MarketCard c={c} />
            </div>
          ))}
        </div>
      </div>

      {/* Group booking flow */}
      <div className="relative mt-4 rounded-[14px] p-4" style={{ background: PM.elev, border: `1px solid ${PM.line}` }}>
        <Badge n={7} className="absolute -top-2 -right-2" />
        <div className="flex items-center justify-between mb-3 gap-2">
          <div>
            <div className="text-[0.58rem] font-bold uppercase tracking-[0.1em] mb-0.5" style={{ color: PM.dim }}>Group booking · white-label flow</div>
            <div className="text-[0.9rem] font-bold" style={{ color: PM.text }}>Positano · 6 travellers</div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-[0.58rem] uppercase tracking-wide" style={{ color: PM.muted }}>Held for</div>
            <div className="text-[0.9rem] font-bold tabular-nums" style={{ color: "#f0b429" }}>09:58</div>
          </div>
        </div>
        <div className={`grid ${groupCols} gap-2 mb-3`}>
          {[
            ["🏝️", "Villa TreVille", "5 nights · sleeps 8"],
            ["🍽️", "Il San Pietro ×2", "Michelin dining"],
            ["🚁", "Transfers", "Naples ⇄ coast"],
          ].map(([e, t, s]) => (
            <div key={t} className="flex items-center gap-2.5 rounded-[10px] px-3 py-2" style={{ background: PM.bg, border: `1px solid ${PM.line}` }}>
              <span className="text-[1rem]" aria-hidden>{e}</span>
              <div>
                <div className="text-[0.75rem] font-semibold leading-tight" style={{ color: PM.text }}>{t}</div>
                <div className="text-[0.64rem]" style={{ color: PM.muted }}>{s}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex -space-x-2">
            {["#BFE2FF", "#FFD8B5", "#B9EFC9", "#DCD4FF", "#FFC9D6"].map((c, i) => (
              <span key={i} className="h-6 w-6 rounded-full border-2 flex items-center justify-center text-[0.55rem] font-bold" style={{ background: c, borderColor: PM.elev, color: PM.bg }}>
                {["A", "M", "J", "K", "L"][i]}
              </span>
            ))}
            <span className="h-6 w-6 rounded-full border-2 flex items-center justify-center text-[0.55rem] font-bold" style={{ background: PM.card, borderColor: PM.elev, color: PM.muted }}>+1</span>
          </div>
          <button className="rounded-[9px] text-[0.78rem] font-bold px-4 py-2 text-white" style={{ background: PM.green }}>Confirm 6 spots</button>
        </div>
      </div>
    </div>
  );
}

function Concierge() {
  return (
    <div className="absolute bottom-3 right-3 flex items-center gap-2">
      <Badge n={6} />
      <div className="flex items-center gap-2 rounded-full pl-3 pr-3.5 py-2 shadow-lg" style={{ background: PM.blue }}>
        <span aria-hidden className="text-[0.9rem]">💬</span>
        <span className="text-[0.76rem] font-bold text-white">Concierge</span>
      </div>
    </div>
  );
}

function BrowserFrame() {
  return (
    <div className="relative rounded-[20px] border border-line shadow-md overflow-hidden" style={{ background: PM.bg }}>
      <div className="relative flex items-center gap-3 px-4 py-2.5" style={{ background: "#12162b", borderBottom: `1px solid ${PM.line}` }}>
        <Badge n={1} className="absolute top-2 left-3" />
        <div className="flex gap-1.5 pl-7">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#ff5f57" }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#febc2e" }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#28c840" }} />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="text-[0.72rem] rounded-full px-3 py-1" style={{ color: PM.muted, background: PM.bg, border: `1px solid ${PM.line}` }}>polymarket.com</div>
        </div>
        <span className="text-[0.6rem] font-semibold uppercase tracking-wide hidden sm:block" style={{ color: PM.dim }}>SDK / microsite</span>
      </div>
      <AppBody variant="web" />
      <div className="h-14" />
      <Concierge />
    </div>
  );
}

function PhoneFrame() {
  return (
    <div className="flex justify-center">
      <div className="relative rounded-[46px] p-2.5 shadow-lg" style={{ background: "#0a0a0a", width: 384, maxWidth: "100%" }}>
        <div className="relative rounded-[38px] overflow-hidden" style={{ background: PM.bg, height: 720 }}>
          <Badge n={1} className="absolute top-3 left-3" />
          {/* status bar + dynamic island */}
          <div className="relative flex items-center justify-between px-6 pt-3 pb-1" style={{ color: PM.text }}>
            <span className="text-[0.72rem] font-semibold pl-6">9:41</span>
            <div className="absolute left-1/2 -translate-x-1/2 top-2.5 h-6 w-24 rounded-full" style={{ background: "#000" }} />
            <span className="flex items-center gap-1.5">
              <span className="text-[0.62rem] font-semibold">5G</span>
              <span className="inline-block rounded-[3px] border" style={{ width: 20, height: 10, borderColor: PM.muted, position: "relative" }}>
                <span className="absolute inset-[1.5px] right-[5px] rounded-[1px]" style={{ background: PM.text }} />
              </span>
            </span>
          </div>
          {/* scrollable app */}
          <div className="overflow-y-auto" style={{ height: 680 }}>
            <AppBody variant="phone" />
            <div className="h-16" />
          </div>
          <Concierge />
        </div>
      </div>
    </div>
  );
}

const LEGEND: [number, string, string][] = [
  [1, "Web SDK", "renders the tenant-branded shell: microsite or embedded widget"],
  [2, "Members API", "identity, tier, and points balance"],
  [3, "Experiences API", "search + catalog filtering"],
  [4, "Drops API · Personalization", "the personalized feed and its ranking"],
  [5, "Provider Graph (tiers)", "gates what a member is allowed to see"],
  [6, "Front Chat SDK", "the concierge launcher: human-in-the-loop service"],
  [7, "Proposals + Bookings API", "the group hold-and-confirm booking flow"],
];

export function ExperienceMockup() {
  const [view, setView] = useState<"web" | "phone">("web");
  return (
    <div>
      {/* Toggle */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex items-center gap-0.5 rounded-[999px] bg-[rgba(0,0,0,0.06)] p-1">
          {(["web", "phone"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={
                "rounded-[999px] px-4 py-1.5 text-[0.82rem] font-semibold transition-colors " +
                (view === v ? "bg-ink text-white" : "text-ink-soft hover:bg-[rgba(0,0,0,0.06)]")
              }
            >
              {v === "web" ? "Desktop" : "iPhone"}
            </button>
          ))}
        </div>
      </div>

      {view === "web" ? <BrowserFrame /> : <PhoneFrame />}

      {/* SDK callout legend */}
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5">
        {LEGEND.map(([n, name, desc]) => (
          <div key={n} className="flex items-start gap-2.5">
            <span className="mt-0.5 inline-flex items-center justify-center h-5 w-5 rounded-full text-[0.68rem] font-bold text-white shrink-0" style={{ background: PM.blue }}>{n}</span>
            <p className="text-[0.82rem] text-ink-soft leading-snug">
              <span className="font-semibold text-ink">{name}</span>: {desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
