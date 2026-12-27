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
  { verb: "Host", what: "Cloud infrastructure", body: "Azure architecture, virtual networks, private networking, Kubernetes, and infrastructure as code with Terraform." },
  { verb: "Run", what: "MLOps and reliability", body: "Deployment pipelines with approval steps, managed identities and secrets, monitoring, and a plan for the night something breaks." },
  { verb: "Ship", what: "Whole products", body: "Screens, API, database, tests and release. From first sketch to production." },
] as const;

/** A client story. The examples set as type on the page are invented. */
export interface ClientCase {
  id: "case-documents" | "case-records" | "case-inspection" | "case-testimony" | "case-incidents" | "case-inboxes";
  sector: string;
  /** What this was, so nobody has to guess: in production, prototype, design only… */
  status: string;
  title: string;
  body: string[];
  skills: string;
}

export const CASES: ClientCase[] = [
  {
    id: "case-documents",
    sector: "Engineering",
    status: "in production",
    title: "Every answer shows its page.",
    body: [
      "Engineers at a large company needed answers from a very large document base without opening files one by one. I was the main backend developer of an assistant that answers in plain language, links each answer to its source page, and checks the reader's permissions on every search. I also set up its first build and deployment pipelines. The team released it to production.",
      "I also built what makes it safe to rely on: a test suite that replays conversations after a change and flags answers that got worse, a security review with limits per user, and a load test. The load test traced slow replies to the processor of a single server, not the AI model. The team then added automatic scaling, and I measured the gain.",
    ],
    skills: "Python, FastAPI, Azure Functions, Azure AI Search, Entra ID, API Management, answer testing, load testing",
  },
  {
    id: "case-records",
    sector: "Product data",
    status: "team project",
    title: "Nothing changes until an expert says yes.",
    body: [
      "Experts were keeping a large, versioned product catalogue by hand, and one wrong edit travels far. I worked on the system that lets them ask for a change in plain words, see exactly what it would alter, then approve it or roll it back. Every step is recorded. I also contributed to its infrastructure code, across three environments.",
    ],
    skills: "Python APIs, PostgreSQL, LangGraph, human approval, Azure, Terraform, Terragrunt, staged releases",
  },
  {
    id: "case-inspection",
    sector: "Energy",
    status: "independent check",
    title: "Three systems. One you could trust.",
    body: [
      "A grid operator had several computer-vision systems for inspecting power lines and no independent measure of any of them. I re-ran them, checked the reported results, found why they failed, and said which one was worth taking further.",
    ],
    skills: "Computer vision, 3D point clouds, evaluation, root-cause analysis, Azure ML",
  },
  {
    id: "case-testimony",
    sector: "Law",
    status: "prototype",
    title: "I spent as long attacking it as building it.",
    body: [
      "Lawyers search hundreds of pages of testimony for the few lines that matter. I built a prototype that finds them and cites the page and line, then more than 160 tests to break it: reworded questions, decoys, invented facts, and questions with no answer at all.",
    ],
    skills: "Document parsing, semantic search, adversarial testing, automatic grading",
  },
  {
    id: "case-incidents",
    sector: "Operations",
    status: "benchmark and design, not built",
    title: "It investigates. It never touches anything.",
    body: [
      "When a link between two business systems fails, someone starts the same investigation again, by hand. I compared the main AI tools for incident response, then designed an assistant for the team on call. On paper, it gathers errors, logs and code, proposes a probable cause with its evidence, and says who to warn.",
      "It would only ever read. It would reuse past analyses to control cost, and learn only from answers an engineer has validated.",
    ],
    skills: "Reliability engineering, architecture, evaluation, security, cost control",
  },
  {
    id: "case-inboxes",
    sector: "Logistics",
    status: "contributor",
    title: "Months of email. One report.",
    body: [
      "The story of a large group's projects was buried in several shared inboxes. I contributed to a tool that groups messages by subject, lets people merge or rename the groups, and writes the report in Word or Excel.",
    ],
    skills: "Text clustering, embeddings, asynchronous processing, Azure",
  },
];

/** Shorter client stories: what came in, what came out. */
export interface ShortCase {
  sector: string;
  input: string;
  output: string;
  how: string;
}

export const TRACK_RECORD: ShortCase[] = [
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
    sector: "Aerospace",
    input: "Photos and forms for each defect",
    output: "a file that took 60 to 70% less time in tests",
    how: "Defect detection, handwriting recognition and document understanding, built with the technicians.",
  },
];

export const CREDENTIALS = {
  degree: "PhD in artificial intelligence",
  years: "more than five years",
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
