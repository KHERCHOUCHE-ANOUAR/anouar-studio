import { Fragment } from "react";
import { CREDENTIALS, FAQ, PROCESS, SERVICES, TRACK_RECORD } from "@/data/content";
import { SITE } from "@/data/site";
import { ClientIndex } from "./ClientIndex";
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
        <Drawing spot="top" className="hero-drawing" alt="A tangled white cord" />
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
    <Chapter id="services" labelledBy="services-title" bend={1}>
      <div className="wrap relative z-2 pt-[6vh] pb-8 desk:pb-[5vw]">
        <div className="grid items-end gap-x-16 gap-y-4 desk:grid-cols-[auto_minmax(0,29rem)] desk:justify-between">
          <h2 id="services-title" className="title">Eight ways to loosen one.</h2>
          <p>Few problems need only one of these. I do all of them, which means fewer people between your question and the thing that answers it.</p>
        </div>
      </div>
      <div className="wrap eight">
        <Drawing spot="services" className="eight-drawing" />
        <ul className="eight-list">
          {SERVICES.map((s) => (
            <li key={s.verb}>
              <p className="verb">{s.verb}</p>
              <p className="eight-what">{s.what}</p>
              <p className="soft">{s.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Chapter>
  );
}

export function ClientWork() {
  const { certifications, languages, degree, years } = CREDENTIALS;
  return (
    <Chapter id="clients" labelledBy="clients-title" bend={2}>
      <div className="wrap clients">
        <div className="clients-intro">
          <h2 id="clients-title" className="title">The same work, on bigger knots.</h2>
          <p className="mt-5">What I have done for clients. It is under NDA, so you get the sector and not the name.</p>
        </div>
        <ClientIndex />
        <h3 className="sr-only">And before that</h3>
        <ul className="figures">
          {TRACK_RECORD.map((c) => (
            <li key={c.input}>
              <p>{c.input} <span aria-hidden className="arrow">→</span></p>
              <p className="verb mt-2">{c.figure}</p>
              <p className="mt-2 font-medium">{c.output}</p>
              <p className="soft mt-2">{c.sector}. {c.how}</p>
            </li>
          ))}
        </ul>
        <p className="credentials">
          {degree}, {years} of work, and certified as{" "}
          {certifications.map((name, i) => {
            const code = name.lastIndexOf("(");
            const end = i < certifications.length - 1 ? ", " : ". ";
            // The exam code stays in one piece: "AB-731" would otherwise break at its hyphen.
            return <Fragment key={name}>{name.slice(0, code)}<span className="whitespace-nowrap">{name.slice(code)}</span>{end}</Fragment>;
          })}
          <span className="soft">At work in {languages.join(", ")}.</span>
        </p>
      </div>
    </Chapter>
  );
}

export function Process() {
  return (
    <Chapter id="process" labelledBy="process-title" bend={1}>
      <div className="wrap relative z-2 process-in">
        <h2 id="process-title" className="title">How it comes undone.</h2>
        <div className="process">
          <Drawing spot="process" className="process-drawing" alt="The same cord, knotted at one end and straight at the other" />
          <ol className="process-steps">
            {PROCESS.map((p) => (
              <li key={p.title} className="desk:pr-8">
                <h3 className="verb">{p.title}</h3>
                <p className="mt-2 font-medium">{p.duration}</p>
                <p className="soft mt-1">{p.body}</p>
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
    <div>
      <h3 className="detail font-medium">Before you ask.</h3>
      <div className="mt-2">
        {FAQ.map((f) => (
          <details key={f.q} name="faq" className="faq">
            <summary className="cursor-pointer py-2.5">{f.q}</summary>
            <p className="soft pb-4">{f.a}</p>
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
        <Drawing spot="contact" className="contact-drawing" alt="The cord, shaped into a telephone" />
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
