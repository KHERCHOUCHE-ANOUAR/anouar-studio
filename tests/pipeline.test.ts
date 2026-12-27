import { afterEach, describe, expect, it, vi } from "vitest";
import { llmConfig, parseJsonObject, type LlmConfig } from "@/lib/scope/llm";
import { proposalMailto, proposalToMarkdown } from "@/lib/scope/markdown";
import { firstSentence, mockExtract } from "@/lib/scope/mock";
import { acceptPhrasing } from "@/lib/scope/phrase";
import { runScope } from "@/lib/scope/pipeline";
import { createRateLimiter } from "@/lib/scope/rate-limit";

const NEED = "We want an assistant that answers questions from our internal wiki for the support team, in English and French.";
const anthropic: LlmConfig = { provider: "anthropic", model: "claude-sonnet-5-5", apiKey: "test", baseUrl: "https://llm.test", timeoutMs: 1000, maxTokens: 100 };

afterEach(() => vi.unstubAllGlobals());

describe("llmConfig", () => {
  it("defaults to mock and degrades to mock when a provider has no key", () => {
    expect(llmConfig({}).provider).toBe("mock");
    expect(llmConfig({ STUDIO_LLM_PROVIDER: "anthropic" }).provider).toBe("mock");
    const c = llmConfig({ STUDIO_LLM_PROVIDER: "anthropic", ANTHROPIC_API_KEY: "k" });
    expect(c.provider).toBe("anthropic");
    expect(c.model).toBe("claude-sonnet-5-5");
  });
});

describe("runScope", () => {
  it("runs fully offline on the mock provider with a 4-step trace", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const p = await runScope(NEED, { timeline: "1-3m" }, llmConfig({}));
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(p.trace.map((t) => `${t.step}:${t.by}`)).toEqual(["validate:code", "extract:mock", "decide:code", "phrase:mock"]);
    expect(p.plan.pattern.id).toBe("agentic-rag");
    expect(p.spec.capabilities).toContain("multilingual");
    expect(p.summary.toLowerCase()).toContain(p.plan.pattern.name.toLowerCase());
  });

  it("uses the model to read, but code still decides — and rejects invented numbers", async () => {
    const replies = [
      { content: [{ type: "text", text: '```json\n{"problem":"Wiki assistant.","capabilities":["rag-knowledge","made-up"],"integrations":[],"industry":null,"languages":[]}\n```' }] },
      { content: [{ type: "text", text: "I would build this for only $999 in 2 days, which is a great deal for everyone involved here." }] },
    ];
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify(replies.shift()), { status: 200 })));
    const p = await runScope(NEED, {}, anthropic);
    expect(p.trace[1].by).toBe("model");
    expect(p.spec.capabilities).toEqual(["rag-knowledge"]);
    expect(p.trace[3].by).toBe("mock");
    expect(p.trace[3].detail).toMatch(/number guard/);
    expect(p.summary).not.toContain("999");
  });

  it("falls back to the mock when the provider errors", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("overloaded", { status: 529 })));
    const p = await runScope(NEED, {}, anthropic);
    expect(p.trace[1].by).toBe("mock");
    expect(p.trace[1].detail).toMatch(/529/);
    expect(p.plan.pattern.id).toBe("agentic-rag");
  });
});

describe("guards and helpers", () => {
  it("acceptPhrasing allows only numbers present in the facts", () => {
    const facts = { weeksToProduction: 9, estimate: "$26,000 – $34,500" };
    expect(acceptPhrasing("I would ship this in 9 weeks for an indicative $26,000 – $34,500, starting with discovery.", facts)).toBe(true);
    expect(acceptPhrasing("I would ship this in 6 weeks for an indicative $26,000 – $34,500, starting with discovery.", facts)).toBe(false);
    expect(acceptPhrasing("Too short.", facts)).toBe(false);
  });
  it("parseJsonObject tolerates fences and preambles", () => {
    expect(parseJsonObject('Sure! ```json {"a": 1} ```')).toEqual({ a: 1 });
    expect(() => parseJsonObject("no json here")).toThrow();
  });
  it("template summary keeps acronyms intact", async () => {
    const p = await runScope("We need to extract fields from 500 supplier invoices a week, delivered as PDFs.", {}, llmConfig({}));
    expect(p.plan.pattern.id).toBe("document-pipeline");
    expect(p.summary).toContain(": OCR, layout-aware");
  });
  it("firstSentence and mockExtract are deterministic", () => {
    expect(firstSentence("Hello there. Second sentence.")).toBe("Hello there.");
    expect(mockExtract(NEED)).toEqual(mockExtract(NEED));
  });
  it("rate limiter blocks after the limit and resets after the window", () => {
    const rl = createRateLimiter(2, 1000);
    expect(rl.check("ip", 0).ok).toBe(true);
    expect(rl.check("ip", 10).ok).toBe(true);
    const blocked = rl.check("ip", 20);
    expect(blocked.ok).toBe(false);
    if (!blocked.ok) expect(blocked.retryAfterSec).toBe(1);
    expect(rl.check("other", 20).ok).toBe(true);
    expect(rl.check("ip", 1001).ok).toBe(true);
  });
  it("exports a complete Markdown proposal", async () => {
    const p = await runScope(NEED, { budget: "15-40k" }, llmConfig({}));
    const md = proposalToMarkdown(p, { contact: { email: "me@mail.test", phone: "+33 1 00 00 00 00" } });
    expect(md).toMatch(/^# Project proposal — Agentic RAG assistant/);
    for (const h of ["## Architecture components", "## Phased plan", "## Risks & mitigations", "## Estimate breakdown"]) expect(md).toContain(h);
    expect(md).toContain("me@mail.test · +33 1 00 00 00 00");
    const mail = new URL(proposalMailto(p, "me@mail.test"));
    expect(mail.protocol + mail.pathname).toBe("mailto:me@mail.test");
    expect(mail.searchParams.get("subject")).toContain(p.plan.pattern.name);
    expect(mail.searchParams.get("body")).toContain(p.spec.problem.slice(0, 40));
    expect(md).toContain("$15k – $40k");
  });
});
