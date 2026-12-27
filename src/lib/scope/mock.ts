/**
 * Offline, deterministic stand-in for the model. Keyword rules → the same `Extraction` shape the
 * LLM must return. Used when STUDIO_LLM_PROVIDER=mock (the default), in tests, and as fallback.
 */
import type { CapabilityId, IndustryId, IntegrationId, LanguageId } from "./catalogue";
import type { Extraction } from "./types";

const CAPABILITY_RULES: [CapabilityId, RegExp][] = [
  ["conversational-agent", /\b(chat|chatbot|conversational|assistant|copilot|customer (support|service)|support (team|desk)|faq|receptionist|whatsapp|messag(e|es|ing) (customers|clients)|talk to|ask (it )?questions?)/],
  ["rag-knowledge", /\b(knowledge( base)?|documentation|product docs|internal docs|manuals?|wiki|policies|procedures|rag\b|retriev|search (through|across|our)|searching|semantic search|citations?|case files?|ask (it )?questions? (across|about|over|on))/],
  ["document-extraction", /\b(invoices?|pdfs?|scan(s|ned)?|extract(ion|s|ing)?|contracts?|forms?|ocr|receipts?|purchase orders?|kyc|claims|transcripts?|statements)\b/],
  ["workflow-automation", /\b(automat\w*|workflows?|triage|rout(e|es|ing)\b|follow[- ]?ups?|orchestrat\w*|confirm (each|every|new)? ?orders?|order confirmation|reconcil\w*|sync\w*|pipeline)/],
  ["voice", /\b(voice|phone( line| calls?)?|calls? (from|with) (customers|clients|patients)|inbound calls?|answers? calls|ivr|speech|call cent(er|re))\b/],
  ["analytics-dashboard", /\b(dashboards?|analytics|kpis?|insights?|reporting|weekly reports?|trends|metrics)\b/],
  ["computer-vision", /\b(photos?|images? (of|from)|camera|video feeds?|visual inspection|defects?|computer vision|cctv|satellite|point[- ]clouds?|x-?rays?)\b/],
  ["human-in-the-loop", /\b(approv\w*|review(er|ers|s)?\b|human|validat\w*|escalat\w*|hand ?offs?|hands? off|transfers? to)/],
  ["multilingual", /\b(multilingual|multi-lingual|bilingual|several languages|translat\w*)\b/],
  ["compliance-sensitive", /\b(gdpr|hipaa|compliance|regulat\w*|patients?|medical|clinical|confidential|pii|personal data|sensitive|stay in the eu|data residency)\b/],
];

const INTEGRATION_RULES: [IntegrationId, RegExp][] = [
  ["crm", /\b(crm|salesforce|hubspot|pipedrive)\b/],
  ["erp", /\b(erp|sap|odoo|netsuite|dynamics)\b/],
  ["email", /\b(emails?|e-mails?|gmail|outlook|inbox(es)?|mailbox(es)?)\b/],
  ["calendar", /\b(calendar|appointments?|bookings?|schedul\w*)\b/],
  ["whatsapp", /\bwhatsapp\b/],
  ["ecommerce", /\b(shopify|woocommerce|magento|e-?commerce|online store)\b/],
  ["helpdesk", /\b(zendesk|freshdesk|intercom|helpdesk|tickets?)\b/],
  ["chat-ops", /\b(slack|ms teams|microsoft teams)\b/],
  ["docs-platform", /\b(sharepoint|google drive|confluence|notion)\b/],
  ["database", /\b(sql|postgres\w*|database|data warehouse|snowflake|bigquery)\b/],
];

const INDUSTRY_RULES: [IndustryId, RegExp][] = [
  ["healthcare", /\b(clinic|patients?|hospital|medical|dental|pharma\w*|health\w*)\b/],
  ["legal", /\b(law firm|legal|lawyers?|litigation|depositions?|attorneys?)\b/],
  ["finance", /\b(bank\w*|insurance|insurer|fintech|accounts payable|accounting|lending)\b/],
  ["public", /\b(government|public sector|municipal\w*|ministry)\b/],
  ["ecommerce", /\b(e-?commerce|shopify|online store|retail\w*|cash[- ]on[- ]delivery|cod)\b/],
  ["energy", /\b(energy|utility|utilities|power lines?|grid)\b/],
  ["manufacturing", /\b(factory|manufactur\w*|aircraft|aerospace|production line|industrial)\b/],
  ["logistics", /\b(logistics|shipping|warehouse|freight|delivery fleet)\b/],
  ["saas", /\b(saas|startup|software company|b2b platform)\b/],
];

const LANGUAGE_RULES: [LanguageId, RegExp][] = [
  ["en", /\benglish\b/],
  ["fr", /\b(french|français|francais)\b/],
  ["ar", /\b(arabic|darija|العربية)/],
  ["es", /\bspanish\b/],
  ["de", /\bgerman\b/],
];

export function firstSentence(text: string, max = 200): string {
  const t = text.replace(/\s+/g, " ").trim();
  const m = t.match(/^(.+?[.!?])(\s|$)/);
  const s = (m ? m[1] : t).trim();
  return s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s;
}

export function mockExtract(need: string): Extraction {
  const t = need.toLowerCase();
  return {
    problem: firstSentence(need),
    capabilities: CAPABILITY_RULES.filter(([, re]) => re.test(t)).map(([id]) => id),
    integrations: INTEGRATION_RULES.filter(([, re]) => re.test(t)).map(([id]) => id),
    industry: INDUSTRY_RULES.find(([, re]) => re.test(t))?.[0] ?? null,
    languages: LANGUAGE_RULES.filter(([, re]) => re.test(t)).map(([id]) => id),
  };
}
