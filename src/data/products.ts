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
    demoUrl: "https://mawid.vercel.app",
    repoUrl: `${GH}/mawid`,
    screenshot: "/products/mawid/01-hero.png",
    accent: "#0f3d33",
    pastel: "bg-mint",
  },
  {
    slug: "waraq",
    name: "Waraq",
    meaning: "paper",
    category: "Document intelligence",
    oneLiner: "Turns invoices, contracts and scans into validated structured data, with per-field confidence and a review queue.",
    highlights: ["OCR + layout parsing", "Schema-validated extraction", "Human review under threshold"],
    demoUrl: "https://waraq.vercel.app",
    repoUrl: `${GH}/waraq`,
    screenshot: null,
    accent: "#9a3412",
    pastel: "bg-blush",
  },
  {
    slug: "maarifa",
    name: "Maarifa",
    meaning: "knowledge",
    category: "Agentic RAG + eval lab",
    oneLiner: "An agentic RAG assistant with citations, and the evaluation lab that proves it: retrieval metrics, faithfulness, regressions.",
    highlights: ["Hybrid search + re-ranking", "Answers with citations", "Eval dashboards"],
    demoUrl: "https://maarifa.vercel.app",
    repoUrl: `${GH}/maarifa`,
    screenshot: null,
    accent: "#3730a3",
    pastel: "bg-lilac",
  },
  {
    slug: "tasdiq",
    name: "Tasdiq",
    meaning: "confirmation",
    category: "COD confirmation & fraud agent",
    oneLiner: "Confirms cash-on-delivery orders with customers, scores fraud risk with transparent rules, and syncs the outcome back to the store.",
    highlights: ["WhatsApp confirmations", "Explainable fraud score", "Store sync"],
    demoUrl: "https://tasdiq.vercel.app",
    repoUrl: `${GH}/tasdiq`,
    screenshot: null,
    accent: "#0e7490",
    pastel: "bg-sky",
  },
  {
    slug: "raya",
    name: "Raya",
    meaning: "banner",
    category: "Multi-agent marketing studio",
    oneLiner: "A team of agents that researches, drafts and schedules on-brand campaigns — with a human approving every post.",
    highlights: ["Supervisor + specialist agents", "Brand guardrails", "Approval before publishing"],
    demoUrl: "https://raya.vercel.app",
    repoUrl: `${GH}/raya`,
    screenshot: null,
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
    screenshot: null,
    accent: "#15110f",
    pastel: "bg-lime",
  },
];
