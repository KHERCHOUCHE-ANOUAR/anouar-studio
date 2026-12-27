import type {
  BudgetBandId,
  CapabilityId,
  DataSourceId,
  IndustryId,
  IntegrationId,
  LanguageId,
  TimelineId,
} from "./catalogue";

/** Optional structured hints the visitor picks as chips. Chips always win over extraction. */
export interface ScopeChips {
  industry?: IndustryId | null;
  dataSources?: DataSourceId[];
  languages?: LanguageId[];
  timeline?: TimelineId | null;
  budget?: BudgetBandId | null;
}

export interface ScopeRequest {
  need: string;
  chips?: ScopeChips;
}

/** What the model (or the mock) is allowed to return: ids from the catalogue + one sentence. */
export interface Extraction {
  problem: string;
  capabilities: CapabilityId[];
  integrations: IntegrationId[];
  industry: IndustryId | null;
  languages: LanguageId[];
}

/** The typed spec deterministic code plans from (extraction merged with chips + derivation rules). */
export interface ScopeSpec {
  problem: string;
  capabilities: CapabilityId[];
  integrations: IntegrationId[];
  industry: IndustryId | null;
  languages: LanguageId[];
  dataSources: DataSourceId[];
  timeline: TimelineId | null;
  budget: BudgetBandId | null;
  /** Human-readable reasons for every capability the rules added. */
  derived: string[];
}

export type PatternId =
  | "tool-agent"
  | "agentic-rag"
  | "document-pipeline"
  | "workflow-orchestrator"
  | "voice-agent"
  | "vision-pipeline"
  | "multi-agent";

export interface Pattern {
  id: PatternId;
  name: string;
  tagline: string;
  why: string;
}

export type RiskLevel = "high" | "medium" | "low";
export interface Risk {
  id: string;
  level: RiskLevel;
  title: string;
  mitigation: string;
}

export type PhaseId = "discovery" | "prototype" | "production" | "run";
export interface Phase {
  id: PhaseId;
  name: string;
  /** null for the open-ended Run phase. */
  weeks: number | null;
  days: number | null;
  deliverables: string[];
}

export interface LineItem {
  label: string;
  days: number;
  amount: number;
}

export interface Estimate {
  currency: string;
  dayRate: number;
  lineItems: LineItem[];
  multipliers: { label: string; factor: number }[];
  totalDays: number;
  total: number;
  low: number;
  high: number;
  /** Discovery + prototype only — the "start small" option. */
  starter: { low: number; high: number };
  run: { daysPerMonth: number; monthly: number };
}

export type Fit = "within" | "below" | "above" | "unknown";

export interface Plan {
  pattern: Pattern;
  components: string[];
  risks: Risk[];
  phases: Phase[];
  estimate: Estimate;
  weeksToProduction: number;
  complexity: "Focused" | "Moderate" | "Ambitious";
  budgetFit: Fit;
  timelineFit: Fit;
  recommendations: string[];
}

export interface TraceStep {
  step: "validate" | "extract" | "decide" | "phrase";
  by: "code" | "model" | "mock";
  detail: string;
  ms: number;
}

export interface Proposal {
  spec: ScopeSpec;
  plan: Plan;
  summary: string;
  provider: string;
  trace: TraceStep[];
}
