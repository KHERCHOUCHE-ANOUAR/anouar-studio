import Image from "next/image";
import { PRODUCTS } from "@/data/products";

const STATS = [
  { value: "PhD", label: "in artificial intelligence" },
  { value: "5+", label: "years shipping AI in regulated industries" },
  { value: "6", label: "agentic products, built and tested" },
  { value: "4", label: "peer-reviewed publications" },
];

const TICKER = ["Agentic systems", "RAG & knowledge assistants", "Document intelligence", "Multi-agent orchestration", "LLMOps on Azure", "Evaluation & guardrails", "Computer vision", "Claude Code & Copilot"];

const SHOTS = [
  { slug: "raya", cls: "left-0 top-12 w-[62%] -rotate-3" },
  { slug: "waraq", cls: "right-0 top-0 w-[62%] rotate-2" },
  { slug: "mawid", cls: "left-[14%] top-[34%] w-[72%]" },
];

/** Three of the products, rising out of the ticker: the work is visible before the first scroll. */
function Collage() {
  return (
    <a href="#products" aria-label="See the products" className="rise relative block aspect-[16/11] lg:col-span-7 lg:-mb-10" style={{ animationDelay: "440ms" }}>
      {SHOTS.map(({ slug, cls }) => {
        const p = PRODUCTS.find((x) => x.slug === slug);
        if (!p?.screenshot) return null;
        return (
          <span key={slug} className={`absolute block overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_30px_60px_-30px_rgb(0_0_0/0.55)] ${cls}`}>
            <Image src={p.screenshot} alt="" width={1440} height={900} priority sizes="(min-width: 1024px) 40vw, 70vw" className="h-auto w-full" />
          </span>
        );
      })}
    </a>
  );
}

export function Hero() {
  return (
    <>
      <section id="top" aria-labelledby="hero-title" className="mx-auto max-w-7xl overflow-x-clip px-6 pt-10 sm:pt-12">
        <div className="rise flex flex-wrap items-center justify-between gap-3 text-sm">
          <p className="flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-1.5">
            <span className="relative flex size-2.5" aria-hidden>
              <span className="absolute inline-flex size-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
            </span>
            Dr. Anouar Kherchouche · AI engineer &amp; architect<span className="hidden sm:inline"> · taking new projects</span>
          </p>
          <p className="eyebrow hidden text-muted sm:block">Agentic AI studio · remote, worldwide</p>
        </div>

        <h1 id="hero-title" className="display mt-8 text-[clamp(3rem,9.2vw,9rem)]">
          <span className="rise block" style={{ animationDelay: "80ms" }}>I build AI agents</span>
          <span className="rise block" style={{ animationDelay: "200ms" }}>
            that do <span className="mark">real work.</span>
          </span>
        </h1>

        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="rise lg:col-span-5 lg:pb-16" style={{ animationDelay: "320ms" }}>
            <p className="text-xl leading-relaxed text-ink/80 sm:text-2xl">
              PhD in AI, 5+ years shipping AI in regulated industries — agentic systems, RAG, document intelligence and MLOps on Azure.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#scope" className="rounded-full bg-ink px-7 py-4 text-lg font-semibold text-cream transition-transform hover:-translate-y-0.5">
                Scope your project <span aria-hidden>→</span>
              </a>
              <a href="#products" className="rounded-full border border-ink/20 bg-white px-7 py-4 text-lg font-semibold transition-colors hover:bg-ink/5">
                See the products
              </a>
            </div>
          </div>
          <Collage />
        </div>
      </section>

      <div className="relative z-10 overflow-hidden border-y border-ink bg-ink py-5 text-cream" aria-hidden>
        <div className="marquee flex w-max gap-10 whitespace-nowrap">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="display flex items-center gap-10 text-3xl">
              {t}
              <span className="text-lime">✺</span>
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 bg-cream">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-6 py-14 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 max-w-52 text-muted">{s.label}</dt>
            <dd className="display text-6xl">{s.value}</dd>
          </div>
        ))}
      </dl>
      </div>
    </>
  );
}
