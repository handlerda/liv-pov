import { KIND_META, LEGEND_ORDER } from "@/lib/kinds";
import type { NodeKind } from "@/lib/types";

export function LegendKey({
  only,
  className = "",
}: {
  only?: NodeKind[];
  className?: string;
}) {
  const kinds = only ?? LEGEND_ORDER;
  return (
    <div className={`flex flex-wrap gap-x-4 gap-y-2 ${className}`}>
      {kinds.map((k) => {
        const m = KIND_META[k];
        return (
          <span key={k} className="inline-flex items-center gap-2 text-[0.76rem] text-ink-soft">
            <span
              className="inline-block h-3 w-3 rounded-[3px] border"
              style={{ background: m.fill, borderColor: m.stroke }}
            />
            {m.label}
          </span>
        );
      })}
    </div>
  );
}
