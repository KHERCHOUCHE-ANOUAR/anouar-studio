/**
 * Deterministic planner: typed spec in → architecture, risks, phases and estimate out.
 * No model is involved here. Every number traces back to `src/data/pricing.ts`.
 */
import { PRICING, type PricingTable } from "@/data/pricing";
import {
  BUDGET_BANDS,
  CORE_CAPABILITIES,
  INTEGRATIONS,
  TIMELINES,
  capability,
  labelOf,
  type CapabilityId,
} from "./catalogue";
import type { Estimate, Fit, Pattern, PatternId, Phase, Plan, Risk, RiskLevel, ScopeSpec } from "./types";

export const PATTERNS: Record<PatternId, Omit<Pattern, "why">> = {
  "tool-agent": {
    id: "tool-agent",
    name: "Tool-using agent",
    tagline: "One agent, an explicit state machine, typed tools. The model reads and phrases; code acts.",
  },
  "agentic-rag": {
    id: "agentic-rag",
    name: "Agentic RAG assistant",
    tagline: "Query planning, hybrid retrieval and re-ranking, answers with citations — and a refusal when evidence is missing.",
  },
  "document-pipeline": {
    id: "document-pipeline",
    name: "Document intelligence pipeline",
    tagline: "OCR, layout-aware extraction into a validated schema, confidence scores and a review queue.",
  },
  "workflow-orchestrator": {
    id: "workflow-orchestrator",
    name: "Event-driven agentic workflow",
    tagline: "Triggers, LLM steps for reading and writing, deterministic steps for deciding — with approval gates.",
  },
  "voice-agent": {
    id: "voice-agent",
    name: "Real-time voice agent",
    tagline: "Streaming speech in and out, a tight latency budget, and the same state machine as a chat agent.",
  },
  "vision-pipeline": {
    id: "vision-pipeline",
    name: "Vision pipeline",
    tagline: "Annotated data, a trained detection / segmentation model, measured on a held-out set, served behind an API.",
  },
  "multi-agent": {
    id: "multi-agent",
    name: "Supervised multi-agent system",
    tagline: "Specialist agents behind a supervisor graph, shared typed state, and evaluation per agent and end-to-end.",
  },
};

const has = (spec: ScopeSpec, id: CapabilityId) => spec.capabilities.includes(id);

export function coreCount(spec: ScopeSpec): number {
  return spec.capabilities.filter((c) => CORE_CAPABILITIES.includes(c)).length;
}

/** Ordered rules: the first that matches wins. Kept as a list so the decision is easy to read and test. */
export function choosePattern(spec: ScopeSpec): Pattern {
  const core = coreCount(spec);
  const rules: [boolean, PatternId, string][] = [
    [has(spec, "voice"), "voice-agent", "Voice changes everything about latency and turn-taking, so it drives the architecture."],
    [core >= 3, "multi-agent", `${core} core capabilities is too much for one prompt: split them into specialist agents under a supervisor.`],
    [has(spec, "computer-vision"), "vision-pipeline", "The core of the problem is visual, so the model and its dataset come first."],
    [has(spec, "document-extraction") && !has(spec, "conversational-agent"), "document-pipeline", "The value is in turning documents into reliable structured data."],
    [has(spec, "rag-knowledge"), "agentic-rag", "The answers live in your documents, so retrieval quality is the product."],
    [has(spec, "workflow-automation") && !has(spec, "conversational-agent"), "workflow-orchestrator", "It is a process to run, not a conversation to hold."],
    [has(spec, "document-extraction"), "document-pipeline", "Documents are the input that everything else depends on."],
    [true, "tool-agent", has(spec, "conversational-agent") ? "A focused conversational agent with typed tools covers it." : "Start with a single, well-instrumented agent and let discovery sharpen the scope."],
  ];
  const [, id, why] = rules.find(([match]) => match)!;
  return { ...PATTERNS[id], why };
}

const BASE_COMPONENTS = [
  "Provider-agnostic LLM gateway (Claude / Azure OpenAI / OpenAI) with an offline mock",
  "Evaluation harness with a golden set from your real cases",
  "Tracing, cost & quality dashboards",
];

export function components(spec: ScopeSpec, pattern: Pattern): string[] {
  const list: string[] = [];
  if (pattern.id === "multi-agent") list.push("Supervisor graph routing to specialist agents");
  for (const c of spec.capabilities) list.push(...capability(c).components);
  for (const i of spec.integrations) list.push(`Connector: ${labelOf(INTEGRATIONS, i)}`);
  if (has(spec, "integrations") && spec.integrations.length === 0) list.push("Connector to your system of record");
  list.push(...BASE_COMPONENTS);
  return [...new Set(list)];
}

const LEVEL_ORDER: Record<RiskLevel, number> = { high: 0, medium: 1, low: 2 };

export function risks(spec: ScopeSpec, fits: { budget: Fit; timeline: Fit } = { budget: "unknown", timeline: "unknown" }): Risk[] {
  const out: Risk[] = [];
  const r = (id: string, level: RiskLevel, title: string, mitigation: string) => out.push({ id, level, title, mitigation });
  const regulated = has(spec, "compliance-sensitive");

  if (regulated)
    r("regulated-data", "high", "Regulated or confidential data", "EU-hosted models (e.g. Azure OpenAI in-region), PII redaction before any model call, role-based access and an immutable audit log. DPIA support.");
  if (fits.budget === "below")
    r("budget", "high", "Budget below the estimate", "Start with Discovery + Prototype, prove the value on real data, then fund production from the result.");
  if (fits.timeline === "below")
    r("timeline", "high", "Timeline shorter than the plan", "Ship the prototype on the critical path first; harden in a second release. Scope is cut, never quality gates.");
  if (has(spec, "voice"))
    r("voice-latency", "high", "Voice latency", "Callers hang up above ~800 ms. Streaming STT/TTS, a small fast model for turn-taking, barge-in handling, latency measured per turn.");
  if (has(spec, "rag-knowledge") || has(spec, "conversational-agent"))
    r("hallucination", regulated ? "high" : "medium", "Confident wrong answers", "Answers grounded in retrieved evidence with citations, refusal when evidence is missing, faithfulness checks in the eval suite before every release.");
  if (has(spec, "document-extraction"))
    r("ocr-quality", "medium", "Scan quality and layout variety", "Per-field confidence, validation rules, and a human review queue under threshold. A labelled sample set from week one.");
  if (has(spec, "computer-vision"))
    r("vision-data", "medium", "Not enough labelled images", "Budget an annotation sprint, measure mAP / IoU on a held-out set, and active-learn on the hardest cases.");
  if (has(spec, "workflow-automation") && !has(spec, "human-in-the-loop"))
    r("autonomy", "medium", "Agents acting without review", "Approval gates on irreversible actions, dry-run mode, idempotent steps and a full audit trail.");
  if (spec.integrations.length >= 3)
    r("integration-surface", "medium", `${spec.integrations.length} systems to integrate`, "Sandbox credentials in week one; retried, idempotent connectors with contract tests for each API.");
  if (has(spec, "multilingual"))
    r("languages", "low", "Uneven quality across languages", "A per-language eval set (including dialects where relevant) and language-specific templates.");
  if (coreCount(spec) === 0)
    r("vague-scope", "low", "Scope still broad", "The discovery week turns the idea into measurable acceptance criteria before any build starts.");
  r("data-access", "low", "Waiting for data access", "Most AI projects slip waiting for data. A data-access checklist ships with the kickoff.");

  return out.sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]);
}

function roundDown(x: number, step: number) {
  return Math.floor(x / step) * step;
}
function roundUp(x: number, step: number) {
  return Math.ceil(x / step) * step;
}
const round1 = (x: number) => Math.round(x * 10) / 10;

export function phaseDays(spec: ScopeSpec, table: PricingTable = PRICING) {
  let prototype: number = table.base.prototype;
  let production: number = table.base.production;
  for (const c of spec.capabilities) {
    prototype += table.capabilityDays[c].prototype;
    production += table.capabilityDays[c].production;
  }
  const connectors = has(spec, "integrations") ? Math.max(1, spec.integrations.length) : 0;
  prototype += connectors * table.perIntegration.prototype;
  production += connectors * table.perIntegration.production;

  let factor = 1;
  const multipliers: { label: string; factor: number }[] = [];
  for (const c of spec.capabilities) {
    const m = table.multipliers[c];
    if (m) {
      factor *= m;
      multipliers.push({ label: `${capability(c).label} (production)`, factor: m });
    }
  }
  return { discovery: table.base.discovery, prototype, production: round1(production * factor), connectors, multipliers };
}

export function estimate(spec: ScopeSpec, table: PricingTable = PRICING): Estimate {
  const d = phaseDays(spec, table);
  const rate = table.dayRate;
  const lineItems = [
    { label: "Discovery", days: d.discovery, amount: d.discovery * rate },
    { label: "Prototype", days: d.prototype, amount: d.prototype * rate },
    { label: "Production", days: d.production, amount: Math.round(d.production * rate) },
  ];
  const totalDays = round1(d.discovery + d.prototype + d.production);
  const total = lineItems.reduce((s, l) => s + l.amount, 0);
  const starterTotal = (d.discovery + d.prototype) * rate;
  const runDays = table.run.baseDaysPerMonth + coreCount(spec) * table.run.perCoreCapabilityDaysPerMonth;
  return {
    currency: table.currency,
    dayRate: rate,
    lineItems,
    multipliers: d.multipliers,
    totalDays,
    total,
    low: roundDown(total * table.uncertainty.low, table.roundTo),
    high: roundUp(total * table.uncertainty.high, table.roundTo),
    starter: {
      low: roundDown(starterTotal * table.uncertainty.low, table.roundTo),
      high: roundUp(starterTotal * table.uncertainty.high, table.roundTo),
    },
    run: { daysPerMonth: runDays, monthly: Math.round(runDays * rate) },
  };
}

export function weeksFor(days: number, min: number, table: PricingTable = PRICING) {
  return Math.max(min, Math.ceil(days / table.daysPerWeek));
}

export function phases(spec: ScopeSpec, pattern: Pattern, table: PricingTable = PRICING): Phase[] {
  const d = phaseDays(spec, table);
  const protoDeliverables = [`Working ${pattern.name.toLowerCase()} on your real data`];
  for (const c of spec.capabilities) protoDeliverables.push(capability(c).prototype);
  protoDeliverables.push("Eval report against the golden set");

  const prodDeliverables = ["CI/CD, infrastructure as code, staging + production", "Observability: traces, cost and quality dashboards", "Security review, load test and runbook"];
  if (has(spec, "compliance-sensitive")) prodDeliverables.push("Audit log, data-residency and retention controls");
  if (has(spec, "human-in-the-loop")) prodDeliverables.push("Review / handoff console for your team");
  if (spec.integrations.length > 0) prodDeliverables.push(`Production connectors: ${spec.integrations.map((i) => labelOf(INTEGRATIONS, i)).join(", ")}`);

  return [
    { id: "discovery", name: "Discovery", weeks: Math.ceil(d.discovery / table.daysPerWeek), days: d.discovery, deliverables: ["Use-case map and success metrics", "Data audit and access checklist", "Architecture decision record", "Golden evaluation set (20–50 real cases)"] },
    { id: "prototype", name: "Prototype", weeks: weeksFor(d.prototype, table.minWeeks.prototype, table), days: d.prototype, deliverables: protoDeliverables },
    { id: "production", name: "Production", weeks: weeksFor(d.production, table.minWeeks.production, table), days: d.production, deliverables: prodDeliverables },
    { id: "run", name: "Run & improve", weeks: null, days: null, deliverables: ["Monthly eval runs and drift checks", "Model / provider upgrades without regressions", "Usage and cost report", "Small-improvements backlog"] },
  ];
}

export function budgetFit(spec: ScopeSpec, est: Pick<Estimate, "low" | "high">): Fit {
  const band = BUDGET_BANDS.find((b) => b.id === spec.budget);
  if (!band) return "unknown";
  if (band.max < est.low) return "below";
  if (band.min > est.high) return "above";
  return "within";
}

export function timelineFit(spec: ScopeSpec, weeksToProduction: number): Fit {
  const t = TIMELINES.find((x) => x.id === spec.timeline);
  if (!t) return "unknown";
  return weeksToProduction > t.maxWeeks ? "below" : "within";
}

export function complexity(spec: ScopeSpec): Plan["complexity"] {
  const n = coreCount(spec) + (has(spec, "compliance-sensitive") ? 1 : 0) + (spec.integrations.length >= 3 ? 1 : 0);
  return n <= 1 ? "Focused" : n <= 3 ? "Moderate" : "Ambitious";
}

export const money = (n: number, currency = PRICING.currency) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(n);

export function plan(spec: ScopeSpec, table: PricingTable = PRICING): Plan {
  const pattern = choosePattern(spec);
  const ph = phases(spec, pattern, table);
  const est = estimate(spec, table);
  const weeksToProduction = ph.reduce((s, p) => s + (p.weeks ?? 0), 0);
  const bFit = budgetFit(spec, est);
  const tFit = timelineFit(spec, weeksToProduction);

  const recommendations: string[] = [];
  if (bFit === "below") recommendations.push(`Start with Discovery + Prototype (${money(est.starter.low)} – ${money(est.starter.high)}) and decide on production with real results in hand.`);
  if (tFit === "below") {
    const protoReady = (ph[0].weeks ?? 0) + (ph[1].weeks ?? 0);
    recommendations.push(`A working prototype can be live in ${protoReady} weeks; production hardening follows in a second release.`);
  }
  if (coreCount(spec) >= 3) recommendations.push("Ship the highest-value agent first; add the others one at a time behind the same eval suite.");
  if (recommendations.length === 0) recommendations.push("The plan fits. Next step: a 30-minute call to confirm data access and success metrics.");

  return {
    pattern,
    components: components(spec, pattern),
    risks: risks(spec, { budget: bFit, timeline: tFit }),
    phases: ph,
    estimate: est,
    weeksToProduction,
    complexity: complexity(spec),
    budgetFit: bFit,
    timelineFit: tFit,
    recommendations,
  };
}
