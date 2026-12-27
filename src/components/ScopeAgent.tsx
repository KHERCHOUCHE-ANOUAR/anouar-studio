"use client";

import { useId, useState } from "react";
import {
  BUDGET_BANDS,
  DATA_SOURCES,
  INDUSTRIES,
  LANGUAGES,
  TIMELINES,
} from "@/lib/scope/catalogue";
import { MAX_NEED_CHARS, MIN_NEED_CHARS } from "@/lib/scope/spec";
import type { Proposal, ScopeChips } from "@/lib/scope/types";
import { ProposalCard } from "./ProposalCard";

const EXAMPLES = [
  {
    label: "Invoice processing",
    need: "Our accounts payable team receives about 3,000 supplier invoices a month as PDFs and scans by email. We want to extract the fields, match them against purchase orders in our ERP and route exceptions to a reviewer.",
    chips: { industry: "finance", dataSources: ["pdfs", "emails"], timeline: "1-3m", budget: "15-40k" } as ScopeChips,
  },
  {
    label: "Clinic WhatsApp assistant",
    need: "We run three dental clinics. We want a WhatsApp assistant that books appointments, answers patient questions from our FAQ and hands off to staff when needed.",
    chips: { industry: "healthcare", languages: ["fr", "ar"], timeline: "asap", budget: "5-15k" } as ScopeChips,
  },
  {
    label: "Knowledge assistant",
    need: "Our engineers waste hours searching maintenance manuals, SharePoint and the internal wiki. We want an assistant they can ask questions to, with citations to the source page, and a dashboard of what people ask.",
    chips: { industry: "manufacturing", dataSources: ["pdfs", "wiki"], languages: ["en", "fr"], timeline: "3-6m", budget: "40k-plus" } as ScopeChips,
  },
];

type Single = "industry" | "timeline" | "budget";
type Multi = "dataSources" | "languages";

function ChipGroup({ legend, options, selected, onToggle }: { legend: string; options: readonly { id: string; label: string }[]; selected: string[]; onToggle: (id: string) => void }) {
  return (
    <fieldset>
      <legend className="eyebrow mb-2 text-muted">{legend}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => {
          const on = selected.includes(o.id);
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(o.id)}
              className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${on ? "border-ink bg-ink text-cream" : "border-ink/15 bg-white hover:border-ink/40"}`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

const PIPELINE = [
  { by: "model", title: "Reads", body: "An LLM turns your words into a typed spec: capabilities from a fixed catalogue. Unknown values are dropped." },
  { by: "code", title: "Decides", body: "Deterministic TypeScript picks the architecture, components, risks, phases and prices them from a public table." },
  { by: "model", title: "Phrases", body: "The LLM writes the summary — and a guard rejects it if it invents a single number." },
];

export function ScopeAgent() {
  const textareaId = useId();
  const [need, setNeed] = useState("");
  const [chips, setChips] = useState<ScopeChips>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [proposal, setProposal] = useState<Proposal | null>(null);

  const toggleSingle = (key: Single) => (id: string) => setChips((c) => ({ ...c, [key]: c[key] === id ? null : id }));
  const toggleMulti = (key: Multi) => (id: string) =>
    setChips((c) => {
      const cur = (c[key] ?? []) as string[];
      return { ...c, [key]: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] };
    });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (need.trim().length < MIN_NEED_CHARS) {
      setError(`Tell me a little more — at least ${MIN_NEED_CHARS} characters.`);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/scope", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ need, chips }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setProposal(data as Proposal);
      requestAnimationFrame(() => document.getElementById("proposal")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="scope" aria-labelledby="scope-title" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-muted">Interactive · a real agent, not a contact form</p>
            <h2 id="scope-title" className="display mt-4 text-6xl sm:text-8xl">
              Scope your project <span className="mark">in a minute.</span>
            </h2>
          </div>
          <p className="text-lg text-ink/75 lg:col-span-5">
            Describe what you need in plain words. You get an architecture, a phased plan, the risks I would watch and an indicative estimate — computed from the same pricing table I quote from.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <form onSubmit={submit} className="space-y-6 rounded-[2rem] border border-ink/10 bg-white p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-5 lg:self-start" aria-describedby="scope-help">
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor={textareaId} className="display text-2xl">What should the AI do?</label>
                <span className="text-xs tabular-nums text-muted" aria-live="polite">
                  {need.length}/{MAX_NEED_CHARS}
                </span>
              </div>
              <textarea
                id={textareaId}
                data-testid="scope-need"
                value={need}
                onChange={(e) => setNeed(e.target.value.slice(0, MAX_NEED_CHARS))}
                maxLength={MAX_NEED_CHARS}
                rows={6}
                placeholder="e.g. We receive hundreds of supplier invoices a week as PDFs. Extract the fields, check them against our ERP and send exceptions to a reviewer."
                className="mt-3 w-full resize-y rounded-2xl border border-ink/15 bg-cream/50 p-4 text-[15px] leading-relaxed placeholder:text-ink/40 focus:border-ink focus:outline-none"
              />
              <div className="mt-2 flex flex-wrap items-center gap-1.5 text-sm">
                <span className="text-muted">Try:</span>
                {EXAMPLES.map((ex) => (
                  <button
                    key={ex.label}
                    type="button"
                    onClick={() => {
                      setNeed(ex.need);
                      setChips(ex.chips);
                    }}
                    className="rounded-full bg-cream px-3 py-1 underline-offset-2 hover:underline"
                  >
                    {ex.label}
                  </button>
                ))}
              </div>
            </div>

            <details className="group rounded-2xl border border-ink/10 p-4 open:bg-cream/40" open>
              <summary className="cursor-pointer list-none text-sm font-semibold">
                <span className="mr-2 inline-block transition-transform group-open:rotate-90" aria-hidden>▸</span>
                Optional details — sharpen the estimate
              </summary>
              <div className="mt-4 space-y-4">
                <ChipGroup legend="Industry" options={INDUSTRIES} selected={chips.industry ? [chips.industry] : []} onToggle={toggleSingle("industry")} />
                <ChipGroup legend="Data sources" options={DATA_SOURCES} selected={chips.dataSources ?? []} onToggle={toggleMulti("dataSources")} />
                <ChipGroup legend="Languages" options={LANGUAGES} selected={chips.languages ?? []} onToggle={toggleMulti("languages")} />
                <ChipGroup legend="Timeline" options={TIMELINES} selected={chips.timeline ? [chips.timeline] : []} onToggle={toggleSingle("timeline")} />
                <ChipGroup legend="Budget band" options={BUDGET_BANDS} selected={chips.budget ? [chips.budget] : []} onToggle={toggleSingle("budget")} />
              </div>
            </details>

            {error && (
              <p role="alert" className="rounded-2xl bg-blush px-4 py-3 text-sm">
                {error}
              </p>
            )}

            <button type="submit" disabled={loading} data-testid="scope-submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-lg font-semibold text-cream transition-transform hover:-translate-y-0.5 disabled:opacity-70">
              {loading ? (
                <>
                  Scoping
                  <span aria-hidden className="flex gap-1">
                    <span className="dot size-1.5 rounded-full bg-cream" />
                    <span className="dot size-1.5 rounded-full bg-cream" />
                    <span className="dot size-1.5 rounded-full bg-cream" />
                  </span>
                </>
              ) : (
                <>Get my proposal <span aria-hidden>→</span></>
              )}
            </button>
            <p id="scope-help" className="text-xs leading-relaxed text-muted">
              Nothing is stored. Your text is processed once to build the proposal and is never used for training. Please don&apos;t paste confidential data.
            </p>
          </form>

          <div className="lg:col-span-7" aria-live="polite" aria-busy={loading}>
            {proposal ? (
              <ProposalCard proposal={proposal} />
            ) : (
              <div className="flex h-full flex-col rounded-[2rem] border border-dashed border-ink/20 p-6 sm:p-10">
                <p className="eyebrow text-muted">How the agent works</p>
                <p className="display mt-3 text-4xl sm:text-5xl">The model reads. The code decides.</p>
                <ol className="mt-10 grid gap-4 sm:grid-cols-3">
                  {PIPELINE.map((s, i) => (
                    <li key={s.title} className={`rounded-3xl p-6 ${s.by === "code" ? "bg-ink text-cream" : "bg-white"}`}>
                      <p className={`font-mono text-xs ${s.by === "code" ? "text-lime" : "text-muted"}`}>
                        0{i + 1} · {s.by === "code" ? "deterministic code" : "LLM"}
                      </p>
                      <p className="display mt-2 text-3xl">{s.title}</p>
                      <p className={`mt-3 text-sm ${s.by === "code" ? "text-cream/75" : "text-muted"}`}>{s.body}</p>
                    </li>
                  ))}
                </ol>
                <p className="mt-auto pt-10 text-sm text-muted">
                  Works with Claude or any OpenAI-compatible model — and with no model at all: the public demo runs on an offline, deterministic extractor by default.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
