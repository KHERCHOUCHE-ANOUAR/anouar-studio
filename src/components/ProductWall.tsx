import Image from "next/image";
import { PRODUCTS, type Product } from "@/data/products";

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

function Screen({ p, priority }: { p: Product; priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_20px_50px_-30px_rgb(0_0_0/0.5)]">
      <div className="flex items-center gap-2 border-b border-ink/10 bg-paper px-4 py-2.5" aria-hidden>
        <span className="size-2.5 rounded-full bg-ink/15" />
        <span className="size-2.5 rounded-full bg-ink/15" />
        <span className="size-2.5 rounded-full bg-ink/15" />
        <span className="ml-3 truncate rounded-full bg-ink/5 px-3 py-0.5 font-mono text-[11px] text-muted">{p.demoUrl ? host(p.demoUrl) : p.repoPrivate ? `${p.slug} · private repository` : host(p.repoUrl)}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        {p.screenshot ? (
          <Image
            src={p.screenshot}
            alt={`${p.name} — screenshot of the live product`}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="shot object-cover object-top"
          />
        ) : (
          <div className="shot absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center" style={{ background: `radial-gradient(120% 90% at 20% 0%, ${p.accent}22, transparent 60%), radial-gradient(90% 80% at 100% 100%, ${p.accent}33, transparent 55%), #fffcf6` }}>
            <span className="display text-6xl sm:text-7xl" style={{ color: p.accent }} aria-hidden>
              {p.name.split(" ")[0].toLowerCase()}.
            </span>
            <span className="rounded-full border border-ink/10 bg-white/80 px-3 py-1 text-xs text-muted">Live screens landing soon — the code is already public</span>
          </div>
        )}
      </div>
    </div>
  );
}

function Links({ p }: { p: Product }) {
  return (
    <div className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
      {p.demoUrl && (
        <a href={p.demoUrl} className="rounded-full bg-ink px-4 py-2 text-cream" rel="noopener" aria-label={`${p.name} live demo (opens external site)`}>
          Live demo <span aria-hidden>↗</span>
        </a>
      )}
      {p.repoPrivate ? (
        <span className="rounded-full border border-ink/15 px-4 py-2 font-normal text-muted">
          <span aria-hidden>🔒</span> Private code · walkthrough on request
        </span>
      ) : (
        <a href={p.repoUrl} className="rounded-full border border-ink/20 px-4 py-2 hover:bg-ink/5" rel="noopener" aria-label={`${p.name} source code on GitHub`}>
          GitHub <span aria-hidden>↗</span>
        </a>
      )}
    </div>
  );
}

function Meta({ p, big }: { p: Product; big?: boolean }) {
  return (
    <>
      <p className="eyebrow flex items-center gap-2 text-muted">
        <span className="size-2 rounded-full" style={{ background: p.accent }} aria-hidden />
        {p.category}
      </p>
      <h3 className={`display mt-3 ${big ? "text-5xl sm:text-6xl" : "text-4xl"}`}>
        {p.name}
        <span className="ml-3 align-middle font-sans text-sm font-normal tracking-normal text-muted">“{p.meaning}”</span>
      </h3>
      <p className={`mt-3 text-ink/75 ${big ? "max-w-xl text-lg" : "text-[15px]"}`}>{p.oneLiner}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5 text-xs" aria-label={`${p.name} highlights`}>
        {p.highlights.map((h) => (
          <li key={h} className={`rounded-full px-2.5 py-1 ${p.pastel}`}>{h}</li>
        ))}
      </ul>
    </>
  );
}

function PlaybookCard({ p }: { p: Product }) {
  return (
    <article className="reveal lift grid gap-8 rounded-[2rem] bg-lime p-6 text-ink sm:p-8 lg:col-span-6 lg:grid-cols-2 lg:items-center">
      <div>
        <Meta p={p} big />
        <Links p={p} />
      </div>
      <figure className="overflow-hidden rounded-2xl bg-ink font-mono text-[13px] leading-relaxed text-cream shadow-[0_20px_50px_-30px_rgb(0_0_0/0.6)]">
        <figcaption className="flex items-center gap-2 border-b border-cream/10 px-4 py-2.5 text-[11px] text-cream/50">
          <span className="size-2.5 rounded-full bg-cream/20" aria-hidden />
          <span className="size-2.5 rounded-full bg-cream/20" aria-hidden />
          <span className="size-2.5 rounded-full bg-cream/20" aria-hidden />
          <span className="ml-3">a guard hook doing its job</span>
        </figcaption>
        <pre className="overflow-x-auto p-5 whitespace-pre-wrap">
          <span className="text-cream/50">$</span> claude <span className="text-lime">&quot;ship it — apply terraform to prod&quot;</span>
          {"\n"}
          <span className="text-blush">✖ Blocked by .claude/hooks/guard-bash.py:</span>
          {"\n  "}prod applies go through CI + approval.
          {"\n\n"}
          <span className="text-cream/50">$</span> claude <span className="text-lime">&quot;done?&quot;</span>
          {"\n"}
          <span className="text-mint">✔ quality gate: pnpm lint && pnpm test --run</span>
          {"\n  "}lint ✓  tests ✓  — ok to stop
        </pre>
      </figure>
    </article>
  );
}

export function ProductWall() {
  const [lead, ...rest] = PRODUCTS.filter((p) => p.slug !== "agentic-engineering-playbook");
  const playbook = PRODUCTS.find((p) => p.slug === "agentic-engineering-playbook");
  return (
    <section id="products" aria-labelledby="products-title" className="on-dark bg-ink py-24 text-cream sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow text-cream/60">The products</p>
            <h2 id="products-title" className="display mt-4 text-6xl sm:text-8xl">
              A studio, <br className="hidden sm:block" />
              not a slide deck.
            </h2>
          </div>
          <p className="text-lg text-cream/70 lg:col-span-4">
            Each product is a real, open-source system you can click through and read: an agent with an explicit state machine, an eval suite, tests, Docker and IaC — the same standards I bring to client work.
          </p>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-6">
          {lead && (
            <article className="reveal lift grid gap-8 rounded-[2rem] bg-paper p-6 text-ink sm:p-8 lg:col-span-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <Screen p={lead} priority />
              </div>
              <div className="lg:col-span-5">
                <Meta p={lead} big />
                <Links p={lead} />
              </div>
            </article>
          )}
          {rest.map((p) => (
            <article key={p.slug} className="reveal lift flex flex-col rounded-[2rem] bg-paper p-6 text-ink sm:p-7 lg:col-span-3 xl:col-span-3">
              <Screen p={p} />
              <div className="mt-7 flex flex-1 flex-col">
                <Meta p={p} />
                <div className="mt-auto">
                  <Links p={p} />
                </div>
              </div>
            </article>
          ))}
          {playbook && <PlaybookCard p={playbook} />}
        </div>
      </div>
    </section>
  );
}
