"use client";

import { useEffect, useState } from "react";
import { NAV } from "@/data/nav";
import { Mark } from "./Mark";

export function TopBar() {
  const [active, setActive] = useState<string>(NAV[0].href.slice(1));

  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 no-print hidden lg:block">
      <div className="backdrop-blur-xl bg-[rgba(251,251,251,0.85)] border-b border-line">
        <div className="mx-auto max-w-[var(--container-page)] px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <Mark size={30} />
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-heading font-bold text-[0.98rem] text-ink">
                Davis Handler
              </span>
              <span className="text-[0.66rem] text-muted tracking-wide mt-0.5">
                A technical POV on NewCo · for Liv
              </span>
            </span>
          </a>

          <nav className="flex items-center gap-0.5 rounded-[999px] bg-[rgba(0,0,0,0.05)] p-1 overflow-x-auto">
            {NAV.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={
                    "whitespace-nowrap rounded-[999px] px-3.5 py-1.5 text-[0.82rem] font-semibold transition-colors " +
                    (isActive
                      ? "bg-ink text-white"
                      : "text-ink-soft hover:bg-[rgba(0,0,0,0.06)]")
                  }
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <form method="POST" action="/api/logout" className="shrink-0 hidden md:block">
            <button
              type="submit"
              className="text-[0.78rem] text-muted hover:text-ink transition-colors"
            >
              Sign out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
