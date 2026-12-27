/**
 * The scoping pipeline. Golden rule: the model reads and phrases, code decides.
 *
 *   validate (code) → extract (model | mock) → sanitise + derive (code) → plan (code) → phrase (model | template, guarded)
 */
import { complete, EXTRACT_SYSTEM, llmConfig, parseJsonObject, PHRASE_SYSTEM, type LlmConfig } from "./llm";
import { mockExtract } from "./mock";
import { acceptPhrasing, phrasingFacts, templateSummary } from "./phrase";
import { plan as makePlan } from "./plan";
import { buildSpec, sanitiseChips, sanitiseExtraction } from "./spec";
import type { Extraction, Proposal, ScopeChips, TraceStep } from "./types";

const elapsed = (t0: number) => Math.round(performance.now() - t0);

export async function runScope(need: string, rawChips: unknown, cfg: LlmConfig = llmConfig()): Promise<Proposal> {
  const trace: TraceStep[] = [];
  let t0 = performance.now();
  const chips: ScopeChips = sanitiseChips(rawChips);
  trace.push({ step: "validate", by: "code", detail: `${need.length} chars, ${Object.values(chips).flat().filter(Boolean).length} chips`, ms: elapsed(t0) });

  // 1. Extract — the model reads.
  t0 = performance.now();
  let extraction: Extraction;
  let extractBy: TraceStep["by"] = "mock";
  let extractDetail = "keyword rules (offline mock)";
  if (cfg.provider === "mock") {
    extraction = mockExtract(need);
  } else {
    try {
      const reply = await complete(cfg, EXTRACT_SYSTEM, `<description>\n${need}\n</description>`, { json: true });
      extraction = sanitiseExtraction(parseJsonObject(reply), need);
      extractBy = "model";
      extractDetail = `${cfg.provider} · ${cfg.model} → typed spec`;
    } catch (err) {
      extraction = mockExtract(need);
      extractDetail = `model unavailable (${(err as Error).message}) → offline mock`;
    }
  }
  trace.push({ step: "extract", by: extractBy, detail: `${extractDetail}: ${extraction.capabilities.length} capabilities`, ms: elapsed(t0) });

  // 2. Decide — deterministic code only.
  t0 = performance.now();
  const spec = buildSpec(extraction, chips);
  const plan = makePlan(spec);
  trace.push({ step: "decide", by: "code", detail: `${plan.pattern.name} · ${plan.phases.length} phases · ${plan.risks.length} risks · pricing table`, ms: elapsed(t0) });

  // 3. Phrase — the model writes, inside a guard.
  t0 = performance.now();
  let summary = templateSummary(spec, plan);
  let phraseBy: TraceStep["by"] = "mock";
  let phraseDetail = "template";
  if (cfg.provider !== "mock") {
    const facts = phrasingFacts(spec, plan);
    try {
      const candidate = (await complete(cfg, PHRASE_SYSTEM, JSON.stringify(facts))).trim();
      if (acceptPhrasing(candidate, facts)) {
        summary = candidate;
        phraseBy = "model";
        phraseDetail = `${cfg.provider} phrasing passed the number guard`;
      } else {
        phraseDetail = "model phrasing rejected by number guard → template";
      }
    } catch (err) {
      phraseDetail = `model unavailable (${(err as Error).message}) → template`;
    }
  }
  trace.push({ step: "phrase", by: phraseBy, detail: phraseDetail, ms: elapsed(t0) });

  return { spec, plan, summary, provider: cfg.provider, trace };
}
