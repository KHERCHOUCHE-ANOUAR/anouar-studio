/** Site-wide links and identity. Edit here; every section reads from this file. */
export const SITE = {
  name: "Anouar Kherchouche — Agentic AI Studio",
  shortName: "anouar.studio",
  owner: "Anouar Kherchouche",
  role: "AI engineer & architect",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://anouar-studio.vercel.app",
  description:
    "I build AI agents that finish the job: agentic systems, RAG, document intelligence and MLOps on Azure, shipped in regulated industries.",
  /** Direct contact, shown on the site on purpose. */
  contact: {
    phone: "+33 7 49 35 68 58",
    tel: "tel:+33749356858",
    email: "kherchoucheanouar98@gmail.com",
    mailto: "mailto:kherchoucheanouar98@gmail.com",
  },
  links: {
    github: "https://github.com/KHERCHOUCHE-ANOUAR",
    linkedin: "https://www.linkedin.com/in/anouar-kherchouche-ph-d-6a34bb127/",
    repo: "https://github.com/KHERCHOUCHE-ANOUAR/anouar-studio",
  },
} as const;
