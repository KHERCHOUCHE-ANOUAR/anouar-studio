import { SITE } from "@/data/site";

const NAV = [
  ["Products", "#products"],
  ["Scope a project", "#scope"],
  ["Services", "#services"],
  ["Track record", "#track-record"],
  ["FAQ", "#faq"],
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <a href="#top" className="display text-2xl" aria-label="anouar.studio — back to top">
          anouar<span className="text-forest">.</span>studio
        </a>
        <nav aria-label="Primary" className="flex items-center gap-6 text-sm font-medium">
          <ul className="hidden items-center gap-6 lg:flex">
            {NAV.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="text-ink/75 transition-colors hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a href={SITE.links.upwork} className="whitespace-nowrap rounded-full bg-ink px-4 py-2 text-cream transition-transform hover:-translate-y-0.5" rel="noopener">
            <span className="hidden sm:inline">Hire me on </span>Upwork <span aria-hidden>↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
