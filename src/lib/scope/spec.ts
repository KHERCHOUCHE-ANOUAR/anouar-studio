import {
  BUDGET_BAND_IDS,
  CAPABILITY_IDS,
  DATA_SOURCE_IDS,
  INDUSTRIES,
  INDUSTRY_IDS,
  INTEGRATION_IDS,
  LANGUAGE_IDS,
  TIMELINE_IDS,
  labelOf,
  type CapabilityId,
} from "./catalogue";
import type { Extraction, ScopeChips, ScopeSpec } from "./types";

export const MAX_NEED_CHARS = 2000;
export const MIN_NEED_CHARS = 20;
const MAX_PROBLEM_CHARS = 220;

function pickList<T extends string>(raw: unknown, allowed: readonly T[]): T[] {
  if (!Array.isArray(raw)) return [];
  const set = new Set(raw.filter((x): x is T => typeof x === "string" && (allowed as readonly string[]).includes(x)));
  // Catalogue order, not model order: output is stable whatever the model returns.
  return allowed.filter((id) => set.has(id));
}

function pickOne<T extends string>(raw: unknown, allowed: readonly T[]): T | null {
  return typeof raw === "string" && (allowed as readonly string[]).includes(raw) ? (raw as T) : null;
}

function cleanText(raw: unknown, max: number): string {
  if (typeof raw !== "string") return "";
  const t = raw.replace(/\s+/g, " ").trim();
  return t.length > max ? `${t.slice(0, max - 1).trimEnd()}…` : t;
}

/** Turn whatever the model returned into a valid `Extraction`. Unknown ids are dropped, never trusted. */
export function sanitiseExtraction(raw: unknown, fallbackProblem: string): Extraction {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    problem: cleanText(o.problem, MAX_PROBLEM_CHARS) || cleanText(fallbackProblem, MAX_PROBLEM_CHARS),
    capabilities: pickList(o.capabilities, CAPABILITY_IDS),
    integrations: pickList(o.integrations, INTEGRATION_IDS),
    industry: pickOne(o.industry, INDUSTRY_IDS),
    languages: pickList(o.languages, LANGUAGE_IDS),
  };
}

export function sanitiseChips(raw: unknown): ScopeChips {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    industry: pickOne(o.industry, INDUSTRY_IDS),
    dataSources: pickList(o.dataSources, DATA_SOURCE_IDS),
    languages: pickList(o.languages, LANGUAGE_IDS),
    timeline: pickOne(o.timeline, TIMELINE_IDS),
    budget: pickOne(o.budget, BUDGET_BAND_IDS),
  };
}

export type NeedCheck = { ok: true; need: string } | { ok: false; error: string };

export function validateNeed(raw: unknown): NeedCheck {
  if (typeof raw !== "string") return { ok: false, error: "Describe your project in a few sentences." };
  const need = raw.trim();
  if (need.length < MIN_NEED_CHARS) return { ok: false, error: `Tell me a little more (at least ${MIN_NEED_CHARS} characters).` };
  if (need.length > MAX_NEED_CHARS) return { ok: false, error: `Please keep it under ${MAX_NEED_CHARS} characters.` };
  return { ok: true, need };
}

/**
 * Merge extraction + chips and apply the derivation rules. Deterministic: same input, same spec.
 * Chips always override what the model inferred.
 */
export function buildSpec(extraction: Extraction, chips: ScopeChips = {}): ScopeSpec {
  const caps = new Set<CapabilityId>(extraction.capabilities);
  const derived: string[] = [];
  const add = (id: CapabilityId, reason: string) => {
    if (!caps.has(id)) {
      caps.add(id);
      derived.push(reason);
    }
  };

  const industry = chips.industry ?? extraction.industry;
  const languages = LANGUAGE_IDS.filter((l) => extraction.languages.includes(l) || (chips.languages ?? []).includes(l));
  const integrations = [...extraction.integrations];
  if ((chips.dataSources ?? []).includes("crm-erp") && !integrations.includes("crm") && !integrations.includes("erp")) {
    integrations.push("crm");
    derived.push("CRM / ERP listed as a data source → a CRM connector is planned");
  }

  if (languages.length >= 2) add("multilingual", `${languages.length} languages → multilingual`);
  const regulated = INDUSTRIES.find((i) => i.id === industry)?.regulated;
  if (regulated && industry) add("compliance-sensitive", `${labelOf(INDUSTRIES, industry)} is a regulated sector → compliance-sensitive`);
  if (integrations.length > 0) add("integrations", "Named systems to connect → integrations");
  if (caps.has("voice") && !caps.has("conversational-agent")) add("conversational-agent", "Voice needs a dialogue manager → conversational agent");

  return {
    problem: extraction.problem,
    capabilities: CAPABILITY_IDS.filter((c) => caps.has(c)),
    integrations: INTEGRATION_IDS.filter((i) => integrations.includes(i)),
    industry,
    languages,
    dataSources: chips.dataSources ?? [],
    timeline: chips.timeline ?? null,
    budget: chips.budget ?? null,
    derived,
  };
}
