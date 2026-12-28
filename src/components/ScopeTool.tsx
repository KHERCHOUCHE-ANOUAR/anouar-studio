"use client";

import { Fragment, useId, useRef, useState, type ReactNode } from "react";
import { BUDGET_BANDS, DATA_SOURCES, INDUSTRIES, LANGUAGES, TIMELINES } from "@/lib/scope/catalogue";
import { MAX_NEED_CHARS, MIN_NEED_CHARS } from "@/lib/scope/spec";
import type { Proposal, ScopeChips } from "@/lib/scope/types";
import { ProposalLetter } from "./ProposalLetter";

const EXAMPLES: { label: string; need: string; chips: ScopeChips }[] = [
  {
    label: "Invoice processing",
    need: "Our accounts payable team receives about 3,000 supplier invoices a month as PDFs and scans by email. We want to extract the fields, match them against purchase orders in our ERP and route exceptions to a reviewer.",
    chips: { industry: "finance", dataSources: ["pdfs", "emails"], timeline: "1-3m", budget: "15-40k" },
  },
  {
    label: "Inspection photos",
    need: "Our field teams take thousands of photos of equipment during inspections. We want defects detected automatically in the images and ranked by severity.",
    chips: { industry: "energy", dataSources: ["images"], timeline: "3-6m", budget: "40k-plus" },
  },
  {
    label: "Finding answers in manuals",
    need: "Our engineers waste hours searching maintenance manuals, SharePoint and the internal wiki. We want an assistant they can ask questions to, with citations to the source page, and a dashboard of what people ask.",
    chips: { industry: "manufacturing", dataSources: ["pdfs", "wiki"], languages: ["en", "fr"], timeline: "3-6m", budget: "40k-plus" },
  },
];

type Single = "industry" | "timeline" | "budget";
type Multi = "dataSources" | "languages";
type Option = { id: string; label: string };

/** A choice inside a sentence. */
function Gap({ label, empty, options, value, onChange }: { label: string; empty: string; options: readonly Option[]; value: string; onChange: (id: string) => void }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className="gap">
      <option value="">{empty}</option>
      {options.map((o) => (
        <option key={o.id} value={o.id}>{o.label}</option>
      ))}
    </select>
  );
}

/** Several choices, as words to underline. */
function Words({ label, options, selected, onToggle }: { label: string; options: readonly Option[]; selected: readonly string[]; onToggle: (id: string) => void }) {
  return (
    <span role="group" aria-label={label}>
      {options.map((o, i) => (
        <Fragment key={o.id}>
          <span className="whitespace-nowrap">
            <button type="button" aria-pressed={selected.includes(o.id)} onClick={() => onToggle(o.id)} className="word">{o.label}</button>
            {i < options.length - 1 ? "," : "."}
          </span>{" "}
        </Fragment>
      ))}
    </span>
  );
}

/** The letter. `aside` sits under the introduction, beside it. */
export function ScopeTool({ aside }: { aside?: ReactNode }) {
  const needId = useId();
  const result = useRef<HTMLDivElement>(null);
  const [need, setNeed] = useState("");
  const [chips, setChips] = useState<ScopeChips>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [proposal, setProposal] = useState<Proposal | null>(null);

  const pick = (key: Single) => (id: string) => setChips((c) => ({ ...c, [key]: id || null }));
  const toggle = (key: Multi) => (id: string) =>
    setChips((c) => {
      const cur = (c[key] ?? []) as string[];
      return { ...c, [key]: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] };
    });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (need.trim().length < MIN_NEED_CHARS) {
      setError(`Tell me a little more, at least ${MIN_NEED_CHARS} characters.`);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/scope", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ need, chips }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setProposal(data as Proposal);
      requestAnimationFrame(() => result.current?.scrollIntoView({ block: "start" }));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="scope-grid">
        <div className="scope-intro">
          <h2 id="scope-title" className="title">Tell me about yours.</h2>
          <p className="mt-6 max-w-[24rem]">
            Fill in what you know. You get a first plan straight away: how I would build it, how long, the risks, and a price range from the table I quote from.
          </p>
        </div>
        <form className="scope-form" onSubmit={submit} aria-describedby="scope-help">
          <label htmlFor={needId} className="case block">Dear Anouar, here is what keeps us busy:</label>
          <textarea
            id={needId}
            data-testid="scope-need"
            value={need}
            onChange={(e) => setNeed(e.target.value)}
            maxLength={MAX_NEED_CHARS}
            rows={3}
            placeholder="we get hundreds of supplier invoices a week, and somebody types them in by hand…"
            className="case gap-text mt-3"
          />
          <p className="mt-3">
            <span className="soft">Or start from </span>
            {EXAMPLES.map((ex, i) => (
              <Fragment key={ex.label}>
                <button
                  type="button"
                  className="thread"
                  onClick={() => {
                    setNeed(ex.need);
                    setChips(ex.chips);
                  }}
                >
                  {ex.label}
                </button>
                {i < EXAMPLES.length - 1 ? ", " : "."}
              </Fragment>
            ))}
          </p>
          <p className="case mt-10 leading-[1.35]!">
            We work in <Gap label="Sector" empty="any sector" options={INDUSTRIES} value={chips.industry ?? ""} onChange={pick("industry")} />, we would like it in{" "}
            <Gap label="Timeline" empty="good time" options={TIMELINES} value={chips.timeline ?? ""} onChange={pick("timeline")} />, and we have around{" "}
            <Gap label="Budget" empty="no idea what" options={BUDGET_BANDS} value={chips.budget ?? ""} onChange={pick("budget")} /> to spend.
          </p>
          <p className="mt-7 text-lg">
            What we have: <Words label="Data sources" options={DATA_SOURCES} selected={chips.dataSources ?? []} onToggle={toggle("dataSources")} />
            It should speak <Words label="Languages" options={LANGUAGES} selected={chips.languages ?? []} onToggle={toggle("languages")} />
          </p>
          {error && <p role="alert" className="mt-6 font-medium text-[#b3200f]">{error}</p>}
          <p className="mt-9">
            <button type="submit" disabled={loading} data-testid="scope-submit" className="submit verb">
              <span className="thread">{loading ? "Working it out…" : "See the plan"}</span>
            </button>
          </p>
          <p id="scope-help" className="soft mt-5 max-w-[34rem]">Nothing is stored or used for training. Please leave out anything confidential.</p>
        </form>
        {aside && <div className="scope-aside">{aside}</div>}
      </div>
      <div ref={result} aria-live="polite" aria-busy={loading} className="scroll-mt-16">
        {proposal && <ProposalLetter proposal={proposal} />}
      </div>
    </>
  );
}
