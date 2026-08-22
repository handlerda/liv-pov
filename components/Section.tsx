import type { ReactNode } from "react";

type BgVariant = "paper" | "mint" | "mint-soft" | "cream";

const BG_CLASS: Record<BgVariant, string> = {
  paper: "",
  mint: "bg-mint",
  "mint-soft": "bg-mint-soft",
  cream: "bg-cream",
};

export function Section({
  children,
  bg = "paper",
  id,
  className = "",
}: {
  children: ReactNode;
  bg?: BgVariant;
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`${BG_CLASS[bg]} ${className}`}>
      <div className="mx-auto max-w-[var(--container-page)] px-5 sm:px-8 py-14 sm:py-20">
        {children}
      </div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block eyebrow bg-[rgba(0,0,0,0.05)] rounded-[999px] px-3.5 py-1.5">
      {children}
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
}) {
  return (
    <div className="max-w-[760px]">
      {eyebrow && <div className="mb-4"><Eyebrow>{eyebrow}</Eyebrow></div>}
      <h2 className="font-heading font-bold text-ink text-[clamp(1.8rem,3.4vw,2.9rem)]">
        {title}
      </h2>
      {lead && <p className="lead mt-4">{lead}</p>}
    </div>
  );
}

export function Card({
  children,
  className = "",
  accent,
}: {
  children: ReactNode;
  className?: string;
  accent?: string;
}) {
  return (
    <div
      className={`bg-card rounded-[22px] border border-line shadow-sm p-6 sm:p-7 ${className}`}
      style={accent ? { borderTopColor: accent, borderTopWidth: 3 } : undefined}
    >
      {children}
    </div>
  );
}

export function ColHeading({ children }: { children: ReactNode }) {
  return (
    <div className="text-[0.78rem] font-bold uppercase tracking-[0.08em] text-ink-soft mb-3">
      {children}
    </div>
  );
}
