"use client";

import { useState } from "react";
import { SITE } from "@/data/site";
import { CAPABILITIES, labelOf } from "@/lib/scope/catalogue";
import { proposalMailto, proposalToMarkdown } from "@/lib/scope/markdown";
import { money } from "@/lib/scope/plan";
import type { Proposal } from "@/lib/scope/types";

const compact = (n: number) => (n >= 1000 ? `$${Number((n / 1000).toFixed(1))}k` : money(n));
const weeks = (n: number) => `${n} week${n > 1 ? "s" : ""}`;

/** The first plan, set as a letter: numbers large, everything else as text. */
export function ProposalLetter({ proposal }: { proposal: Proposal }) {
  const { spec, plan, summary, trace } = proposal;
  const e = plan.estimate;
  const [copied, setCopied] = useState(false);
  const markdown = () => proposalToMarkdown(proposal, { siteUrl: SITE.url, contact: SITE.contact });

  async function copy() {
    try {
      await navigator.clipboard.writeText(markdown());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function download() {
    const url = URL.createObjectURL(new Blob([markdown()], { type: "text/markdown;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `plan-${plan.pattern.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <article id="proposal" data-testid="proposal" className="pt-28">
      <p className="poster">
        <span data-testid="estimate">{compact(e.low)} – {compact(e.high)}</span>
      </p>
      <p className="title mt-3">{weeks(plan.weeksToProduction)} to production</p>
      <div className="mt-14 grid gap-x-16 gap-y-14 desk:grid-cols-[1fr_2fr]">
        <h3 className="verb">{plan.pattern.name}</h3>
        <div className="max-w-[42rem]">
          <p className="detail">{summary}</p>
          <p className="mt-5">{plan.pattern.why}</p>
          <p className="soft mt-5">In scope: {spec.capabilities.map((c) => labelOf(CAPABILITIES, c)).join(", ") || "to be agreed in discovery"}.</p>
        </div>

        <h3 className="verb">Step by step</h3>
        <ol className="max-w-[42rem] space-y-8">
          {plan.phases.map((p) => (
            <li key={p.id}>
              <p className="detail font-medium">
                {p.name} <span className="soft font-normal">{p.weeks !== null ? weeks(p.weeks) : "monthly, if you want it"}</span>
              </p>
              <p className="mt-2">{p.deliverables.join(". ")}.</p>
            </li>
          ))}
        </ol>

        <h3 className="verb">What it is made of</h3>
        <p className="max-w-[42rem]">{plan.components.join(". ")}.</p>

        <h3 className="verb">What I would watch</h3>
        <ul className="max-w-[42rem] space-y-5">
          {plan.risks.map((r) => (
            <li key={r.id}>
              <span className="font-medium">{r.title}</span> <span className="soft">({r.level} risk). {r.mitigation}</span>
            </li>
          ))}
        </ul>

        <h3 className="verb">What to do next</h3>
        <div className="max-w-[42rem]">
          {plan.recommendations.map((r) => <p key={r}>{r}</p>)}
          <p className="mt-9 flex flex-wrap items-baseline gap-x-8 gap-y-4">
            <a href={proposalMailto(proposal, SITE.contact.email)} data-testid="mail-proposal" className="submit verb"><span className="thread">Email it to me</span></a>
            <a href={SITE.contact.tel} className="thread">or call {SITE.contact.phone}</a>
          </p>
          <p className="mt-5 flex flex-wrap gap-x-7">
            <button type="button" onClick={copy} data-testid="copy-proposal" className="thread">{copied ? "Copied" : "Copy the plan"}</button>
            <button type="button" onClick={download} className="thread">Download it</button>
            <span role="status" className="sr-only">{copied ? "Plan copied to clipboard" : ""}</span>
          </p>
          <details className="faq mt-10">
            <summary className="cursor-pointer py-2 font-medium">How the price is worked out</summary>
            <table className="mt-3 w-full max-w-md tabular-nums">
              <thead className="sr-only"><tr><th>Phase</th><th>Days</th><th>Amount</th></tr></thead>
              <tbody>
                {e.lineItems.map((l) => (
                  <tr key={l.label}><td className="py-1">{l.label}</td><td className="text-right">{l.days} d</td><td className="text-right">{money(l.amount)}</td></tr>
                ))}
                <tr className="font-medium"><td className="py-1">Total</td><td className="text-right">{e.totalDays} d</td><td className="text-right">{money(e.total)}</td></tr>
              </tbody>
            </table>
            <p className="soft mt-3">
              Day rate {money(e.dayRate)}.{e.multipliers.map((m) => ` ${m.label} ×${m.factor}.`).join("")} The range is the total × 0.9 to × 1.2, rounded. Running it afterwards is about {e.run.daysPerMonth} days a month ({money(e.run.monthly)}).
            </p>
          </details>
          <details className="faq">
            <summary className="cursor-pointer py-2 font-medium">How this plan was made</summary>
            <p className="mt-2">
              {proposal.provider === "mock" ? "No language model was used here: a keyword reader" : "A language model"} turned your text into a list of needs. Ordinary code then chose the design, the steps and the price.
            </p>
            <ol className="soft mt-3">
              {trace.map((t) => <li key={t.step}>{t.step}, by {t.by === "mock" ? "keyword reader" : t.by}: {t.detail}</li>)}
            </ol>
          </details>
          <p className="soft mt-8">An indication, not a quote. The final figure follows a short call.</p>
        </div>
      </div>
    </article>
  );
}
