import { CREDENTIALS, FAQ, PROCESS, SERVICES, TRACK_RECORD } from "@/data/content";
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
        <div className="mt-auto grid items-end gap-x-16 gap-y-6 desk:grid-cols-[auto_minmax(0,27rem)] desk:justify-between">
          <h1 id="hero-title" className="poster">Bring me <br />the knot.</h1>
          <div>
            <p>
              I&apos;m Anouar, an {SITE.role} near Paris. I take the messy part of a business, the paper, photos, inboxes and manuals, and turn it into software that works every day.
            </p>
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
          <h2 id="services-title" className="title">Seven ways to loosen one.</h2>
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

export function TrackRecord() {
  return (
    <Chapter id="track-record" labelledBy="record-title" bend={2}>
      <div className="wrap relative z-2 py-[max(8rem,18vh)]">
        <div className="record-drawing"><Drawing id="track-record" /></div>
        <div className="max-w-4xl max-desk:pr-14">
          <h2 id="record-title" className="title max-w-[16ch]">The same work, on bigger knots.</h2>
          <p className="mt-6 max-w-[34rem]">Those five are mine. This is what I have done for clients. It is under NDA, so you get the sector and not the name.</p>
          <ol className="mt-20 space-y-14">
            {TRACK_RECORD.map((c, i) => (
              <li key={c.input} style={{ marginLeft: `calc(${[0, 2, 1, 3, 1, 2, 0][i]} * var(--drift))` }}>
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
            Certified as {CREDENTIALS.certifications.join(", ")}. <span className="soft">At work in {CREDENTIALS.languages.join(", ")}.</span>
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
          <span>Évry, France. Remote is fine.</span>
        </footer>
      </div>
    </Chapter>
  );
}
