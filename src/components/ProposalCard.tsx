"use client";

import { useState } from "react";
import { SITE } from "@/data/site";
import { CAPABILITIES, labelOf } from "@/lib/scope/catalogue";
import { proposalMailto, proposalToMarkdown } from "@/lib/scope/markdown";
import { money } from "@/lib/scope/plan";
import type { Proposal, RiskLevel } from "@/lib/scope/types";

const PASTELS = ["bg-lime", "bg-lilac", "bg-blush", "bg-sky", "bg-mint"];
const PHASE_COLORS: Record<string, string> = { discovery: "bg-sky", prototype: "bg-lilac", production: "bg-lime", run: "bg-mint" };
const LEVEL: Record<RiskLevel, string> = { high: "bg-blush", medium: "bg-lime", low: "bg-sky" };

const compact = (n: number) => (n >= 1000 ? `$${Number((n / 1000).toFixed(1))}k` : money(n));

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 40);
}

export function ProposalCard({ proposal }: { proposal: Proposal }) {
  const { spec, plan, summary, trace } = proposal;
  const e = plan.estimate;
  const [copied, setCopied] = useState(false);
  const md = () => proposalToMarkdown(proposal, { siteUrl: SITE.url, contact: SITE.contact });
  const totalMs = trace.reduce((s, t) => s + t.ms, 0);
  const buildWeeks = plan.phases.filter((p) => p.weeks !== null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(md());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function download() {
    const blob = new Blob([md()], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `proposal-${slugify(plan.pattern.name)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <article id="proposal" data-testid="proposal" className="rise overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-[0_40px_80px_-50px_rgb(0_0_0/0.5)]">
      {/* Header */}
      <header className="bg-ink p-6 text-cream sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="eyebrow text-cream/60">Proposal · {plan.complexity} scope</p>
          <p className="font-mono text-[11px] text-cream/50">
            {proposal.provider === "mock" ? "offline mock" : proposal.provider} · {totalMs} ms
          </p>
        </div>
        <h3 className="display mt-4 text-4xl sm:text-5xl">{plan.pattern.name}</h3>
        <p className="mt-3 max-w-2xl text-cream/75">{plan.pattern.why}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-lime p-4 text-ink sm:col-span-2">
            <p className="text-xs font-medium uppercase tracking-wider text-ink/60">Indicative estimate</p>
            <p className="display mt-1 text-5xl sm:text-6xl" data-testid="estimate">
              {compact(e.low)} – {compact(e.high)}
            </p>
          </div>
          <div className="rounded-2xl bg-cream/10 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-cream/60">To production</p>
            <p className="display mt-1 text-5xl sm:text-6xl">
              {plan.weeksToProduction}
              <span className="ml-1 font-sans text-base font-normal tracking-normal text-cream/70">weeks</span>
            </p>
          </div>
        </div>
      </header>

      <div className="space-y-10 p-6 sm:p-8">
        <section aria-label="Summary">
          <p className="text-lg leading-relaxed">{summary}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5 text-sm" aria-label="Capabilities in scope">
            {spec.capabilities.map((c, i) => (
              <li key={c} className={`rounded-full px-3 py-1 ${PASTELS[i % PASTELS.length]}`}>{labelOf(CAPABILITIES, c)}</li>
            ))}
          </ul>
          {spec.derived.length > 0 && (
            <p className="mt-3 text-xs text-muted">Added by rules: {spec.derived.join(" · ")}</p>
          )}
        </section>

        <section aria-labelledby="pp-plan">
          <h4 id="pp-plan" className="display text-2xl">Phased plan</h4>
          <div className="mt-4 flex h-12 w-full gap-1 overflow-hidden rounded-2xl" aria-hidden>
            {buildWeeks.map((p) => (
              <div key={p.id} className={`${PHASE_COLORS[p.id]} flex items-center px-3 text-xs font-semibold`} style={{ flexGrow: p.weeks ?? 1, flexBasis: 0 }}>
                <span className="truncate">{p.weeks}w</span>
              </div>
            ))}
            <div className="flex basis-16 items-center justify-center border-2 border-dashed border-mint px-2 text-xs font-semibold">∞</div>
          </div>
          <ol className="mt-5 grid gap-4 sm:grid-cols-2">
            {plan.phases.map((p) => (
              <li key={p.id} className="rounded-2xl border border-ink/10 p-4">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <span className={`size-2.5 rounded-full ${PHASE_COLORS[p.id]}`} aria-hidden />
                  {p.name}
                </p>
                <p className="mt-1 text-xs text-muted">{p.weeks !== null ? `${p.weeks} week${p.weeks > 1 ? "s" : ""} · ${p.days} days` : "monthly, optional"}</p>
                <ul className="mt-3 space-y-1.5 text-[13px] leading-snug text-ink/80">
                  {p.deliverables.map((d) => (
                    <li key={d} className="flex gap-2"><span aria-hidden className="text-muted">–</span>{d}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <div className="grid gap-10 md:grid-cols-2">
          <section aria-labelledby="pp-arch">
            <h4 id="pp-arch" className="display text-2xl">Architecture</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {plan.components.map((c) => (
                <li key={c} className="flex gap-2.5">
                  <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-ink" />
                  {c}
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="pp-risks">
            <h4 id="pp-risks" className="display text-2xl">Risks I would watch</h4>
            <ul className="mt-4 space-y-3 text-sm">
              {plan.risks.map((r) => (
                <li key={r.id}>
                  <p className="flex items-center gap-2 font-semibold">
                    <span className={`rounded-full px-2 py-0.5 text-[11px] uppercase tracking-wide ${LEVEL[r.level]}`}>{r.level}</span>
                    {r.title}
                  </p>
                  <p className="mt-1 text-muted">{r.mitigation}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section aria-labelledby="pp-next" className="rounded-2xl bg-cream p-5">
          <h4 id="pp-next" className="display text-2xl">Recommended next step</h4>
          <ul className="mt-2 space-y-1 text-[15px]">
            {plan.recommendations.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </section>

        <div className="grid gap-4 md:grid-cols-2">
          <details className="rounded-2xl border border-ink/10 p-5">
            <summary className="cursor-pointer text-sm font-semibold">How the estimate is computed</summary>
            <table className="mt-4 w-full text-sm tabular-nums">
              <thead className="text-left text-xs text-muted">
                <tr><th className="pb-2 font-medium">Phase</th><th className="pb-2 text-right font-medium">Days</th><th className="pb-2 text-right font-medium">Amount</th></tr>
              </thead>
              <tbody>
                {e.lineItems.map((l) => (
                  <tr key={l.label} className="border-t border-ink/5"><td className="py-1.5">{l.label}</td><td className="text-right">{l.days}</td><td className="text-right">{money(l.amount)}</td></tr>
                ))}
                <tr className="border-t border-ink/20 font-semibold"><td className="py-1.5">Total</td><td className="text-right">{e.totalDays}</td><td className="text-right">{money(e.total)}</td></tr>
              </tbody>
            </table>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Day rate {money(e.dayRate)}.{e.multipliers.map((m) => ` ${m.label} ×${m.factor}.`).join("")} Range = total × 0.9 to × 1.2, rounded to $500. Optional Run &amp; improve ≈ {e.run.daysPerMonth} days / month ({money(e.run.monthly)}).
            </p>
          </details>
          <details className="rounded-2xl border border-ink/10 p-5">
            <summary className="cursor-pointer text-sm font-semibold">Under the hood — agent trace</summary>
            <ol className="mt-4 space-y-2 font-mono text-[12px]">
              {trace.map((t) => (
                <li key={t.step} className="flex gap-2">
                  <span className={`shrink-0 rounded px-1.5 ${t.by === "code" ? "bg-ink text-cream" : t.by === "model" ? "bg-lilac" : "bg-sky"}`}>{t.by}</span>
                  <span><b>{t.step}</b> · {t.detail} · {t.ms} ms</span>
                </li>
              ))}
            </ol>
          </details>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-ink/10 pt-6">
          <button type="button" onClick={copy} className="rounded-full bg-ink px-5 py-3 font-semibold text-cream" data-testid="copy-proposal">
            {copied ? "Copied ✓" : "Copy proposal"}
          </button>
          <button type="button" onClick={download} className="rounded-full border border-ink/20 px-5 py-3 font-semibold hover:bg-ink/5">
            Download as Markdown
          </button>
          <a href={proposalMailto(proposal, SITE.contact.email)} data-testid="mail-proposal" className="rounded-full bg-lime px-5 py-3 font-semibold">
            Email it to me
          </a>
          <span role="status" className="sr-only">{copied ? "Proposal copied to clipboard" : ""}</span>
        </div>
        <p className="text-xs text-muted">Indicative estimate from a public pricing table — the final quote follows a short discovery call.</p>
      </div>
    </article>
  );
}
