import { describe, expect, it } from "vitest";
import { buildSpec, sanitiseChips, sanitiseExtraction, validateNeed } from "@/lib/scope/spec";
import type { Extraction } from "@/lib/scope/types";

const base: Extraction = { problem: "Automate support.", capabilities: [], integrations: [], industry: null, languages: [] };

describe("sanitiseExtraction", () => {
  it("drops ids that are not in the catalogue and keeps catalogue order", () => {
    const out = sanitiseExtraction(
      { problem: "x".repeat(10), capabilities: ["voice", "teleportation", "rag-knowledge", 42], integrations: ["crm", "fax"], industry: "space", languages: ["fr", "klingon"] },
      "fallback",
    );
    expect(out.capabilities).toEqual(["rag-knowledge", "voice"]);
    expect(out.integrations).toEqual(["crm"]);
    expect(out.industry).toBeNull();
    expect(out.languages).toEqual(["fr"]);
  });

  it("falls back to the raw need when the model gives no problem, and caps its length", () => {
    expect(sanitiseExtraction(null, "We need a bot.").problem).toBe("We need a bot.");
    expect(sanitiseExtraction({ problem: "a ".repeat(400) }, "").problem.length).toBeLessThanOrEqual(220);
  });
});

describe("sanitiseChips / validateNeed", () => {
  it("ignores unknown chip values", () => {
    expect(sanitiseChips({ industry: "legal", budget: "a million", languages: ["ar", "xx"], timeline: "1-3m" })).toEqual({
      industry: "legal", budget: null, languages: ["ar"], timeline: "1-3m", dataSources: [],
    });
  });
  it("enforces the input length cap", () => {
    expect(validateNeed("too short").ok).toBe(false);
    expect(validateNeed("x".repeat(2001)).ok).toBe(false);
    expect(validateNeed(123).ok).toBe(false);
    expect(validateNeed("  We need an assistant for our support team.  ")).toEqual({ ok: true, need: "We need an assistant for our support team." });
  });
});

describe("buildSpec derivation rules", () => {
  it("adds multilingual for two or more languages", () => {
    const s = buildSpec({ ...base, languages: ["fr"] }, { languages: ["ar"] });
    expect(s.languages).toEqual(["fr", "ar"]);
    expect(s.capabilities).toContain("multilingual");
  });
  it("adds compliance-sensitive for a regulated industry, and chips override extraction", () => {
    const s = buildSpec({ ...base, industry: "ecommerce" }, { industry: "healthcare" });
    expect(s.industry).toBe("healthcare");
    expect(s.capabilities).toContain("compliance-sensitive");
    expect(s.derived.join(" ")).toMatch(/regulated/);
  });
  it("adds integrations when systems are named, and a conversational layer for voice", () => {
    const s = buildSpec({ ...base, capabilities: ["voice"], integrations: ["calendar"] });
    expect(s.capabilities).toEqual(expect.arrayContaining(["voice", "conversational-agent", "integrations"]));
  });
  it("maps a CRM / ERP data source to a CRM connector", () => {
    const s = buildSpec(base, { dataSources: ["crm-erp"] });
    expect(s.integrations).toEqual(["crm"]);
  });
  it("is deterministic", () => {
    const e: Extraction = { ...base, capabilities: ["workflow-automation", "rag-knowledge"], languages: ["en", "fr"] };
    expect(buildSpec(e, { budget: "5-15k" })).toEqual(buildSpec(e, { budget: "5-15k" }));
  });
});
