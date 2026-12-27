/** Site-wide links and identity. Edit here; every section reads from this file. */
export const SITE = {
  shortName: "anouar.studio",
  owner: "Anouar Kherchouche",
  role: "Senior AI/ML Architect",
  title: "Anouar Kherchouche, Senior AI/ML Architect",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://anouar-studio.vercel.app",
  description:
    "Senior AI/ML Architect with a PhD in artificial intelligence and more than five years' experience. Anouar Kherchouche designs AI systems and the cloud infrastructure they run on: document intelligence, search and computer vision, from idea to production.",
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
  },
} as const;
