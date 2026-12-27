/** The five products, in page order. Each is told by the problem it solves and the skills it shows. */
export interface Product {
  slug: "mawid" | "waraq" | "maarifa" | "tasdiq" | "raya";
  name: string;
  /** The Arabic word the name comes from. */
  meaning: string;
  /** What goes in and what comes out, in a few words. */
  input: string;
  output: string;
  headline: string;
  problem: string;
  solution: string;
  skills: string;
  /** Close-ups of the product in use, from public/in-use (made from each repo's own screenshots, mock mode). */
  features: { image: string; alt: string; title: string; body: string }[];
  demoUrl: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: "mawid",
    name: "Mawid",
    meaning: "appointment",
    input: "A phone that never stops",
    output: "a booked calendar",
    headline: "The clinic is closed. The calendar isn't.",
    problem: "People want an appointment at ten at night, in their own language. The front desk opens at nine.",
    solution:
      "Mawid books, moves and cancels against the real opening hours, answers the usual questions, and passes the conversation to a person when it should.",
    skills: "Conversation design, scheduling logic, three languages, a console for the staff",
    features: [
      { image: "mawid-booking", alt: "A chat offering free slots on Monday morning", title: "Offers real free slots", body: "If a time is taken, it proposes the closest ones." },
      { image: "mawid-handoff", alt: "A chat in French being passed to a member of staff", title: "Knows when to step aside", body: "Ask for a person, in any of the three languages, and the staff get the conversation." },
      { image: "mawid-console", alt: "The staff console with bookings and waiting conversations", title: "Leaves nothing hidden", body: "Every booking and every action is on one page for the front desk." },
    ],
    demoUrl: "https://mawid-dev-one.vercel.app",
  },
  {
    slug: "waraq",
    name: "Waraq",
    meaning: "paper",
    input: "A pile of invoices",
    output: "checked figures",
    headline: "Paper goes in. Only numbers that add up come out.",
    problem: "Someone is still typing supplier invoices into a system, and a wrong IBAN costs more than their afternoon.",
    solution:
      "Waraq reads scans and PDFs, then ordinary code re-does the sums and checks every IBAN and company number. Whatever it isn't sure of waits for a person.",
    skills: "OCR, structured extraction, validation rules, a review console, signed webhooks",
    features: [
      { image: "waraq-reading", alt: "An invoice with the values that were read highlighted", title: "Shows where it read each value", body: "Point at a field and the line on the document lights up." },
      { image: "waraq-checks", alt: "An invoice held back because its totals and IBAN are wrong", title: "Refuses bad arithmetic", body: "Totals, dates, IBAN and company numbers are recalculated by plain code." },
      { image: "waraq-review", alt: "The review screen with edited fields and a decision", title: "Checks people too", body: "Corrections go through the same rules before anything is approved." },
    ],
    demoUrl: "https://waraq-dev.vercel.app",
  },
  {
    slug: "maarifa",
    name: "Maarifa",
    meaning: "knowledge",
    input: "A shelf of manuals",
    output: "one answer, with its source",
    headline: "It knows where it read that. Or it says it doesn't know.",
    problem: "The answer is in the documents. Finding it takes twenty minutes, and a chatbot that guesses is worse than no chatbot.",
    solution:
      "Maarifa searches by words and by meaning, quotes the passage behind every claim, and refuses when the documents are silent. A 60-question test set shows whether a change made it better or worse.",
    skills: "Search and retrieval, language models, evaluation, regression testing",
    features: [
      { image: "maarifa-sources", alt: "An answer with numbered sources under it", title: "Puts the source next to the claim", body: "Open a number to read the exact passage." },
      { image: "maarifa-refusal", alt: "Two questions answered with: I don't know from these documents", title: "Says no", body: "Off-topic questions and attempts to trick it get the same calm refusal." },
      { image: "maarifa-test-run", alt: "The evaluation screen with scores of a test run", title: "Can be graded", body: "Run the 60 questions again after every change and compare the scores." },
    ],
    demoUrl: "https://maarifa-dev.vercel.app",
  },
  {
    slug: "tasdiq",
    name: "Tasdiq",
    meaning: "confirmation",
    input: "Orders nobody has confirmed",
    output: "parcels worth sending",
    headline: "Ask before you ship.",
    problem: "In cash-on-delivery shops, a fake order still costs the delivery, the return and the box.",
    solution:
      "Tasdiq scores each order with reasons a shopkeeper can read, confirms it with the customer in Darija, French or Arabic, then prints the label.",
    skills: "Risk scoring, messaging, order workflow, label printing",
    features: [
      { image: "tasdiq-risk", alt: "A risk score of 60 out of 100 and the reasons for it", title: "Explains the score", body: "Two refused parcels, a rushed order, a missing street: each reason has its points." },
      { image: "tasdiq-darija", alt: "A chat in Darija changing the quantity of an order", title: "Speaks the customer's Darija", body: "Quantity, size or address can change in the chat. Prices always come from code." },
      { image: "tasdiq-orders", alt: "The merchant console with orders and a map", title: "Follows the parcel", body: "From first message to delivery, by region, with every change recorded." },
    ],
    demoUrl: "https://tasdiq-dev.vercel.app",
  },
  {
    slug: "raya",
    name: "Raya",
    meaning: "banner",
    input: "A one-page brief",
    output: "a campaign you can sign",
    headline: "Says a lot. Promises nothing it can't.",
    problem: "Generated marketing is quick, until it promises a miracle in your name.",
    solution:
      "Raya plans, writes and lays out a campaign from one brief. A second reader sends weak work back, fixed rules catch forbidden claims, and nothing is scheduled until you approve it.",
    skills: "Agents that work as a team, content rules, image layout, human approval",
    features: [
      { image: "raya-critic", alt: "A critic scoring drafts and listing forbidden claims", title: "Has a strict second reader", body: "Drafts are scored, and claims such as \"lose 10 kg\" are sent back." },
      { image: "raya-campaign", alt: "Finished adverts in French and Arabic", title: "Designs the adverts too", body: "Posts, ads and emails, in the brand's colours, in three languages." },
      { image: "raya-calendar", alt: "A month of scheduled posts", title: "Plans the month", body: "Approved pieces land in a calendar you can export." },
    ],
    demoUrl: "https://raya-dev.vercel.app",
  },
];
