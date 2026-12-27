/**
 * The fixed vocabulary of the scoping agent.
 *
 * The LLM (or the offline mock) may only answer with ids from these lists. Anything else is
 * dropped by `sanitiseExtraction` before deterministic code sees it.
 */

export const CAPABILITIES = [
  {
    id: "conversational-agent",
    label: "Conversational agent",
    core: true,
    blurb: "Chat or messaging assistant that understands requests and calls tools.",
    prototype: "Conversational flow with tool calls on a sandbox of your data",
    components: ["Explicit state machine (LangGraph) for dialogue & tool routing", "Typed tool layer — side effects only in code"],
  },
  {
    id: "rag-knowledge",
    label: "RAG knowledge assistant",
    core: true,
    blurb: "Answers grounded in your documents, with citations.",
    prototype: "Grounded Q&A with citations over a representative document set",
    components: ["Ingestion & chunking pipeline", "Hybrid search (vector + BM25) with re-ranking", "Citation-grounded answer generation"],
  },
  {
    id: "document-extraction",
    label: "Document extraction",
    core: true,
    blurb: "Turns PDFs, scans and forms into validated structured data.",
    prototype: "Field extraction with per-field confidence on 50+ real documents",
    components: ["OCR + layout parsing", "Schema-validated field extraction", "Confidence scoring & validation rules"],
  },
  {
    id: "workflow-automation",
    label: "Workflow automation",
    core: true,
    blurb: "Multi-step processes run by agents, triggered by events.",
    prototype: "One end-to-end workflow running on real triggers in a sandbox",
    components: ["Event-driven orchestrator with retries & idempotency", "Approval gates on irreversible actions"],
  },
  {
    id: "voice",
    label: "Voice",
    core: true,
    blurb: "Phone or voice interface with real-time speech.",
    prototype: "Inbound call flow with streaming speech-to-text and text-to-speech",
    components: ["Streaming STT / TTS", "Telephony bridge (SIP / Twilio)", "Barge-in & latency budget"],
  },
  {
    id: "analytics-dashboard",
    label: "Analytics dashboard",
    core: true,
    blurb: "KPIs, insights and reports on top of the AI system.",
    prototype: "Dashboard with the 3–5 KPIs agreed in discovery",
    components: ["Metrics store & KPI dashboard", "Scheduled insight reports"],
  },
  {
    id: "computer-vision",
    label: "Computer vision",
    core: true,
    blurb: "Detection, segmentation or inspection on images and video.",
    prototype: "Detection / segmentation model benchmarked on a held-out set",
    components: ["Annotation workflow & dataset versioning", "Vision model training & evaluation (mAP / IoU)"],
  },
  {
    id: "integrations",
    label: "Integrations",
    core: false,
    blurb: "Connectors to the tools you already use.",
    prototype: "Read-only connectors to your systems",
    components: [],
  },
  {
    id: "human-in-the-loop",
    label: "Human in the loop",
    core: false,
    blurb: "Review queues, approvals and handoffs to people.",
    prototype: "Review / handoff queue for low-confidence cases",
    components: ["Human review & handoff queue"],
  },
  {
    id: "multilingual",
    label: "Multilingual",
    core: false,
    blurb: "Works across several languages in the same deployment.",
    prototype: "Language detection and replies in every target language",
    components: ["Language detection & per-language templates / eval sets"],
  },
  {
    id: "compliance-sensitive",
    label: "Compliance-sensitive",
    core: false,
    blurb: "Regulated or confidential data (health, finance, legal, public).",
    prototype: "PII redaction before any model call",
    components: ["PII redaction & data-residency controls", "Immutable audit log"],
  },
] as const;

export type CapabilityId = (typeof CAPABILITIES)[number]["id"];
export const CAPABILITY_IDS = CAPABILITIES.map((c) => c.id) as CapabilityId[];
export const CORE_CAPABILITIES = CAPABILITIES.filter((c) => c.core).map((c) => c.id) as CapabilityId[];

export const INTEGRATIONS = [
  { id: "crm", label: "CRM" },
  { id: "erp", label: "ERP" },
  { id: "email", label: "Email" },
  { id: "calendar", label: "Calendar" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "ecommerce", label: "E-commerce platform" },
  { id: "helpdesk", label: "Helpdesk" },
  { id: "chat-ops", label: "Slack / Teams" },
  { id: "docs-platform", label: "SharePoint / Drive / Confluence" },
  { id: "database", label: "Database / warehouse" },
] as const;
export type IntegrationId = (typeof INTEGRATIONS)[number]["id"];
export const INTEGRATION_IDS = INTEGRATIONS.map((i) => i.id) as IntegrationId[];

export const INDUSTRIES = [
  { id: "healthcare", label: "Healthcare", regulated: true },
  { id: "finance", label: "Finance & insurance", regulated: true },
  { id: "legal", label: "Legal", regulated: true },
  { id: "public", label: "Public sector", regulated: true },
  { id: "ecommerce", label: "E-commerce & retail", regulated: false },
  { id: "manufacturing", label: "Manufacturing", regulated: false },
  { id: "energy", label: "Energy & utilities", regulated: false },
  { id: "logistics", label: "Logistics", regulated: false },
  { id: "saas", label: "SaaS & tech", regulated: false },
  { id: "other", label: "Other", regulated: false },
] as const;
export type IndustryId = (typeof INDUSTRIES)[number]["id"];
export const INDUSTRY_IDS = INDUSTRIES.map((i) => i.id) as IndustryId[];

export const DATA_SOURCES = [
  { id: "pdfs", label: "PDFs & scans" },
  { id: "emails", label: "Emails" },
  { id: "wiki", label: "Wiki / knowledge base" },
  { id: "database", label: "Database / SQL" },
  { id: "crm-erp", label: "CRM / ERP" },
  { id: "spreadsheets", label: "Spreadsheets" },
  { id: "images", label: "Images / video" },
  { id: "audio", label: "Calls / audio" },
] as const;
export type DataSourceId = (typeof DATA_SOURCES)[number]["id"];
export const DATA_SOURCE_IDS = DATA_SOURCES.map((d) => d.id) as DataSourceId[];

export const LANGUAGES = [
  { id: "en", label: "English" },
  { id: "fr", label: "French" },
  { id: "ar", label: "Arabic" },
  { id: "es", label: "Spanish" },
  { id: "de", label: "German" },
] as const;
export type LanguageId = (typeof LANGUAGES)[number]["id"];
export const LANGUAGE_IDS = LANGUAGES.map((l) => l.id) as LanguageId[];

export const TIMELINES = [
  { id: "asap", label: "ASAP (< 1 month)", maxWeeks: 4 },
  { id: "1-3m", label: "1–3 months", maxWeeks: 13 },
  { id: "3-6m", label: "3–6 months", maxWeeks: 26 },
  { id: "flexible", label: "Flexible", maxWeeks: Number.POSITIVE_INFINITY },
] as const;
export type TimelineId = (typeof TIMELINES)[number]["id"];
export const TIMELINE_IDS = TIMELINES.map((t) => t.id) as TimelineId[];

export const BUDGET_BANDS = [
  { id: "lt-5k", label: "< $5k", min: 0, max: 5_000 },
  { id: "5-15k", label: "$5k – $15k", min: 5_000, max: 15_000 },
  { id: "15-40k", label: "$15k – $40k", min: 15_000, max: 40_000 },
  { id: "40k-plus", label: "$40k +", min: 40_000, max: Number.POSITIVE_INFINITY },
] as const;
export type BudgetBandId = (typeof BUDGET_BANDS)[number]["id"];
export const BUDGET_BAND_IDS = BUDGET_BANDS.map((b) => b.id) as BudgetBandId[];

export function capability(id: CapabilityId) {
  return CAPABILITIES.find((c) => c.id === id)!;
}
export function labelOf<T extends { id: string; label: string }>(list: readonly T[], id: string): string {
  return list.find((x) => x.id === id)?.label ?? id;
}
