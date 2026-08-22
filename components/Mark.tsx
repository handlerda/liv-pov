// The MarginWise brand mark: a yellow rounded square holding a serif "M".
export function Mark({ size = 34 }: { size?: number }) {
  return (
    <span
      aria-hidden
      className="inline-flex items-center justify-center rounded-[6px] shrink-0"
      style={{
        width: size,
        height: size,
        background: "var(--color-yellow)",
      }}
    >
      <span
        className="font-heading font-bold text-ink leading-none"
        style={{ fontSize: size * 0.62 }}
      >
        M
      </span>
    </span>
  );
}
