/**
 * The product wall. One entry per product — edit `demoUrl` once each product is deployed.
 * `screenshot` is a path under /public (copied from <product>/docs/screenshots), or null for a placeholder card.
 */
const GH = "https://github.com/KHERCHOUCHE-ANOUAR";

export interface Product {
  slug: string;
  name: string;
  /** Arabic word the name comes from, shown as a small gloss. */
  meaning: string;
  category: string;
  oneLiner: string;
  highlights: string[];
  demoUrl: string | null;
  repoUrl: string;
  /** Private repos are shown without a link: visitors would get a 404. */
  repoPrivate: boolean;
  screenshot: string | null;
  /** Accent colour used for the card wash and the dot. */
  accent: string;
  pastel: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: "mawid",
    name: "Mawid",
    meaning: "appointment",
    category: "AI receptionist",
    oneLiner: "Books, moves and cancels appointments, answers from your data and hands off to a human — in French, English and Arabic.",
    highlights: ["LangGraph state machine", "Human handoff console", "Runs without an API key"],
    demoUrl: null,
    repoUrl: `${GH}/mawid`,
    repoPrivate: true,
    screenshot: "/products/mawid/01-hero.png",
    accent: "#0f3d33",
    pastel: "bg-mint",
  },
  {
    slug: "waraq",
    name: "Waraq",
    meaning: "paper",
    category: "Document intelligence",
    oneLiner: "Turns invoices, receipts and contracts into validated structured data — code checks every total, IBAN and SIRET, and anything doubtful goes to a human.",
    highlights: ["Deterministic VAT / IBAN / SIRET checks", "Per-field confidence routing", "Signed webhooks + review console"],
    demoUrl: null,
    repoUrl: `${GH}/waraq`,
    repoPrivate: true,
    screenshot: "/products/waraq/03-validation-caught.png",
    accent: "#9a3412",
    pastel: "bg-blush",
  },
  {
    slug: "maarifa",
    name: "Maarifa",
    meaning: "knowledge",
    category: "Agentic RAG + eval lab",
    oneLiner: "An agentic RAG assistant with citations, and the evaluation lab that proves it: retrieval metrics, faithfulness, regressions.",
    highlights: ["Hybrid BM25 + dense + RRF", "Verified citations or refusal", "60-question eval lab"],
    demoUrl: null,
    repoUrl: `${GH}/maarifa`,
    repoPrivate: true,
    screenshot: "/products/maarifa/02-live-demo.png",
    accent: "#3730a3",
    pastel: "bg-lilac",
  },
  {
    slug: "tasdiq",
    name: "Tasdiq",
    meaning: "confirmation",
    category: "COD confirmation & fraud agent",
    oneLiner: "Confirms cash-on-delivery orders with customers in Darija, French or Arabic, scores fraud risk with transparent rules, and prints the shipping label.",
    highlights: ["Darija / FR / AR chat", "Explainable risk score", "Audited order lifecycle"],
    demoUrl: null,
    repoUrl: `${GH}/tasdiq`,
    repoPrivate: true,
    screenshot: "/products/tasdiq/02-darija-confirmation.png",
    accent: "#0e7490",
    pastel: "bg-sky",
  },
  {
    slug: "raya",
    name: "Raya",
    meaning: "banner",
    category: "Multi-agent marketing studio",
    oneLiner: "A team of agents that plans, writes and designs on-brand campaigns, a critic that sends work back, and a human who approves every post.",
    highlights: ["Supervisor + 4 specialist agents", "Brand-safety compliance gate", "Approval before scheduling"],
    demoUrl: null,
    repoUrl: `${GH}/raya`,
    repoPrivate: true,
    screenshot: "/products/raya/03-gallery.png",
    accent: "#be185d",
    pastel: "bg-blush",
  },
  {
    slug: "agentic-engineering-playbook",
    name: "Agentic Engineering Playbook",
    meaning: "guardrails",
    category: "Claude Code / Copilot guardrails",
    oneLiner: "The hooks, skills and review agents I use to ship production AI with Claude Code and GitHub Copilot — tested and installable.",
    highlights: ["Guard hooks with tests", "Reusable skills", "Review agents"],
    demoUrl: null,
    repoUrl: `${GH}/agentic-engineering-playbook`,
    repoPrivate: false,
    screenshot: null,
    accent: "#15110f",
    pastel: "bg-lime",
  },
];
