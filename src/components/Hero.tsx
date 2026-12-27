const STATS = [
  { value: "PhD", label: "in artificial intelligence" },
  { value: "5+", label: "years shipping AI in regulated industries" },
  { value: "6", label: "open-source agentic products" },
  { value: "4", label: "peer-reviewed publications" },
];

const TICKER = ["Agentic systems", "RAG & knowledge assistants", "Document intelligence", "Multi-agent orchestration", "LLMOps on Azure", "Evaluation & guardrails", "Computer vision", "Claude Code & Copilot"];

export function Hero() {
  return (
    <>
      <section id="top" aria-labelledby="hero-title" className="mx-auto max-w-7xl px-6 pb-16 pt-14 sm:pt-20">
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

        <h1 id="hero-title" className="display mt-10 text-[clamp(3rem,10.5vw,10.5rem)]">
          <span className="rise block" style={{ animationDelay: "80ms" }}>I build AI agents</span>
          <span className="rise block" style={{ animationDelay: "200ms" }}>
            that do <span className="mark">real work.</span>
          </span>
        </h1>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="rise lg:col-span-6" style={{ animationDelay: "320ms" }}>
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
          <dl className="rise grid grid-cols-2 gap-px self-end overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 lg:col-span-5 lg:col-start-8" style={{ animationDelay: "440ms" }}>
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse bg-paper p-5 sm:p-6">
                <dt className="mt-1 text-sm text-muted">{s.label}</dt>
                <dd className="display text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="overflow-hidden border-y border-ink bg-ink py-5 text-cream" aria-hidden>
        <div className="marquee flex w-max gap-10 whitespace-nowrap">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="display flex items-center gap-10 text-3xl">
              {t}
              <span className="text-lime">✺</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
