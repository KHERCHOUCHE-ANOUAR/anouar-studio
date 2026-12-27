/** Site-wide links and identity. Edit here; every section reads from this file. */
export const SITE = {
  shortName: "anouar.studio",
  owner: "Anouar Kherchouche",
  role: "AI and machine-learning engineer",
  title: "Anouar Kherchouche, AI and machine-learning engineer",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://anouar-studio.vercel.app",
  description:
    "Anouar Kherchouche turns messy, real-world work into software that runs in production: document intelligence, search and language models, computer vision, model training, cloud and full products.",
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
