import { describe, expect, it } from "vitest";
import { PRICING } from "@/data/pricing";
import type { CapabilityId } from "@/lib/scope/catalogue";
import { budgetFit, choosePattern, estimate, phaseDays, plan, risks } from "@/lib/scope/plan";
import type { ScopeSpec } from "@/lib/scope/types";

const spec = (capabilities: CapabilityId[], extra: Partial<ScopeSpec> = {}): ScopeSpec => ({
  problem: "Test problem.", capabilities, integrations: [], industry: null, languages: [], dataSources: [], timeline: null, budget: null, derived: [], ...extra,
});

describe("choosePattern", () => {
  it("voice wins over everything", () => {
    expect(choosePattern(spec(["voice", "rag-knowledge", "document-extraction", "workflow-automation"])).id).toBe("voice-agent");
  });
  it("three core capabilities → multi-agent", () => {
    expect(choosePattern(spec(["rag-knowledge", "document-extraction", "analytics-dashboard"])).id).toBe("multi-agent");
  });
  it("non-core capabilities do not count towards multi-agent", () => {
    expect(choosePattern(spec(["rag-knowledge", "multilingual", "compliance-sensitive", "human-in-the-loop", "integrations"])).id).toBe("agentic-rag");
  });
  it("workflow without conversation → orchestrator; empty spec → tool agent", () => {
    expect(choosePattern(spec(["workflow-automation"])).id).toBe("workflow-orchestrator");
    expect(choosePattern(spec([])).id).toBe("tool-agent");
  });
});

describe("estimate (pricing table)", () => {
  it("adds base + capability + connector days per phase", () => {
    const d = phaseDays(spec(["rag-knowledge", "integrations"], { integrations: ["crm", "email"] }));
    expect(d.prototype).toBe(PRICING.base.prototype + 5 + 2 * PRICING.perIntegration.prototype);
    expect(d.production).toBe(PRICING.base.production + 8 + 2 * PRICING.perIntegration.production);
    expect(d.connectors).toBe(2);
  });
  it("assumes one connector when integrations are needed but none are named", () => {
    expect(phaseDays(spec(["integrations"])).connectors).toBe(1);
  });
  it("applies the compliance multiplier to production only", () => {
    const plain = phaseDays(spec(["rag-knowledge"]));
    const regulated = phaseDays(spec(["rag-knowledge", "compliance-sensitive"]));
    expect(regulated.prototype).toBe(plain.prototype + 1);
    expect(regulated.production).toBeCloseTo((plain.production + 4) * 1.15, 1);
    expect(regulated.multipliers).toHaveLength(1);
  });
  it("produces a rounded range around the total", () => {
    const e = estimate(spec(["conversational-agent", "rag-knowledge"]));
    expect(e.total).toBe(e.lineItems.reduce((s, l) => s + l.amount, 0));
    expect(e.low % PRICING.roundTo).toBe(0);
    expect(e.high % PRICING.roundTo).toBe(0);
    expect(e.low).toBeLessThanOrEqual(e.total);
    expect(e.high).toBeGreaterThanOrEqual(e.total);
    expect(e.starter.high).toBeLessThan(e.high);
  });
  it("is monotonic: more capabilities never cost less", () => {
    const a = estimate(spec(["rag-knowledge"])).total;
    const b = estimate(spec(["rag-knowledge", "human-in-the-loop"])).total;
    expect(b).toBeGreaterThan(a);
  });
  it("prices the run retainer from core capabilities", () => {
    const e = estimate(spec(["rag-knowledge", "workflow-automation", "multilingual"]));
    expect(e.run.daysPerMonth).toBe(PRICING.run.baseDaysPerMonth + 2 * PRICING.run.perCoreCapabilityDaysPerMonth);
  });
});

describe("fit, phases and risks", () => {
  it("flags a budget band below the estimate and recommends starting small", () => {
    const s = spec(["rag-knowledge", "document-extraction", "workflow-automation"], { budget: "lt-5k" });
    const p = plan(s);
    expect(p.budgetFit).toBe("below");
    expect(p.risks[0].id).toBe("budget");
    expect(p.recommendations[0]).toMatch(/Discovery \+ Prototype/);
  });
  it("classifies budget bands", () => {
    expect(budgetFit(spec([], { budget: "15-40k" }), { low: 20000, high: 26000 })).toBe("within");
    expect(budgetFit(spec([], { budget: "40k-plus" }), { low: 9000, high: 12000 })).toBe("above");
    expect(budgetFit(spec([]), { low: 1, high: 2 })).toBe("unknown");
  });
  it("flags an ASAP timeline that the plan cannot meet", () => {
    const p = plan(spec(["voice", "rag-knowledge"], { timeline: "asap" }));
    expect(p.timelineFit).toBe("below");
    expect(p.risks.some((r) => r.id === "timeline")).toBe(true);
  });
  it("builds four phases with a 1-week discovery and minimum lengths", () => {
    const p = plan(spec([]));
    expect(p.phases.map((x) => x.id)).toEqual(["discovery", "prototype", "production", "run"]);
    expect(p.phases[0].weeks).toBe(1);
    expect(p.phases[1].weeks).toBeGreaterThanOrEqual(PRICING.minWeeks.prototype);
    expect(p.phases[3].weeks).toBeNull();
    expect(p.weeksToProduction).toBe(p.phases.reduce((s, x) => s + (x.weeks ?? 0), 0));
  });
  it("orders risks high → low and escalates hallucination for regulated data", () => {
    const r = risks(spec(["rag-knowledge", "compliance-sensitive", "multilingual"]));
    const order = { high: 0, medium: 1, low: 2 };
    expect(r.map((x) => order[x.level])).toEqual([...r.map((x) => order[x.level])].sort());
    expect(r.find((x) => x.id === "hallucination")?.level).toBe("high");
    expect(r.at(-1)?.id).toBe("data-access");
  });
  it("components are de-duplicated and include connectors", () => {
    const p = plan(spec(["conversational-agent", "integrations"], { integrations: ["whatsapp", "calendar"] }));
    expect(new Set(p.components).size).toBe(p.components.length);
    expect(p.components).toContain("Connector: WhatsApp");
  });
});
