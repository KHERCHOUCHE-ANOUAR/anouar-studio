/**
 * Eval-style fixtures for the scoping agent: realistic client needs → the capabilities the spec
 * must contain and the architecture pattern the deterministic planner must choose.
 * They run on the offline mock extractor in CI; the same needs can be replayed against a real model.
 */
import type { CapabilityId } from "@/lib/scope/catalogue";
import type { PatternId, ScopeChips } from "@/lib/scope/types";

export interface ScopeEval {
  name: string;
  need: string;
  chips?: ScopeChips;
  expectCapabilities: CapabilityId[];
  forbidCapabilities?: CapabilityId[];
  expectPattern: PatternId;
}

export const SCOPE_EVALS: ScopeEval[] = [
  {
    name: "clinic WhatsApp receptionist",
    need: "We run three dental clinics. We want a WhatsApp assistant that books appointments and answers patient questions in French and Arabic, and hands off to our staff when needed.",
    expectCapabilities: ["conversational-agent", "multilingual", "compliance-sensitive", "human-in-the-loop", "integrations"],
    forbidCapabilities: ["voice", "computer-vision"],
    expectPattern: "tool-agent",
  },
  {
    name: "accounts-payable invoice extraction",
    need: "Our accounts payable team receives 3,000 supplier invoices a month as PDFs and scans. Extract the fields, match them against purchase orders in SAP and route exceptions to a reviewer.",
    expectCapabilities: ["document-extraction", "workflow-automation", "human-in-the-loop", "integrations"],
    forbidCapabilities: ["conversational-agent"],
    expectPattern: "document-pipeline",
  },
  {
    name: "maintenance knowledge assistant",
    need: "Engineers waste hours searching 20 years of maintenance manuals and internal wiki pages. We want an assistant they can ask questions to, with citations to the source page.",
    expectCapabilities: ["rag-knowledge", "conversational-agent"],
    forbidCapabilities: ["document-extraction"],
    expectPattern: "agentic-rag",
  },
  {
    name: "COD order confirmation",
    need: "Cash-on-delivery store on Shopify: message customers on WhatsApp to confirm each new order, flag likely fraud and sync the status back automatically.",
    expectCapabilities: ["conversational-agent", "workflow-automation", "integrations"],
    forbidCapabilities: ["voice"],
    expectPattern: "tool-agent",
  },
  {
    name: "voice line for a rental agency",
    need: "A car rental agency wants a voice agent on its phone line that answers calls 24/7, takes bookings and transfers to a human for damage claims.",
    expectCapabilities: ["voice", "conversational-agent", "human-in-the-loop"],
    expectPattern: "voice-agent",
  },
  {
    name: "visual defect inspection",
    need: "Detect defects on aircraft panels from inspection photos and produce a report that quality engineers validate before sign-off.",
    expectCapabilities: ["computer-vision", "human-in-the-loop"],
    forbidCapabilities: ["conversational-agent", "voice"],
    expectPattern: "vision-pipeline",
  },
  {
    name: "multi-agent marketing studio",
    need: "Our marketing team wants several AI agents that research competitors, draft LinkedIn posts and newsletters from our product docs, route drafts for approval before publishing, and a dashboard of performance.",
    expectCapabilities: ["rag-knowledge", "workflow-automation", "analytics-dashboard", "human-in-the-loop"],
    expectPattern: "multi-agent",
  },
  {
    name: "deposition analysis for a law firm",
    need: "Law firm: analyse deposition transcripts, extract key admissions and contradictions, and let associates ask questions across the case file. The data is confidential and must stay in the EU.",
    chips: { industry: "legal" },
    expectCapabilities: ["document-extraction", "rag-knowledge", "compliance-sensitive"],
    expectPattern: "multi-agent",
  },
];
