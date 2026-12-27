/** Site-wide links and identity. Edit here; every section reads from this file. */
export const SITE = {
  name: "Anouar Kherchouche — Agentic AI Studio",
  shortName: "anouar.studio",
  owner: "Dr. Anouar Kherchouche",
  role: "AI engineer & architect",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://anouar-studio.vercel.app",
  description:
    "I build AI agents that do real work. PhD in AI, 5+ years shipping AI in regulated industries — agentic systems, RAG, document intelligence and MLOps on Azure.",
  links: {
    github: "https://github.com/KHERCHOUCHE-ANOUAR",
    linkedin: "https://www.linkedin.com/in/anouar-kherchouche-ph-d-6a34bb127/",
    /** TODO: replace with the real Upwork profile URL. */
    upwork: "https://www.upwork.com/freelancers/~REPLACE_WITH_PROFILE_ID",
    repo: "https://github.com/KHERCHOUCHE-ANOUAR/anouar-studio",
  },
} as const;
