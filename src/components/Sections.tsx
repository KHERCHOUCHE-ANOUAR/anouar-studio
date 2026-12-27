import { CREDENTIALS, FAQ, PROCESS, SERVICES, TRACK_RECORD } from "@/data/content";
import { SITE } from "@/data/site";

function SectionHead({ id, label, title, intro }: { id: string; label: string; title: React.ReactNode; intro?: string }) {
  return (
    <div className="grid gap-x-10 gap-y-6 lg:grid-cols-[14rem_1fr]">
      <p className="pill h-fit w-fit">{label}</p>
      <div>
        <h2 id={id} className="display max-w-4xl text-5xl sm:text-7xl">{title}</h2>
        {intro && <p className="mt-6 max-w-xl text-lg opacity-80">{intro}</p>}
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
      <SectionHead id="services-title" label="Services" title="What I can do for you." intro="Senior, hands-on, end to end: from the first architecture sketch to the dashboard that tells you it is still working six months later." />
      <ul className="mt-16 border-t border-ink/20 lg:ml-[16.5rem]">
        {SERVICES.map((s) => (
          <li key={s.title} className="reveal grid gap-x-10 gap-y-3 border-b border-ink/20 py-8 md:grid-cols-2">
            <h3 className="display text-3xl sm:text-4xl">{s.title}</h3>
            <p className="max-w-md text-muted">{s.outcome}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function TrackRecord() {
  return (
    <section id="track-record" aria-labelledby="track-title" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead
          id="track-title"
          label="Track record"
          title="Shipped where it has to be right."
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
        <div className="reveal field field-waraq rounded-[2rem] p-7">
          <p className="eyebrow text-ink/80">Microsoft certified</p>
          <ul className="mt-6 space-y-4">
            {CREDENTIALS.certifications.map((c) => (
              <li key={c.code}><p className="display text-3xl">{c.code}</p><p className="text-sm text-ink/70">{c.title}</p></li>
            ))}
          </ul>
        </div>
        <div className="reveal field field-maarifa rounded-[2rem] p-7">
          <p className="eyebrow text-ink/80">Peer-reviewed</p>
          <ul className="mt-6 space-y-2">
            {CREDENTIALS.publications.map((p) => <li key={p} className="display text-3xl">{p}</li>)}
          </ul>
        </div>
        <div className="reveal field field-raya rounded-[2rem] p-7">
          <p className="eyebrow text-ink/80">Works in</p>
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
    <section id="process" aria-labelledby="process-title" className="on-dark mx-3 rounded-[2.5rem] bg-ink py-24 text-cream sm:mx-5 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead id="process-title" label="Process" title="Small steps, real data, every week." intro="You see working software on your own data within the first month — and you can stop after any phase with something useful in hand." />
        <ol className="mt-16 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((s) => (
            <li key={s.n} className="reveal relative capped pl-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-lime">{s.n}</span>
                <span className="rounded-full bg-cream/10 px-3 py-1 text-xs">{s.duration}</span>
              </div>
              <h3 className="display mt-10 text-4xl">{s.title}</h3>
              <p className="mt-3 text-[15px] text-cream/70">{s.body}</p>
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
          <p className="pill w-fit">FAQ</p>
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

/** Last call and footer share one field of colour; the footer is a card resting on it. */
export function Contact() {
  return (
    <div className="field field-mawid">
      <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-7xl px-6 py-28 text-center sm:py-40">
        <h2 id="contact-title" className="display mx-auto max-w-5xl text-[clamp(3.2rem,8vw,7.5rem)]">Got a process that should run itself?</h2>
        <p className="mx-auto mt-7 max-w-xl text-lg">Send me a few lines about the problem, or paste the proposal from the scoping agent.</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <a href={SITE.links.upwork} rel="noopener" className="rounded-full bg-ink px-7 py-4 font-medium text-white transition-opacity hover:opacity-85">Hire me on Upwork <span aria-hidden>↗</span></a>
          <a href={SITE.links.linkedin} rel="noopener" className="border-b border-current pb-0.5 font-medium">LinkedIn</a>
          <a href={SITE.links.github} rel="noopener" className="border-b border-current pb-0.5 font-medium">GitHub</a>
        </div>
      </section>
      <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
        <div className="flex flex-wrap items-end justify-between gap-8 rounded-[2rem] bg-white p-7 text-sm text-muted sm:p-10">
          <div>
            <p className="display text-4xl text-ink">anouar.studio</p>
            <p className="mt-5">© 2026 Dr. Anouar Kherchouche, AI engineer &amp; architect. Code MIT; content &amp; photos © Anouar Kherchouche.</p>
          </div>
          <p>Client work is described by sector only. <a href={SITE.links.repo} className="text-ink underline underline-offset-4">Source of this site</a></p>
        </div>
      </footer>
    </div>
  );
}
