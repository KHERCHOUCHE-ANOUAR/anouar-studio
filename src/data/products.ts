/** The five products, in stage order. Each has a film of its live site, played inside a drawing of the cord. */
export interface Product {
  slug: "mawid" | "waraq" | "maarifa" | "tasdiq" | "raya";
  name: string;
  /** The Arabic word the name comes from. */
  meaning: string;
  /** What goes in and what comes out, in a few words. */
  input: string;
  output: string;
  headline: string;
  body: string;
  skills: string;
  /** What the film shows, for the caption. Files: public/films/<slug>[-phone].{webm,mp4,webp}. */
  film: string;
  demoUrl: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: "mawid",
    name: "Mawid",
    meaning: "appointment",
    input: "A phone that never stops",
    output: "a booked calendar",
    headline: "Closed at six. Booked by morning.",
    body: "A receptionist that stays on. It books, moves and cancels in French, English and Arabic, offers freed slots to a waiting list, and calls a person when it should. Staff see it all on one calendar.",
    skills: "Conversation design, scheduling logic, live calendar",
    film: "One day at an invented clinic, hour by hour.",
    demoUrl: "https://mawid-dev-one.vercel.app",
  },
  {
    slug: "waraq",
    name: "Waraq",
    meaning: "paper",
    input: "A pile of invoices",
    output: "checked figures",
    headline: "Hold it up to the light.",
    body: "It reads invoices, then ordinary code works out every sum again and tests each IBAN and company number. A bill sent twice, or a supplier with a new bank account, is stopped until you have looked.",
    skills: "Document reading, validation rules, human review",
    film: "A lamp behind an invented invoice finds its mistakes.",
    demoUrl: "https://waraq-dev.vercel.app",
  },
  {
    slug: "maarifa",
    name: "Maarifa",
    meaning: "knowledge",
    input: "A shelf of manuals",
    output: "one answer, with its source",
    headline: "Every answer has a source.",
    body: "Ask your company's documents, and each claim leads back to the exact sentence it came from. When no document says, neither does it. A 60-question test shows whether a change made the answers better or worse.",
    skills: "Search and retrieval, language models, evaluation",
    film: "Water runs from the document that answers. No source, dry river.",
    demoUrl: "https://maarifa-dev.vercel.app",
  },
  {
    slug: "tasdiq",
    name: "Tasdiq",
    meaning: "confirmation",
    input: "Orders nobody has confirmed",
    output: "parcels worth sending",
    headline: "Fake orders weigh nothing.",
    body: "When customers pay at the door, a fake order still costs the trip, the return and the box. Tasdiq weighs each order, asks the customer in Darija, Arabic, French or English, and tells the shop which to hold.",
    skills: "Risk scoring, messaging, order workflow",
    film: "Real parcels fall. Empty ones drift away.",
    demoUrl: "https://tasdiq-dev.vercel.app",
  },
  {
    slug: "raya",
    name: "Raya",
    meaning: "banner",
    input: "A one-page brief",
    output: "a campaign you can sign",
    headline: "Nothing flies until you say so.",
    body: "One brief becomes posts, ads, emails and pictures in three languages. False promises are marked as you type, clients comment from a private link, and nothing is scheduled until a person approves it.",
    skills: "Agents that work as a team, content rules, image layout",
    film: "Four inks, out of line until the work is checked.",
    demoUrl: "https://raya-dev.vercel.app",
  },
];
