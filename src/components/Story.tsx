const STATS = [
  { value: "PhD", label: "in artificial intelligence" },
  { value: "5+", label: "years shipping AI in regulated industries" },
  { value: "6", label: "agentic products, built and tested" },
  { value: "4", label: "peer-reviewed publications" },
];

const TEXT = [
  "A demo answers a question. An agent at work reads the message, checks the rules, does the task and leaves a record of why.",
  "I build that second kind. In aerospace, pharma, energy and legal, I have put AI where a wrong answer costs something, and learned what has to be decided by code.",
];

/** The words come into focus as they are scrolled through. Without scroll timelines they are simply there. */
export function Story() {
  const words = TEXT.map((p) => p.split(" "));
  const total = words.flat().length;
  return (
    <section aria-labelledby="story-title" className="mx-auto max-w-7xl px-6 pb-24 pt-28 sm:pb-32 sm:pt-44">
      <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[14rem_1fr]">
        <h2 id="story-title" className="pill h-fit w-fit">Why agents</h2>
        <div className="sharpen capped max-w-4xl space-y-9 pl-7 sm:pl-10">
          {words.map((ws, p) => {
            const before = words.slice(0, p).flat().length;
            return (
              <p key={p} className="display text-[1.9rem] leading-[1.16] sm:text-[3.1rem] sm:leading-[1.1]">
                {ws.map((w, i) => <span key={i}><span className="w" style={{ ["--i" as string]: ((before + i) / total).toFixed(3) }}>{w}</span> </span>)}
              </p>
            );
          })}
        </div>
      </div>
      <dl className="mt-24 grid grid-cols-2 gap-x-6 gap-y-10 lg:ml-[16.5rem] lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 max-w-44 text-[15px] text-muted">{s.label}</dt>
            <dd className="display text-6xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
