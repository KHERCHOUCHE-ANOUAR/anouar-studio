import { existsSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CASES, CREDENTIALS } from "@/data/content";
import { PRODUCTS } from "@/data/products";
import { scene, SCENES, SPOTS } from "@/data/scenes";
import { SITE } from "@/data/site";
import { cordCurve, cordPane, paneClip, type Pane } from "@/lib/cord/curves";
import { aimDeck, runDeck } from "@/lib/cord/decks";

const N = 900;

describe("scenes and places", () => {
  it("puts every scene in exactly one place", () => {
    expect(SPOTS.flatMap((s) => [...s.scenes]).sort()).toEqual(SCENES.map((s) => s.id).sort());
  });
  it("keeps the decks in the order of their content", () => {
    expect(SPOTS.find((s) => s.id === "products")!.scenes).toEqual(PRODUCTS.map((p) => p.slug));
    expect(SPOTS.find((s) => s.id === "clients")!.scenes).toEqual(CASES.map((c) => c.id));
  });
  it("has a still drawing of every visible scene, for visitors without WebGL", () => {
    for (const s of SCENES) if (s.cord !== "away") for (const k of ["flat", "tall"]) expect(existsSync(`public/cord/${s.id}-${k}.svg`), `${s.id}-${k}`).toBe(true);
  });
});

describe.each(PRODUCTS.map((p) => [p.slug, scene(p.slug).cord as Pane] as const))("%s on stage", (slug, cord) => {
  it.each([false, true])("ties an outline that closes (phone: %s)", (flat) => {
    const c = cordCurve(cord, N, flat);
    const [a, b] = cordPane(cord, N, flat)!;
    expect(b - a).toBeGreaterThan(100);
    // Nearly touching: the thickness of the cord hides what is left.
    expect(Math.hypot(c[a * 3] - c[b * 3], c[a * 3 + 1] - c[b * 3 + 1])).toBeLessThan(0.45);
    expect(paneClip(cord, flat)).toMatch(/^polygon\((-?[\d.]+% -?[\d.]+%,?)+\)$/);
  });
  it("has its films and posters, light enough to stream", () => {
    for (const size of ["", "-phone"]) {
      for (const type of ["webm", "mp4", "webp"]) {
        const bytes = statSync(`public/films/${slug}${size}.${type}`).size;
        expect(bytes).toBeGreaterThan(1000);
        expect(bytes, `${slug}${size}.${type}`).toBeLessThan(type === "webp" ? 150_000 : 2_000_000);
      }
    }
  });
});

describe("decks", () => {
  it("starts a new change from whichever drawing is closer", () => {
    const deck = { from: 0, to: 1, t: 0.8 };
    aimDeck(deck, 3);
    expect(deck).toEqual({ from: 1, to: 3, t: 0 });
    const early = { from: 0, to: 1, t: 0.2 };
    aimDeck(early, 3);
    expect(early).toEqual({ from: 0, to: 3, t: 0 });
  });
  it("changes at once when motion is reduced", () => {
    const deck = { from: 0, to: 2, t: 0 };
    runDeck(deck, 1, 0, () => {});
    expect(deck).toEqual({ from: 2, to: 2, t: 0 });
  });
});

describe("positioning", () => {
  it("presents a senior architect, not an agent builder", () => {
    expect(SITE.role).toBe("Senior AI/ML Architect");
    expect(`${SITE.title} ${SITE.role} ${PRODUCTS.map((p) => p.headline).join(" ")}`).not.toMatch(/agent/i);
    expect(CREDENTIALS.degree).toContain("PhD");
  });
  it("lists every certification with its exam code", () => {
    expect(CREDENTIALS.certifications.map((c) => c.match(/\(([A-Z]+-[A-Z0-9]+)\)$/)?.[1])).toEqual(["AI-102", "DP-100", "AZ-900", "CCAR-F", "AB-731"]);
  });
  it("says plainly what was a prototype, a contribution or never built", () => {
    const status = Object.fromEntries(CASES.map((c) => [c.id, c.status]));
    expect(status).toMatchObject({ "case-testimony": "prototype", "case-inspection": "independent check", "case-incidents": "benchmark and design, not built", "case-inboxes": "contributor", "case-records": "team project" });
  });
});

describe("live apps", () => {
  it("gives every product its own secure link", () => {
    for (const p of PRODUCTS) expect(new URL(p.demoUrl)).toMatchObject({ protocol: "https:", host: expect.stringMatching(new RegExp(`^${p.slug}-`)) });
    expect(new Set(PRODUCTS.map((p) => p.demoUrl)).size).toBe(PRODUCTS.length);
  });
});
