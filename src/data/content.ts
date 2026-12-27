/**
 * Page copy. Client work uses sector descriptors only: no client or employer names, ever.
 * Only real, reported numbers. Omit rather than invent.
 */

/** The range, as verbs. */
export const SERVICES = [
  { verb: "Read", what: "Document intelligence", body: "Invoices, forms, contracts and handwriting become data you can check." },
  { verb: "Find", what: "Search and language models", body: "Questions answered from your own documents, with the source beside each answer." },
  { verb: "See", what: "Computer vision", body: "Defects, equipment and power lines, found in photos and 3D scans." },
  { verb: "Learn", what: "Machine learning", body: "Models trained and fine-tuned on your data, then measured before anyone relies on them." },
  { verb: "Act", what: "Automation and agents", body: "Software that takes the next step by itself, and knows when to ask a person." },
  { verb: "Run", what: "Cloud and MLOps", body: "Azure architecture, infrastructure as code, monitoring, and a plan for the night something breaks." },
  { verb: "Ship", what: "Whole products", body: "Screens, API, database, tests and release. From first sketch to production." },
] as const;

export interface Case {
  sector: string;
  input: string;
  output: string;
  how: string;
}

export const TRACK_RECORD: Case[] = [
  {
    sector: "Aerospace",
    input: "1.2 TB of maintenance manuals",
    output: "the right page on a technician's tablet, found in under 350 ms",
    how: "Hybrid search and a fine-tuned 3B model. Experts rated 91% of answers relevant.",
  },
  {
    sector: "Pharma",
    input: "A phone photo of a skin ulcer",
    output: "its stage, and a doctor's eye whenever confidence is low",
    how: "Image classifier with 96% recall on severe cases, and medical search checked by experts.",
  },
  {
    sector: "Energy",
    input: "Three vision systems nobody had measured",
    output: "a clear verdict on which one to trust",
    how: "Aerial photos and 3D scans of power lines, re-tested from scratch, with the root cause of every failure.",
  },
  {
    sector: "Law",
    input: "Hundreds of pages of testimony",
    output: "the passages that matter, grouped by theme",
    how: "More than 160 adversarial tests, because the output has to stand up as evidence.",
  },
  {
    sector: "Aerospace",
    input: "Photos and forms for each defect",
    output: "a file that took 60 to 70% less time in tests",
    how: "Defect detection, handwriting recognition and document understanding, built with the technicians.",
  },
  {
    sector: "Logistics",
    input: "Many shared inboxes",
    output: "the activity report, already written",
    how: "Emails grouped by topic, then finished Word and Excel files.",
  },
  {
    sector: "Product data",
    input: "Records updated by hand",
    output: "changes proposed by software, approved by people",
    how: "Typed APIs, an audit trail, and approval gates before every release.",
  },
];

export const CREDENTIALS = {
  certifications: ["Azure AI Engineer (AI-102)", "Azure Data Scientist (DP-100)", "Azure Fundamentals (AZ-900)"],
  languages: ["French", "English", "Arabic"],
};

export const PROCESS = [
  { title: "Discover", duration: "1 week", body: "We pull on the problem together: what success looks like, what the data really contains, and a test set to judge by." },
  { title: "Prototype", duration: "2 to 3 weeks", body: "A working system on your own data, measured against that test set. You see it every week." },
  { title: "Production", duration: "Scoped with you", body: "Deployment, security review, monitoring, and documentation your team can use without me." },
  { title: "Run", duration: "Monthly, if you want it", body: "Regular checks, model upgrades that don't break anything, and small improvements." },
] as const;

export const FAQ = [
  {
    q: "How do we work together from a distance?",
    a: "One short demo call a week, a shared board, and written updates. I work in your repositories and your cloud from the first day, so there is nothing to hand over at the end.",
  },
  {
    q: "Who owns the code?",
    a: "You do. Code, prompts, test sets and infrastructure are assigned to you on payment and live in your accounts. Open-source parts keep their own licences.",
  },
  {
    q: "What happens to our data?",
    a: "It stays in your environment, with the least access needed. Regulated data stays in its region, personal details are masked before any model call where needed, nothing is used for training, and actions are logged. I am used to NDAs.",
  },
  {
    q: "Which models do you use?",
    a: "Whichever fits: Claude, OpenAI on Azure, or an open model tuned and hosted for you when cost, speed or privacy asks for it. Changing model is a setting, and the test set tells us whether it is safe. Sometimes the answer is no language model at all.",
  },
  {
    q: "Fixed price or by the day?",
    a: "Discovery is a fixed price. Prototype and production are fixed-price milestones once the scope is clear, or by the day for open-ended research. The estimate above uses the same pricing table I quote from.",
  },
] as const;
