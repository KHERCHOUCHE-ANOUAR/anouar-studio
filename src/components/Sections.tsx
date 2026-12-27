import { CREDENTIALS, FAQ, PROCESS, SERVICES, TRACK_RECORD } from "@/data/content";
import { SITE } from "@/data/site";

function SectionHead({ id, eyebrow, title, intro, dark }: { id: string; eyebrow: string; title: React.ReactNode; intro?: string; dark?: boolean }) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <p className={`eyebrow ${dark ? "text-cream/60" : "text-muted"}`}>{eyebrow}</p>
        <h2 id={id} className="display mt-4 text-6xl sm:text-8xl">{title}</h2>
      </div>
      {intro && <p className={`text-lg lg:col-span-4 ${dark ? "text-cream/70" : "text-ink/75"}`}>{intro}</p>}
    </div>
  );
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
      <SectionHead id="services-title" eyebrow="Services" title="What I can do for you." intro="Senior, hands-on, end to end: from the first architecture sketch to the dashboard that tells you it is still working six months later." />
      <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <li key={s.title} className={`reveal flex min-h-64 flex-col rounded-[2rem] p-7 ${s.color} ${s.color === "bg-white" ? "border border-ink/10" : ""}`}>
            <p className="font-mono text-sm text-ink/60">0{i + 1}</p>
            <h3 className="display mt-auto pt-10 text-3xl">{s.title}</h3>
            <p className="mt-3 text-[15px] text-ink/75">{s.outcome}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function TrackRecord() {
  return (
    <section id="track-record" aria-labelledby="track-title" className="border-t border-ink/10 bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead
          id="track-title"
          eyebrow="Track record"
          title={<>Shipped where it <span className="mark">has to be right.</span></>}
          intro="Aerospace, pharma, energy, legal: systems in production under real constraints. Client names stay confidential — sectors and numbers only."
        />
        <ol className="mt-16 divide-y divide-ink/10 border-y border-ink/10">
          {TRACK_RECORD.map((c) => (
            <li key={c.sector} className="reveal grid gap-6 py-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <p className="eyebrow text-muted">{c.sector}</p>
                <h3 className="display mt-3 text-3xl sm:text-4xl">{c.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-1.5 text-xs" aria-label="Techniques">
                  {c.tags.map((t) => <li key={t} className="rounded-full border border-ink/15 px-2.5 py-1">{t}</li>)}
                </ul>
              </div>
              <ul className="space-y-2 text-[15px] text-ink/80 lg:col-span-4">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-3"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-ink" />{p}</li>
                ))}
              </ul>
              <div className="lg:col-span-3 lg:text-right">
                {c.stat && (
                  <>
                    <p className="display text-6xl sm:text-7xl">{c.stat.value}</p>
                    <p className="mt-2 text-sm text-muted">{c.stat.label}</p>
                  </>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Credentials() {
  return (
    <section aria-labelledby="cred-title" className="mx-auto max-w-7xl px-6 py-24">
      <h2 id="cred-title" className="sr-only">Credentials</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="reveal rounded-[2rem] bg-ink p-7 text-cream">
          <p className="eyebrow text-cream/60">Education</p>
          <ul className="mt-6 space-y-5">
            {CREDENTIALS.education.map((e) => (
              <li key={e.title}><p className="display text-2xl">{e.title}</p><p className="mt-1 text-sm text-cream/60">{e.detail}</p></li>
            ))}
          </ul>
        </div>
        <div className="reveal rounded-[2rem] bg-sky p-7">
          <p className="eyebrow text-ink/60">Microsoft certified</p>
          <ul className="mt-6 space-y-4">
            {CREDENTIALS.certifications.map((c) => (
              <li key={c.code}><p className="display text-3xl">{c.code}</p><p className="text-sm text-ink/70">{c.title}</p></li>
            ))}
          </ul>
        </div>
        <div className="reveal rounded-[2rem] bg-lilac p-7">
          <p className="eyebrow text-ink/60">Peer-reviewed</p>
          <ul className="mt-6 space-y-2">
            {CREDENTIALS.publications.map((p) => <li key={p} className="display text-3xl">{p}</li>)}
          </ul>
        </div>
        <div className="reveal rounded-[2rem] bg-blush p-7">
          <p className="eyebrow text-ink/60">Works in</p>
          <ul className="mt-6 space-y-2">
            {CREDENTIALS.languages.map((l) => <li key={l} className="display text-3xl">{l}</li>)}
          </ul>
          <p className="mt-6 text-sm text-ink/70">Remote, worldwide — async-first, with a weekly demo.</p>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="on-dark bg-forest py-24 text-cream sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead id="process-title" dark eyebrow="Process" title="Small steps, real data, every week." intro="You see working software on your own data within the first month — and you can stop after any phase with something useful in hand." />
        <ol className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((s, i) => (
            <li key={s.n} className="reveal relative rounded-[2rem] border border-cream/15 p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-lime">{s.n}</span>
                <span className="rounded-full bg-cream/10 px-3 py-1 text-xs">{s.duration}</span>
              </div>
              <h3 className="display mt-10 text-4xl">{s.title}</h3>
              <p className="mt-3 text-[15px] text-cream/70">{s.body}</p>
              {i < PROCESS.length - 1 && <span aria-hidden className="absolute -right-3 top-1/2 z-10 hidden size-6 -translate-y-1/2 items-center justify-center rounded-full bg-lime text-xs text-ink lg:flex">→</span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-muted">FAQ</p>
          <h2 id="faq-title" className="display mt-4 text-6xl">Good questions.</h2>
        </div>
        <div className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-8">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                <h3 className="display text-2xl sm:text-3xl">{f.q}</h3>
                <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full border border-ink/15 text-xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const links = [
    { label: "Hire me on Upwork", href: SITE.links.upwork, cls: "bg-lime text-ink" },
    { label: "LinkedIn", href: SITE.links.linkedin, cls: "border border-cream/30 hover:bg-cream/10" },
    { label: "GitHub", href: SITE.links.github, cls: "border border-cream/30 hover:bg-cream/10" },
  ];
  return (
    <>
    <section id="contact" aria-labelledby="contact-title" className="on-dark bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
        <p className="eyebrow text-cream/60">Contact</p>
        <h2 id="contact-title" className="display mt-6 max-w-5xl text-[clamp(3.2rem,8vw,8rem)]">
          Got a process that should <span className="text-lime">run itself?</span>
        </h2>
        <p className="mt-8 max-w-xl text-lg text-cream/70">
          Send me a message with a few lines about the problem — or paste the proposal from the scoping agent.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          {links.map((l) => (
            <a key={l.label} href={l.href} rel="noopener" className={`rounded-full px-7 py-4 text-lg font-semibold transition-transform hover:-translate-y-0.5 ${l.cls}`}>
              {l.label} <span aria-hidden>↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
      <footer className="on-dark border-t border-cream/10 bg-ink text-cream">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-cream/60">
          <p>
            © 2026 Dr. Anouar Kherchouche — AI engineer &amp; architect. Code MIT; content &amp; photos © Anouar Kherchouche.
          </p>
          <p>
            Client work is described by sector only. <a href={SITE.links.repo} className="underline underline-offset-2 hover:text-cream">Source of this site ↗</a>
          </p>
        </div>
      </footer>
    </>
  );
}
