import { describe, expect, it } from "vitest";
import { mockExtract } from "@/lib/scope/mock";
import { plan } from "@/lib/scope/plan";
import { buildSpec } from "@/lib/scope/spec";
import { SCOPE_EVALS } from "./fixtures/scope-evals";

describe("scoping evals (offline mock extractor + deterministic planner)", () => {
  it.each(SCOPE_EVALS.map((e) => [e.name, e] as const))("%s", (_name, ev) => {
    const spec = buildSpec(mockExtract(ev.need), ev.chips);
    for (const c of ev.expectCapabilities) expect(spec.capabilities, `missing ${c}`).toContain(c);
    for (const c of ev.forbidCapabilities ?? []) expect(spec.capabilities, `unexpected ${c}`).not.toContain(c);
    expect(plan(spec).pattern.id).toBe(ev.expectPattern);
  });
});
