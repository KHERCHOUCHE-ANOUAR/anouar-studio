// Drives the real site and writes screenshots.
// Usage: node scripts/screenshots.mjs <outdir>   (needs: npm i playwright@1 && npx playwright install chromium)
// BASE_URL defaults to http://localhost:3105. With OG=1 it also redraws src/app/opengraph-image.jpg.
import { writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const out = process.argv[2] ?? "docs/screenshots";
const base = process.env.BASE_URL ?? "http://localhost:3105";
const browser = await chromium.launch({ args: process.platform === "darwin" ? ["--use-angle=metal", "--ignore-gpu-blocklist"] : [] });
const shot = (page, name) => page.screenshot({ path: `${out}/${name}.jpg`, type: "jpeg", quality: 82 });

/** Scrolls to one place on the page (see SPOTS in src/data/scenes.ts) and lets the cord settle. */
const show = async (page, id, settle = 1800) => {
  await page.evaluate((spot) => {
    const top = document.getElementById(spot).getBoundingClientRect().top + scrollY;
    window.scrollTo({ top: top + innerHeight * 0.03, behavior: "instant" });
  }, id);
  await page.waitForTimeout(settle);
};

// 1-6, 10. Desktop.
const desk = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 });
await desk.goto(base, { waitUntil: "load" });
await desk.waitForTimeout(2000);
await shot(desk, "01-hero");
await show(desk, "products");
await shot(desk, "02-stage");
await desk.getByRole("tab", { name: "Raya" }).click();
await desk.waitForTimeout(2500);
await shot(desk, "03-stage-raya");
for (const [name, id] of [["04-services", "services"], ["05-client-work", "clients"], ["06-process", "process"], ["10-contact", "contact"]]) {
  await show(desk, id);
  await shot(desk, name);
}

// 7-8. Scoping tool: a real request through /api/scope.
const calm = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const form = await calm.newPage();
await form.goto(base, { waitUntil: "load" });
await show(form, "scope", 300);
await form.getByRole("button", { name: "Invoice processing" }).click();
await shot(form, "07-scope");
await form.getByTestId("scope-submit").click();
await form.getByTestId("proposal").waitFor();
await form.waitForTimeout(600);
await form.getByTestId("proposal").screenshot({ path: `${out}/08-plan.jpg`, type: "jpeg", quality: 82 });

// 9, 11. Phone.
const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await phone.goto(base, { waitUntil: "load" });
await phone.waitForTimeout(2000);
await shot(phone, "09-mobile");
await show(phone, "products");
await shot(phone, "11-mobile-stage");

// Link preview: the first screen, without the small print.
if (process.env.OG) {
  const og = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await og.goto(base, { waitUntil: "load" });
  await og.addStyleTag({ content: "#products > div:first-child, .needs-cord, nextjs-portal { display: none !important }" });
  await og.waitForTimeout(2000);
  await writeFile("src/app/opengraph-image.jpg", await og.screenshot({ type: "jpeg", quality: 88 }));
}

await browser.close();
console.log(`screenshots written to ${out}`);
