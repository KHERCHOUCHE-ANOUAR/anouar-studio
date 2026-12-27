import { INDUSTRIES, labelOf } from "./catalogue";
import { money } from "./plan";
import type { Plan, ScopeSpec } from "./types";

// Keep acronyms intact: "OCR, layout…" stays "OCR", "Tool-using" becomes "tool-using".
const lowerFirst = (s: string) => (s && !/^[A-Z]{2}/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
const article = (word: string) => (/^[aeiou]/i.test(word) ? "an" : "a");

/** Deterministic summary. Used by the mock provider and whenever the model's phrasing is rejected. */
export function templateSummary(spec: ScopeSpec, plan: Plan): string {
  const [discovery, prototype, production] = plan.phases;
  const sector = spec.industry && spec.industry !== "other" ? ` for a ${labelOf(INDUSTRIES, spec.industry).toLowerCase()} team` : "";
  const topRisk = plan.risks[0];
  return [
    `I would build this as ${article(plan.pattern.name)} ${lowerFirst(plan.pattern.name)}${sector}: ${lowerFirst(plan.pattern.tagline)}`,
    `The plan is ${plan.weeksToProduction} weeks to production — ${discovery.weeks} week of discovery, ${prototype.weeks} weeks to a working prototype on your data, then ${production.weeks} weeks of hardening — for an indicative ${money(plan.estimate.low)} – ${money(plan.estimate.high)}.`,
    topRisk ? `The main risk to manage is ${lowerFirst(topRisk.title)}. ${topRisk.mitigation}` : "",
  ]
    .filter(Boolean)
    .join(" ");
}

/** The facts the model is allowed to phrase. It may not add anything that is not in here. */
export function phrasingFacts(spec: ScopeSpec, plan: Plan) {
  return {
    problem: spec.problem,
    sector: spec.industry ? labelOf(INDUSTRIES, spec.industry) : null,
    architecture: plan.pattern.name,
    architectureWhy: plan.pattern.why,
    weeksToProduction: plan.weeksToProduction,
    phases: plan.phases.filter((p) => p.weeks !== null).map((p) => ({ name: p.name, weeks: p.weeks })),
    estimate: `${money(plan.estimate.low)} – ${money(plan.estimate.high)}`,
    topRisks: plan.risks.slice(0, 2).map((r) => r.title),
    recommendation: plan.recommendations[0],
  };
}

function numbersIn(text: string): string[] {
  return (text.match(/\d[\d,.]*/g) ?? []).map((n) => n.replace(/[,.]+$/, "").replace(/,/g, ""));
}

/**
 * Guard on the model's phrasing: every number it writes must already exist in the facts.
 * A model that invents a price, a duration or a percentage gets replaced by the template.
 */
export function acceptPhrasing(candidate: string, facts: object): boolean {
  const text = candidate.trim();
  if (text.length < 40 || text.length > 1200) return false;
  const allowed = new Set(numbersIn(JSON.stringify(facts)));
  return numbersIn(text).every((n) => allowed.has(n));
}
