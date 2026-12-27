import Image from "next/image";
import { PRODUCTS, type Product } from "@/data/products";

/** The product's own first screen, sitting on its panel colour and cropped by the bottom edge. */
function Screen({ p, sizes }: { p: Product; sizes: string }) {
  return (
    <div className={`overflow-hidden px-6 pt-6 sm:px-9 sm:pt-9 ${p.pastel}`}>
      <div className="relative aspect-[16/9.4] overflow-hidden rounded-t-2xl bg-white shadow-[0_20px_50px_-20px_rgb(0_0_0/0.45)]">
        {p.screenshot && <Image src={p.screenshot} alt={`${p.name}, first screen of the product`} fill sizes={sizes} className="shot object-cover object-top" />}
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
          Private code, walkthrough on request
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
      <ul className="mt-5 space-y-2 text-[15px]" aria-label={`${p.name} highlights`}>
        {p.highlights.map((h) => (
          <li key={h} className="flex gap-2.5">
            <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0" fill="none" stroke={p.accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 8.5l3.2 3.2L13 5" /></svg>
            {h}
          </li>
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
            Each product is a working system: an agent with an explicit state machine, an eval suite, tests, Docker and infrastructure as code. The same standards I bring to client work.
          </p>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-6">
          {lead && (
            <article className="reveal lift grid overflow-hidden rounded-[2rem] bg-paper text-ink lg:col-span-6 lg:grid-cols-12">
              <div className={`flex flex-col justify-end lg:col-span-7 ${lead.pastel}`}><Screen p={lead} sizes="(min-width: 1024px) 55vw, 100vw" /></div>
              <div className="p-6 sm:p-9 lg:col-span-5 lg:self-center">
                <Meta p={lead} big />
                <Links p={lead} />
              </div>
            </article>
          )}
          {rest.map((p) => (
            <article key={p.slug} className="reveal lift flex flex-col overflow-hidden rounded-[2rem] bg-paper text-ink lg:col-span-3">
              <Screen p={p} sizes="(min-width: 1024px) 45vw, 100vw" />
              <div className="flex flex-1 flex-col p-6 sm:p-9">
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
