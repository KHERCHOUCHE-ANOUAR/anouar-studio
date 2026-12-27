import Image from "next/image";
import { PRODUCTS, type Product } from "@/data/products";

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

function Meta({ p }: { p: Product }) {
  return (
    <>
      <p className="pill w-fit">{p.category}</p>
      <h3 className="display mt-6 text-6xl sm:text-7xl">{p.name}</h3>
      <p className="mt-2 text-muted">Arabic for “{p.meaning}”</p>
      <div className="capped mt-7 space-y-5 pl-7">
        <p className="display text-[1.6rem] leading-[1.2]">{p.oneLiner}</p>
        <ul className="space-y-1.5 text-[15px] text-muted" aria-label={`${p.name} highlights`}>
          {p.highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
      </div>
    </>
  );
}

/** One product per chapter: its real first screen on its own colour, then what it does. */
function Chapter({ p, flip }: { p: Product; flip: boolean }) {
  return (
    <article className="grid items-center gap-x-14 gap-y-9 lg:grid-cols-12">
      <div className={`lift field field-${p.slug} overflow-hidden rounded-[2rem] pl-6 pt-10 sm:pl-14 sm:pt-20 lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <div className="relative aspect-[16/11] overflow-hidden rounded-tl-2xl bg-white shadow-[0_30px_70px_-25px_rgb(20_20_30/0.55)]">
          {p.screenshot && <Image src={p.screenshot} alt={`${p.name}, first screen of the product`} fill sizes="(min-width: 1024px) 60vw, 100vw" className="shot object-cover object-left-top" />}
        </div>
      </div>
      <div className="lg:col-span-5">
        <Meta p={p} />
        <Links p={p} />
      </div>
    </article>
  );
}

function Playbook({ p }: { p: Product }) {
  return (
    <article className="field field-playbook grid gap-10 rounded-[2rem] p-7 sm:p-14 lg:grid-cols-2 lg:items-center">
      <div>
        <p className="pill w-fit">{p.category}</p>
        <h3 className="display mt-6 text-5xl sm:text-6xl">{p.name}</h3>
        <p className="mt-5 max-w-md text-lg">{p.oneLiner}</p>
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
  const products = PRODUCTS.filter((p) => p.screenshot);
  const playbook = PRODUCTS.find((p) => p.slug === "agentic-engineering-playbook");
  return (
    <section id="products" aria-labelledby="products-title" className="bg-white py-24 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-x-10 gap-y-6 lg:grid-cols-[14rem_1fr]">
          <p className="pill h-fit w-fit">The products</p>
          <div>
            <h2 id="products-title" className="display max-w-4xl text-5xl sm:text-8xl">Five agents, five kinds of work.</h2>
            <p className="mt-6 max-w-xl text-lg text-muted">Each one is a working system: an explicit state machine, an eval suite, tests, Docker and infrastructure as code. The same standards I bring to client work.</p>
          </div>
        </div>
        <div className="mt-20 space-y-24 sm:mt-28 sm:space-y-36">
          {products.map((p, i) => <Chapter key={p.slug} p={p} flip={i % 2 === 1} />)}
          {playbook && <Playbook p={playbook} />}
        </div>
      </div>
    </section>
  );
}
