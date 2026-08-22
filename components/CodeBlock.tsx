import type { ReactNode } from "react";

// A tactical code/pseudocode block. Light, on-brand, horizontally scrollable.
export function CodeBlock({
  filename,
  lang,
  children,
}: {
  filename?: string;
  lang?: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-[14px] border border-line overflow-hidden bg-[#0f1115] shadow-sm my-4">
      {(filename || lang) && (
        <div className="flex items-center justify-between px-4 py-2 border-b border-[rgba(255,255,255,0.08)]">
          <span className="text-[0.78rem] font-mono text-[#c8cdd6]">{filename}</span>
          {lang && (
            <span className="text-[0.68rem] font-mono uppercase tracking-wide text-[#7c8494]">
              {lang}
            </span>
          )}
        </div>
      )}
      <pre className="overflow-x-auto px-4 py-3.5 text-[0.8rem] leading-[1.65] font-mono text-[#dfe3ea]">
        <code>{children}</code>
      </pre>
    </div>
  );
}
