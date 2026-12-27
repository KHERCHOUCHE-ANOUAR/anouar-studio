import type { ReactNode } from "react";
import { CASES, type ClientCase, CREDENTIALS, FAQ, PROCESS, SERVICES, TRACK_RECORD } from "@/data/content";
import { SITE } from "@/data/site";
import { CopyButton } from "./CopyButton";
import { PullTheKnot } from "./PullTheKnot";
import { Chapter, Drawing } from "./Scene";

export function Hero() {
  return (
    <Chapter id="top" labelledBy="hero-title" className="hero">
      <div className="wrap relative z-2 flex min-h-svh flex-col pt-7 pb-[calc(7vw+1.75rem)]">
        <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
          <p className="font-medium">{SITE.owner}</p>
          <p className="flex flex-wrap gap-x-7 gap-y-1">
            <a href={SITE.contact.tel} className="thread">{SITE.contact.phone}</a>
            <a href={SITE.contact.mailto} className="thread">{SITE.contact.email}</a>
          </p>
        </header>
        <Drawing id="top" className="hero-drawing" alt="A tangled white cord" />
        <div className="mt-auto grid items-end gap-x-16 gap-y-6 desk:grid-cols-[auto_minmax(0,29rem)] desk:justify-between">
          <h1 id="hero-title" className="poster">Bring me <br />the knot.</h1>
          <div>
            <p>
              I&apos;m a {SITE.role} with a {CREDENTIALS.degree}. I design AI systems and the cloud infrastructure they run on, then take them to production: document intelligence, search, computer vision, automation. More than five years of experience, across aerospace, healthcare, energy, law and logistics.
            </p>
            <p className="mt-3">Bring me the part of your business that is still done by hand.</p>
            <PullTheKnot className="mt-4" />
          </div>
        </div>
      </div>
    </Chapter>
  );
}

export function Services() {
  return (
    <Chapter id="services" labelledBy="services-title" bend={0}>
      <div className="wrap split story">
        <Drawing id="services" className="desk:order-2" />
        <div className="copy">
          <h2 id="services-title" className="title">Eight ways to loosen one.</h2>
          <p className="mt-6">Few problems need only one of these. I do all of them, which means fewer people between your question and the thing that answers it.</p>
          <ul className="mt-12 space-y-7">
            {SERVICES.map((s) => (
              <li key={s.verb} className="grid grid-cols-[6.2rem_1fr] items-baseline gap-x-4 sm:grid-cols-[9rem_1fr]">
                <span className="verb">{s.verb}</span>
                <span>
                  <span className="font-medium">{s.what}</span>
                  <span className="soft block">{s.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Chapter>
  );
}

/** Invented examples, set as type. They show the idea, never a client's screen or data. */
const EXAMPLES: Record<ClientCase["id"], ReactNode> = {
  "case-documents": (
    <>
      <p>What pressure is the valve tested at?</p>
      <p className="font-medium">12 bar. <span className="soft font-normal">Valve sheet, page 48</span></p>
    </>
  ),
  "case-records": (
    <>
      <p>Net weight <span className="soft line-through">250 g</span> <span aria-hidden className="arrow">→</span> <span className="font-medium">275 g</span></p>
      <p className="font-medium">Waiting for your yes.</p>
    </>
  ),
  "case-inspection": (
    <>
      <p>First system <span className="soft">no</span></p>
      <p>Second system <span className="soft">no</span></p>
      <p className="font-medium">Third system, worth taking further</p>
    </>
  ),
  "case-testimony": (
    <>
      <p>Who opened the gate that night?</p>
      <p className="font-medium">Nobody says. <span className="soft font-normal">No line cited</span></p>
    </>
  ),
  "case-incidents": (
    <>
      <p>Same failure as last Tuesday.</p>
      <p className="font-medium">Probable cause: an expired certificate.</p>
      <p>Restart it? <span className="soft">That is your call.</span></p>
    </>
  ),
  "case-inboxes": (
    <>
      <p>Port works <span className="soft">41 emails</span></p>
      <p>New warehouse <span className="soft">26 emails</span></p>
      <p className="font-medium">Report ready, two pages</p>
    </>
  ),
};

export function ClientWork() {
  const { certifications, languages, degree, years } = CREDENTIALS;
  return (
    <Chapter id="track-record" labelledBy="record-title" bend={2} parts>
      {CASES.map((c, i) => (
        <div key={c.id} data-part={c.id} className="wrap split story case-story">
          <Drawing id={c.id} className={i % 2 === 0 ? "desk:order-2" : ""} />
          <div className="copy">
            {i === 0 && (
              <div className="mb-24 max-desk:mb-16">
                <h2 id="record-title" className="title">The same work, on bigger knots.</h2>
                <p className="mt-6">Those five are mine. This is what I have done for clients. It is under NDA, so you get the sector and not the name, and the examples are invented.</p>
              </div>
            )}
            <p>
              {c.sector}<span className="soft">, {c.status}</span>
            </p>
            <h3 className="title mt-4">{c.title}</h3>
            {c.body.map((b, k) => (
              <p key={b} className={k ? "mt-4" : "mt-7"}>{b}</p>
            ))}
            <div className="detail mt-9 space-y-2">{EXAMPLES[c.id]}</div>
            <p className="soft mt-9">{c.skills}.</p>
          </div>
        </div>
      ))}
      <div data-part="track-record" className="wrap relative z-2 py-[max(7rem,14vh)]">
        <div className="record-drawing"><Drawing id="track-record" /></div>
        <div className="max-w-4xl max-desk:pr-14">
          <h3 className="title">And before that.</h3>
          <ol className="mt-16 space-y-14">
            {TRACK_RECORD.map((c, i) => (
              <li key={c.input} style={{ marginLeft: `calc(${[0, 2, 1][i]} * var(--drift))` }}>
                <p className="case">
                  <span className="soft">{c.input}</span> <span aria-hidden className="arrow">→</span> <span>{c.output}</span>
                </p>
                <p className="mt-3 max-w-[36rem]">
                  <span className="font-medium">{c.sector}.</span> <span className="soft">{c.how}</span>
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-24 max-w-[34rem]">
            {degree}, {years} of work, and certified as {certifications.join(", ")}. <span className="soft">At work in {languages.join(", ")}.</span>
          </p>
        </div>
      </div>
    </Chapter>
  );
}

export function Process() {
  return (
    <Chapter id="process" labelledBy="process-title" bend={1}>
      <div className="wrap relative z-2 pt-[10vh] pb-[16vh]">
        <h2 id="process-title" className="title max-w-[14ch]">How it comes undone.</h2>
        <div className="process mt-10 desk:mt-4">
          <Drawing id="process" className="process-drawing" alt="The same cord, knotted at one end and straight at the other" />
          <ol className="process-steps">
            {PROCESS.map((p) => (
              <li key={p.title} className="desk:pr-8">
                <h3 className="verb">{p.title}</h3>
                <p className="mt-2 font-medium">{p.duration}</p>
                <p className="soft mt-2">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Chapter>
  );
}

export function Faq() {
  return (
    <div className="mt-40 grid gap-x-16 gap-y-8 desk:grid-cols-[1fr_2fr]">
      <h2 className="title">Before you ask.</h2>
      <div className="space-y-2">
        {FAQ.map((f) => (
          <details key={f.q} className="faq">
            <summary className="case cursor-pointer py-3">{f.q}</summary>
            <p className="max-w-[38rem] pt-1 pb-6">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export function Contact() {
  const { contact, links } = SITE;
  return (
    <Chapter id="contact" labelledBy="contact-title" bend={3}>
      <div className="wrap relative z-2 flex min-h-svh flex-col justify-end pt-24 pb-10">
        <Drawing id="contact" className="contact-drawing" alt="The cord, shaped into a telephone" />
        <h2 id="contact-title" className="title max-w-[14ch]">Call me. Or write, if it&apos;s late.</h2>
        <address className="mt-10 space-y-3 not-italic">
          <p className="reach">
            <a href={contact.tel} className="reach-link">{contact.phone}</a>
            <CopyButton value={contact.phone} what="the phone number" className="copy-link" />
          </p>
          <p className="reach">
            <a href={contact.mailto} className="reach-link reach-mail">{contact.email.split("@")[0]}<wbr />@gmail.com</a>
            <CopyButton value={contact.email} what="the email address" className="copy-link" />
          </p>
        </address>
        <footer className="mt-16 flex flex-wrap items-baseline gap-x-7 gap-y-2">
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="thread">LinkedIn</a>
          <a href={links.github} target="_blank" rel="noreferrer" className="thread">GitHub</a>
          <span>{SITE.owner}, {SITE.role}. Évry, France. Remote is fine.</span>
        </footer>
      </div>
    </Chapter>
  );
}
