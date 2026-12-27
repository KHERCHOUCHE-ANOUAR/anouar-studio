/**
 * The public pricing table behind every estimate the scoping agent produces.
 *
 * Everything is in engineer-days so the maths stays transparent: days × day rate × multipliers,
 * then an uncertainty band. Edit the numbers here; the engine and the UI pick them up.
 */
import type { CapabilityId } from "@/lib/scope/catalogue";

export const PRICING = {
  currency: "USD",
  /** One senior AI engineer / architect day (8 h). */
  dayRate: 640,
  /** A working week = 5 engineer-days. Weeks are rounded up. */
  daysPerWeek: 5,

  /** Fixed baseline for every engagement, per phase. */
  base: {
    discovery: 5, // use-case map, data audit, architecture decision, eval set
    prototype: 3, // scaffolding, LLM gateway + mock, eval harness, demo UI
    production: 6, // CI/CD, IaC, observability, security review, docs & handover
  },

  /** Extra days each capability adds to the prototype and production phases. */
  capabilityDays: {
    "conversational-agent": { prototype: 4, production: 6 },
    "rag-knowledge": { prototype: 5, production: 8 },
    "document-extraction": { prototype: 5, production: 8 },
    "workflow-automation": { prototype: 3, production: 5 },
    voice: { prototype: 5, production: 8 },
    "analytics-dashboard": { prototype: 3, production: 4 },
    "computer-vision": { prototype: 6, production: 9 },
    integrations: { prototype: 0, production: 0 }, // priced per connector below
    "human-in-the-loop": { prototype: 2, production: 3 },
    multilingual: { prototype: 1, production: 2 },
    "compliance-sensitive": { prototype: 1, production: 4 },
  } satisfies Record<CapabilityId, { prototype: number; production: number }>,

  /** Each named connector (CRM, ERP, WhatsApp…). If integrations are needed but none are named, one is assumed. */
  perIntegration: { prototype: 1, production: 2 },

  /** Applied to production days only: regulated data means more review, documentation and controls. */
  multipliers: {
    "compliance-sensitive": 1.15,
  } as Partial<Record<CapabilityId, number>>,

  /** The estimate is a range, not a number: low = total × low, high = total × high, rounded to `roundTo`. */
  uncertainty: { low: 0.9, high: 1.2 },
  roundTo: 500,

  /** Minimum phase lengths in weeks. */
  minWeeks: { prototype: 2, production: 2 },

  /** Optional "Run & improve" retainer, per month. */
  run: { baseDaysPerMonth: 2, perCoreCapabilityDaysPerMonth: 0.5 },
} as const;

export type PricingTable = typeof PRICING;
