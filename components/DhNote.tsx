import type { ReactNode } from "react";

// A [DH] margin note: Davis Handler's commentary, in the deck's handwritten accent voice.
export function DhNote({ children }: { children: ReactNode }) {
  return (
    <aside className="relative rounded-[14px] bg-pro-fill/60 border border-pro/30 pl-4 pr-5 py-4 my-2">
      <div className="flex items-center gap-2 mb-1">
        <span className="inline-flex items-center justify-center rounded-[6px] bg-pro text-white text-[0.7rem] font-bold px-1.5 py-0.5 tracking-wide">
          DH
        </span>
        <span className="eyebrow" style={{ color: "var(--color-pro)" }}>
          Where I&rsquo;d focus
        </span>
      </div>
      <p className="text-[0.98rem] leading-relaxed text-ink-soft">
        {children}
      </p>
    </aside>
  );
}
