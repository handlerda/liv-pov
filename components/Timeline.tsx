import { KIND_META } from "@/lib/kinds";
import type { TimelineStep } from "@/lib/types";

export function Timeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <div className="overflow-x-auto -mx-1 px-1">
      <ol className="flex flex-col lg:flex-row gap-4 lg:gap-0 min-w-full">
        {steps.map((s, i) => {
          const m = KIND_META[s.kind];
          const last = i === steps.length - 1;
          return (
            <li key={i} className="flex-1 flex lg:flex-col items-stretch gap-3">
              <div
                className="relative bg-card rounded-[16px] border border-line shadow-sm p-4 flex-1 lg:mx-1.5"
                style={{ borderTopColor: m.stroke, borderTopWidth: 3 }}
              >
                <div
                  className="inline-flex items-center gap-1.5 rounded-[999px] px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wide mb-2"
                  style={{ background: m.fill, color: m.text }}
                >
                  {s.phase}
                </div>
                <div className="font-heading font-bold text-[1.02rem] text-ink leading-tight mb-1.5">
                  {s.title}
                </div>
                <p className="text-[0.83rem] text-ink-soft leading-snug mb-3">{s.detail}</p>
                <div className="text-[0.72rem] text-muted border-t border-line pt-2">
                  <span className="font-semibold" style={{ color: m.stroke }}>
                    Unlocks →{" "}
                  </span>
                  {s.unlocks}
                </div>
              </div>
              {!last && (
                <div className="hidden lg:flex items-center justify-center text-muted text-lg shrink-0 -mx-1">
                  →
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
