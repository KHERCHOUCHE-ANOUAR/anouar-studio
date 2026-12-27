"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/data/site";

const NAV = [
  ["Products", "#products"],
  ["Scope a project", "#scope"],
  ["Services", "#services"],
  ["Track record", "#track-record"],
  ["FAQ", "#faq"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4">
      <div className="mx-auto max-w-5xl rounded-[1.75rem] bg-white/80 shadow-[0_10px_40px_-25px_rgb(20_20_30/0.6)] backdrop-blur-xl">
      <div className="flex items-center justify-between gap-6 py-2 pl-5 pr-2">
        <a href="#top" className="display text-[1.6rem]" aria-label="anouar.studio — back to top">
          anouar.studio
        </a>
        <nav aria-label="Primary" className="flex items-center gap-2 text-sm font-medium lg:gap-6">
          <ul className="hidden items-center gap-6 lg:flex">
            {NAV.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="text-ink/75 transition-colors hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a href={SITE.links.upwork} className="whitespace-nowrap rounded-full bg-ink px-4 py-2.5 text-cream transition-transform hover:-translate-y-0.5" rel="noopener">
            <span className="hidden sm:inline">Hire me on </span>Upwork <span aria-hidden>↗</span>
          </a>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="grid size-11 place-items-center rounded-full border border-ink/15 lg:hidden">
            <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 7h14M3 13h14" />}
            </svg>
          </button>
        </nav>
      </div>
      {open && (
        <ul id="mobile-menu" className="px-5 pb-3 lg:hidden">
          {NAV.map(([label, href]) => (
            <li key={href} className="border-t border-ink/10">
              <a href={href} onClick={() => setOpen(false)} className="display block py-3.5 text-2xl">{label}</a>
            </li>
          ))}
        </ul>
      )}
      </div>
    </header>
  );
}
