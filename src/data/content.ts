/**
 * Page copy. Track record uses sector descriptors only — no client or employer names, ever.
 */

export const SERVICES = [
  { title: "Agentic AI applications", outcome: "Agents that take real actions in your systems — with guardrails, audit trails and a human in the loop where it matters.", color: "bg-lime" },
  { title: "RAG & knowledge assistants", outcome: "Answers your teams can trust: grounded in your documents, with citations, measured on your own questions.", color: "bg-lilac" },
  { title: "Document intelligence", outcome: "Invoices, contracts and reports turned into validated data, so people review exceptions instead of typing.", color: "bg-blush" },
  { title: "AI architecture & technical due diligence", outcome: "A clear, defensible architecture — or an honest assessment of the one you are about to buy or fund.", color: "bg-sky" },
  { title: "LLMOps / MLOps on Azure", outcome: "From notebook to monitored production: CI/CD, evaluation gates, cost control and drift detection on Azure.", color: "bg-mint" },
  { title: "Team training & AI-assisted engineering", outcome: "Your engineers shipping faster and safer with Claude Code and Copilot — guardrails, skills and review agents included.", color: "bg-white" },
] as const;

export interface Case {
  sector: string;
  title: string;
  /** Only real, reported numbers. Omit rather than invent. */
  stat?: { value: string; label: string };
  points: string[];
  tags: string[];
}

export const TRACK_RECORD: Case[] = [
  {
    sector: "Global aerospace manufacturer",
    title: "Multimodal RAG for maintenance technicians on tablets",
    stat: { value: "91%", label: "expert-validated relevance" },
    points: [
      "Hybrid search under 350 ms over 1.2 TB of technical documentation, in production",
      "Fine-tuned 3B model (DPO + QLoRA) for domain answers",
      "Defect detection with YOLO, mAP50 above 92%",
      "Concession processing time cut by 60–70%",
    ],
    tags: ["Multimodal RAG", "Fine-tuning", "Computer vision"],
  },
  {
    sector: "Global pharmaceutical company",
    title: "Multi-agent decision support for dermatology",
    stat: { value: "96%", label: "recall on severe cases" },
    points: [
      "ResNet50 classifier at 92% accuracy",
      "Medical RAG at nDCG@3 = 0.91",
      "Served on AKS at 100 assessments per minute",
    ],
    tags: ["Multi-agent", "Medical RAG", "AKS"],
  },
  {
    sector: "National electricity grid operator",
    title: "Vision pipelines for power-line inspection",
    stat: { value: "85.3%", label: "Dice score" },
    points: ["Segmentation at 74.9% IoU / 85.3% Dice", "3D point-cloud segmentation of line infrastructure"],
    tags: ["Segmentation", "Point clouds"],
  },
  {
    sector: "International litigation firm",
    title: "Generative AI for deposition analysis",
    stat: { value: "160+", label: "adversarial eval tests" },
    points: ["Adversarial evaluation framework with LLM-as-judge", "Built for confidential, high-stakes legal work"],
    tags: ["GenAI", "Evaluation", "LLM-as-judge"],
  },
  {
    sector: "Global logistics group",
    title: "From shared mailboxes to automated reports",
    points: ["Multi-mailbox email ingestion", "Topic discovery with HDBSCAN + LLM labelling", "Automated recurring reports"],
    tags: ["Clustering", "LLM", "Automation"],
  },
  {
    sector: "Product-data standards organisation",
    title: "LangGraph agents with human validation",
    points: ["Agents propose, people validate", "Multi-environment CI/CD with approval gates"],
    tags: ["LangGraph", "Human-in-the-loop", "CI/CD"],
  },
  {
    sector: "University hospital research lab",
    title: "PhD — explainable transformers for early Alzheimer's detection",
    stat: { value: "10k+", label: "subjects / day, batch inference" },
    points: ["Explainable transformer models on brain imaging", "Publications: MICCAI 2022 · ICIP 2022 · CMIG 2022 · TETCI 2023"],
    tags: ["Research", "Explainability", "Medical imaging"],
  },
];

export const CREDENTIALS = {
  education: [
    { title: "PhD in Artificial Intelligence", detail: "Université de Poitiers" },
    { title: "Telecommunications engineering degree", detail: "Engineering diploma" },
  ],
  certifications: [
    { code: "AI-102", title: "Microsoft Certified: Azure AI Engineer Associate" },
    { code: "DP-100", title: "Azure Data Scientist Associate" },
    { code: "AZ-900", title: "Azure Fundamentals" },
  ],
  publications: ["MICCAI 2022", "ICIP 2022", "CMIG 2022", "TETCI 2023"],
  languages: ["French", "English", "Arabic"],
};

export const PROCESS = [
  { n: "01", title: "Discover", duration: "1 week", body: "Use cases, success metrics, data audit and a golden evaluation set. You get an architecture decision and a fixed plan." },
  { n: "02", title: "Prototype", duration: "2–3 weeks", body: "A working system on your real data, measured against the golden set. Demo every week, not at the end." },
  { n: "03", title: "Production", duration: "scoped per project", body: "CI/CD, infrastructure as code, observability, security review and handover documentation." },
  { n: "04", title: "Run & improve", duration: "monthly, optional", body: "Eval runs, drift checks, model upgrades without regressions, and a small-improvements backlog." },
] as const;

export const FAQ = [
  {
    q: "How do we work together remotely?",
    a: "Async-first with a fixed rhythm: a short weekly demo call, a shared board, and written updates. I work in your repositories and cloud from day one, so there is no hand-over cliff at the end.",
  },
  {
    q: "Who owns the code and the IP?",
    a: "You do. Everything built for the project — code, prompts, evaluation sets, infrastructure — is assigned to you on payment, and lives in your accounts. Open-source building blocks keep their own licences.",
  },
  {
    q: "How do you handle data privacy?",
    a: "Least access, in your environment. Regulated data stays in-region (for example Azure OpenAI in the EU), PII is redacted before any model call where needed, nothing is used for training, and every agent action is logged. I am used to working under NDAs and DPIAs.",
  },
  {
    q: "Which models do you use?",
    a: "The right one for the job, behind a provider-agnostic gateway: Claude, Azure OpenAI / OpenAI, or open-weight models fine-tuned and self-hosted when cost, latency or data residency demand it. Switching provider is a configuration change, and the eval suite tells us whether it is safe.",
  },
  {
    q: "Fixed price or hourly?",
    a: "Discovery is a fixed price. The prototype and production phases are fixed-price milestones once scope is clear, or hourly for open-ended R&D. The Run phase is a small monthly retainer. The scoping agent above uses the same public pricing table I quote from.",
  },
] as const;
